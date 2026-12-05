const { PhieuMuon, Sach, DocGia } = require('../models');
const { ObjectId } = require('mongodb');
const ApiError = require('../api-error');
const { calculateDaysDifference, addDays } = require('../utils/date.util');
const caiDatService = require('./caidat.service');

const populatePhieuMuons = async (phieus) => {
    if (!phieus || phieus.length === 0) return phieus;
    
    const sachIds = phieus.map(p => p.maSach).filter(Boolean);
    const uniqueSachIds = [...new Set(sachIds.map(id => id.toString()))].map(id => new ObjectId(id));
    const sachList = await Sach.find({ _id: { $in: uniqueSachIds } }).toArray();
    const sachMap = sachList.reduce((acc, s) => {
        acc[s._id.toString()] = { _id: s._id, tenSach: s.tenSach, hinhAnh: s.hinhAnh, tacGia: s.tacGia };
        return acc;
    }, {});

    const docGiaIds = phieus.map(p => p.maDocGia).filter(Boolean);
    const uniqueDocGiaIds = [...new Set(docGiaIds.map(id => id.toString()))].map(id => new ObjectId(id));
    const docGiaList = await DocGia.find({ _id: { $in: uniqueDocGiaIds } }).toArray();
    const docGiaMap = docGiaList.reduce((acc, dg) => {
        acc[dg._id.toString()] = { _id: dg._id, hoLot: dg.hoLot, ten: dg.ten, dienThoai: dg.dienThoai, diemUyTin: dg.diemUyTin };
        return acc;
    }, {});

    for (const p of phieus) {
        if (p.maSach) p.maSach = sachMap[p.maSach.toString()] || null;
        if (p.maDocGia) p.maDocGia = docGiaMap[p.maDocGia.toString()] || null;
    }
    return phieus;
};

class PhieuMuonService {
    // 1. Độc giả gửi yêu cầu mượn sách
    async createRequest(maDocGia, dsMaSach) {
        const docGia = await DocGia.findOne({ _id: new ObjectId(maDocGia) });
        if (!docGia || !docGia.trangThai) {
            throw new ApiError(403, 'Tài khoản của bạn đã bị khóa hoặc không tồn tại!');
        }

        // --- GIẢI QUYẾT VẤN ĐỀ 2: ĐIỂM UY TÍN ---
        if (docGia.diemUyTin < 50) {
            throw new ApiError(403, `Điểm uy tín của bạn quá thấp (${docGia.diemUyTin}/100). Tài khoản bị tạm khóa quyền mượn!`);
        }

        const noPhat = await PhieuMuon.findOne({ 
            maDocGia: new ObjectId(maDocGia), 
            tienPhat: { $gt: 0 }, 
            daThanhToanPhat: false 
        });
        if (noPhat) {
            throw new ApiError(403, 'Bạn đang có khoản phạt chưa thanh toán. Không thể mượn thêm!');
        }

        // --- GIẢI QUYẾT VẤN ĐỀ 3: CHẶN MƯỢN KHI ĐANG CÓ SÁCH TRỄ HẠN ---
        const sachTreHan = await PhieuMuon.findOne({
            maDocGia: new ObjectId(maDocGia),
            trangThai: 'DANG_MUON',
            hanTra: { $lt: new Date() } // Hạn trả nhỏ hơn thời gian hiện tại
        });
        if (sachTreHan) {
            throw new ApiError(403, 'TÀI KHOẢN BỊ KHÓA: Bạn đang có sách mượn quá hạn chưa trả. Vui lòng trả sách trước!');
        }

        const settings = await caiDatService.getSettings();
        const soSachMuonToiDa = settings.soSachMuonToiDa;

        const dangMuon = await PhieuMuon.countDocuments({
            maDocGia: new ObjectId(maDocGia),
            trangThai: { $in: ['CHO_DUYET', 'DANG_MUON'] }
        });

        if (dangMuon + dsMaSach.length > soSachMuonToiDa) {
            throw new ApiError(400, `Bạn chỉ được mượn tối đa ${soSachMuonToiDa} quyển sách cùng lúc!`);
        }

        const phieuMuons = [];
        for (const maSach of dsMaSach) {
            const sach = await Sach.findOne({ _id: new ObjectId(maSach) });
            if (!sach || !sach.trangThai) throw new ApiError(404, `Sách không tồn tại hoặc đã bị ẩn!`);
            if (sach.soQuyenHienTai <= 0) throw new ApiError(400, `Sách '${sach.tenSach}' đã hết trong kho!`);

            const result = await PhieuMuon.insertOne({ 
                maDocGia: new ObjectId(maDocGia), 
                maSach: new ObjectId(maSach), 
                trangThai: 'CHO_DUYET',
                tienPhat: 0,
                daThanhToanPhat: false,
                soLanGiaHan: 0,
                trangThaiGiaHan: 'KHONG',
                createdAt: new Date(),
                updatedAt: new Date()
            });
            const phieu = await PhieuMuon.findOne({ _id: result.insertedId });
            phieuMuons.push(phieu);
        }
        return phieuMuons;
    }

    // 2. Admin duyệt mượn
    async approve(id) {
        if (!ObjectId.isValid(id)) throw new ApiError(400, 'ID không hợp lệ!');
        const phieu = await PhieuMuon.findOne({ _id: new ObjectId(id) });
        if (!phieu || phieu.trangThai !== 'CHO_DUYET') {
            throw new ApiError(400, 'Phiếu mượn không tồn tại hoặc không ở trạng thái Chờ duyệt!');
        }

        const sach = await Sach.findOne({ _id: phieu.maSach });
        if (sach.soQuyenHienTai <= 0) {
            throw new ApiError(400, 'Sách này hiện đã hết trong kho, không thể duyệt!');
        }

        const settings = await caiDatService.getSettings();
        const soNgayMuonToiDa = settings.soNgayMuonToiDa;

        // Trừ số lượng sách
        await Sach.updateOne(
            { _id: sach._id },
            { $inc: { soQuyenHienTai: -1 }, $set: { updatedAt: new Date() } }
        );

        // Cập nhật phiếu
        const ngayMuon = new Date();
        const hanTra = addDays(ngayMuon, soNgayMuonToiDa);

        const updatedPhieu = await PhieuMuon.findOneAndUpdate(
            { _id: phieu._id },
            { 
                $set: { 
                    trangThai: 'DANG_MUON',
                    ngayMuon,
                    hanTra,
                    updatedAt: new Date()
                } 
            },
            { returnDocument: 'after' }
        );

        return updatedPhieu;
    }

    // 3. Admin hủy yêu cầu (Từ chối)
    async reject(id) {
        if (!ObjectId.isValid(id)) throw new ApiError(400, 'ID không hợp lệ!');
        const phieu = await PhieuMuon.findOne({ _id: new ObjectId(id) });
        if (!phieu || phieu.trangThai !== 'CHO_DUYET') {
            throw new ApiError(400, 'Chỉ có thể hủy phiếu đang ở trạng thái Chờ duyệt!');
        }
        
        const updatedPhieu = await PhieuMuon.findOneAndUpdate(
            { _id: phieu._id },
            { $set: { trangThai: 'DA_HUY', updatedAt: new Date() } },
            { returnDocument: 'after' }
        );
        return updatedPhieu;
    }

    // 4. Admin xác nhận trả sách
    async returnBook(id) {
        if (!ObjectId.isValid(id)) throw new ApiError(400, 'ID không hợp lệ!');
        const phieu = await PhieuMuon.findOne({ _id: new ObjectId(id) });
        if (!phieu || phieu.trangThai !== 'DANG_MUON') {
            throw new ApiError(400, 'Phiếu mượn không hợp lệ hoặc sách đã được trả!');
        }

        const settings = await caiDatService.getSettings();
        const phiPhatTrenNgay = settings.phiPhatTrenNgay;
        const ngayTraThucTe = new Date();

        // Tính ngày trễ
        const soNgayTre = calculateDaysDifference(ngayTraThucTe, phieu.hanTra);
        const docGia = await DocGia.findOne({ _id: phieu.maDocGia });
        
        let diemMoi = docGia.diemUyTin;
        let tienPhat = 0;

        if (soNgayTre > 0) {
            // Trễ hạn: Tính tiền phạt và trừ 5 uy tín
            tienPhat = soNgayTre * phiPhatTrenNgay;
            diemMoi -= 5;
        } else {
            // Đúng hạn: Cộng 2 uy tín
            diemMoi += 2;
        }

        // Đảm bảo điểm nằm trong khoảng 0 -> 100
        if (diemMoi < 0) diemMoi = 0;
        if (diemMoi > 100) diemMoi = 100;

        // ÉP BUỘC LƯU VÀO DATABASE BẰNG updateOne
        await DocGia.updateOne({ _id: docGia._id }, { $set: { diemUyTin: diemMoi } });

        // Hoàn lại sách vào kho
        await Sach.updateOne(
            { _id: phieu.maSach }, 
            { $inc: { soQuyenHienTai: 1 }, $set: { updatedAt: new Date() } }
        );

        const updatedPhieu = await PhieuMuon.findOneAndUpdate(
            { _id: phieu._id },
            { 
                $set: { 
                    trangThai: 'DA_TRA',
                    ngayTraThucTe,
                    tienPhat,
                    updatedAt: new Date()
                } 
            },
            { returnDocument: 'after' }
        );

        return updatedPhieu;
    }

    // 4b. Admin xác nhận độc giả làm mất sách (Phạt 100% đơn giá sách, trừ 20 uy tín)
    async reportLost(id) {
        if (!ObjectId.isValid(id)) throw new ApiError(400, 'ID không hợp lệ!');
        const phieu = await PhieuMuon.findOne({ _id: new ObjectId(id) });
        if (!phieu || phieu.trangThai !== 'DANG_MUON') {
            throw new ApiError(400, 'Chỉ có thể báo mất đối với phiếu đang ở trạng thái Đang mượn!');
        }

        const [sach, docGia] = await Promise.all([
            Sach.findOne({ _id: phieu.maSach }),
            DocGia.findOne({ _id: phieu.maDocGia })
        ]);

        const tienPhat = sach && sach.donGia > 0 ? sach.donGia : 100000;
        let diemMoi = (docGia ? docGia.diemUyTin : 100) - 20;
        if (diemMoi < 0) diemMoi = 0;

        if (docGia) {
            await DocGia.updateOne({ _id: docGia._id }, { $set: { diemUyTin: diemMoi } });
        }

        // Giảm tổng số quyển của sách do đã bị mất (không hoàn lại soQuyenHienTai)
        if (sach && sach.soQuyen > 0) {
            await Sach.updateOne(
                { _id: sach._id },
                { $inc: { soQuyen: -1 }, $set: { updatedAt: new Date() } }
            );
        }

        const updatedPhieu = await PhieuMuon.findOneAndUpdate(
            { _id: phieu._id },
            {
                $set: {
                    trangThai: 'MAT_SACH',
                    ngayTraThucTe: new Date(),
                    tienPhat,
                    daThanhToanPhat: false,
                    ghiChu: 'Làm mất sách',
                    updatedAt: new Date()
                }
            },
            { returnDocument: 'after' }
        );

        return updatedPhieu;
    }

    // 5. Admin xác nhận đã thu tiền phạt
    async payFine(id) {
        if (!ObjectId.isValid(id)) throw new ApiError(400, 'ID không hợp lệ!');
        const phieu = await PhieuMuon.findOne({ _id: new ObjectId(id) });
        if (!phieu || phieu.tienPhat <= 0) throw new ApiError(400, 'Phiếu này không có tiền phạt!');
        if (phieu.daThanhToanPhat) throw new ApiError(400, 'Tiền phạt này đã được thanh toán trước đó!');

        const updatedPhieu = await PhieuMuon.findOneAndUpdate(
            { _id: phieu._id },
            { $set: { daThanhToanPhat: true, updatedAt: new Date() } },
            { returnDocument: 'after' }
        );
        return updatedPhieu;
    }

    // 6. Xem danh sách phiếu mượn
    async getAll(query, userRole, userId) {
        const filter = {};

        // Nếu là Độc giả, chỉ được xem phiếu của chính mình
        if (userRole === 'user') {
            filter.maDocGia = new ObjectId(userId);
        }

        if (query.trangThai) filter.trangThai = query.trangThai;

        const phieusRaw = await PhieuMuon.find(filter)
            .sort({ createdAt: -1 })
            .toArray();

        return await populatePhieuMuons(phieusRaw);
    }

    // 7. Độc giả GỬI YÊU CẦU gia hạn sách
    async requestExtension(id, maDocGia) {
        if (!ObjectId.isValid(id)) throw new ApiError(400, 'ID không hợp lệ!');
        const phieu = await PhieuMuon.findOne({ _id: new ObjectId(id), maDocGia: new ObjectId(maDocGia) });
        if (!phieu) throw new ApiError(404, 'Không tìm thấy phiếu mượn!');

        if (phieu.trangThai !== 'DANG_MUON') {
            throw new ApiError(400, 'Chỉ có thể gia hạn sách đang mượn!');
        }
        if (new Date(phieu.hanTra) < new Date()) {
            throw new ApiError(400, 'Sách đã trễ hạn, không thể gia hạn! Vui lòng đem sách đến thư viện trả và nộp phạt.');
        }
        if (phieu.soLanGiaHan >= 1 || phieu.trangThaiGiaHan !== 'KHONG') {
            throw new ApiError(400, 'Bạn đã gia hạn hoặc đang chờ duyệt gia hạn cuốn sách này rồi!');
        }

        const updatedPhieu = await PhieuMuon.findOneAndUpdate(
            { _id: phieu._id },
            { $set: { trangThaiGiaHan: 'CHO_DUYET_GIA_HAN', updatedAt: new Date() } },
            { returnDocument: 'after' }
        );
        return updatedPhieu;
    }

    // 8. Admin DUYỆT yêu cầu gia hạn
    async approveExtension(id) {
        if (!ObjectId.isValid(id)) throw new ApiError(400, 'ID không hợp lệ!');
        const phieu = await PhieuMuon.findOne({ _id: new ObjectId(id) });
        if (!phieu || phieu.trangThaiGiaHan !== 'CHO_DUYET_GIA_HAN') {
            throw new ApiError(400, 'Phiếu mượn không có yêu cầu gia hạn nào đang chờ duyệt!');
        }

        const settings = await caiDatService.getSettings();
        const soNgayMuonToiDa = settings.soNgayMuonToiDa;
        const newHanTra = addDays(phieu.hanTra, soNgayMuonToiDa);

        const updatedPhieu = await PhieuMuon.findOneAndUpdate(
            { _id: phieu._id },
            { 
                $set: { 
                    hanTra: newHanTra,
                    soLanGiaHan: phieu.soLanGiaHan + 1,
                    trangThaiGiaHan: 'DA_GIA_HAN',
                    updatedAt: new Date()
                } 
            },
            { returnDocument: 'after' }
        );
        return updatedPhieu;
    }

    // 9. Admin TỪ CHỐI yêu cầu gia hạn
    async rejectExtension(id) {
        if (!ObjectId.isValid(id)) throw new ApiError(400, 'ID không hợp lệ!');
        const phieu = await PhieuMuon.findOne({ _id: new ObjectId(id) });
        if (!phieu || phieu.trangThaiGiaHan !== 'CHO_DUYET_GIA_HAN') {
            throw new ApiError(400, 'Phiếu mượn không có yêu cầu gia hạn nào đang chờ duyệt!');
        }

        const updatedPhieu = await PhieuMuon.findOneAndUpdate(
            { _id: phieu._id },
            { $set: { trangThaiGiaHan: 'TU_CHOI_GIA_HAN', updatedAt: new Date() } },
            { returnDocument: 'after' }
        );
        return updatedPhieu;
    }
}

module.exports = new PhieuMuonService();