const { DocGia, PhieuMuon } = require('../models');
const { ObjectId } = require('mongodb');
const ApiError = require('../api-error');

class DocGiaService {
    // 1. Lấy danh sách độc giả (Dành cho Admin)
    async getAll(query) {
        const filter = {};
        if (query.dienThoai) filter.dienThoai = { $regex: new RegExp(query.dienThoai, 'i') };
        
        // Loại bỏ trường password khi trả về
        return await DocGia.find(filter, { projection: { password: 0 } }).sort({ createdAt: -1 }).toArray();
    }

    // 2. Lấy thông tin 1 độc giả (Dành cho Admin hoặc chính Độc giả đó)
    async getById(id) {
        if (!ObjectId.isValid(id)) throw new ApiError(400, 'ID không hợp lệ!');
        const docGia = await DocGia.findOne({ _id: new ObjectId(id) }, { projection: { password: 0 } });
        if (!docGia) throw new ApiError(404, 'Không tìm thấy độc giả!');
        return docGia;
    }

    // 3. Cập nhật hồ sơ cá nhân (Độc giả tự cập nhật)
    async updateProfile(id, data) {
        if (!ObjectId.isValid(id)) throw new ApiError(400, 'ID không hợp lệ!');
        // Không cho phép tự ý cập nhật điểm uy tín, trạng thái, mật khẩu qua API này
        delete data.diemUyTin;
        delete data.trangThai;
        delete data.password;
        delete data.dienThoai; // Số điện thoại là duy nhất, hạn chế cho đổi tùy tiện

        const updatedDocGia = await DocGia.findOneAndUpdate(
            { _id: new ObjectId(id) },
            { $set: data },
            { returnDocument: 'after', projection: { password: 0 } }
        );
        if (!updatedDocGia) throw new ApiError(404, 'Không tìm thấy độc giả!');
        return updatedDocGia;
    }

    // 4. Khóa / Mở tài khoản (Dành cho Admin)
    async updateStatus(id, trangThai) {
        if (!ObjectId.isValid(id)) throw new ApiError(400, 'ID không hợp lệ!');
        const updatedDocGia = await DocGia.findOneAndUpdate(
            { _id: new ObjectId(id) },
            { $set: { trangThai } },
            { returnDocument: 'after', projection: { password: 0 } }
        );
        if (!updatedDocGia) throw new ApiError(404, 'Không tìm thấy độc giả!');
        return updatedDocGia;
    }

    // 5. Xóa độc giả (Dành cho Admin)
    async delete(id) {
        if (!ObjectId.isValid(id)) throw new ApiError(400, 'ID không hợp lệ!');
        const docGiaId = new ObjectId(id);

        // KIỂM TRA RÀNG BUỘC TOÀN VẸN DỮ LIỆU
        // Không cho xóa nếu đang mượn sách hoặc nợ phạt
        const dangMuonSach = await PhieuMuon.findOne({
            maDocGia: docGiaId,
            trangThai: { $in: ['CHO_DUYET', 'DANG_MUON'] }
        });

        if (dangMuonSach) {
            throw new ApiError(400, 'Không thể xóa! Độc giả này đang có sách mượn chưa trả hoặc đơn chờ duyệt.');
        }

        const noPhat = await PhieuMuon.findOne({
            maDocGia: docGiaId,
            tienPhat: { $gt: 0 },
            daThanhToanPhat: false
        });

        if (noPhat) {
            throw new ApiError(400, 'Không thể xóa! Độc giả này đang nợ tiền phạt chưa thanh toán.');
        }

        const deletedDocGia = await DocGia.findOne({ _id: docGiaId });
        if (!deletedDocGia) throw new ApiError(404, 'Không tìm thấy độc giả!');
        
        await DocGia.deleteOne({ _id: docGiaId });
        return deletedDocGia;
    }

    async update(id, payload) {
        if (!ObjectId.isValid(id)) throw new ApiError(400, 'ID không hợp lệ!');
        try {
            const result = await DocGia.findOneAndUpdate(
                { _id: new ObjectId(id) },
                { $set: payload },
                { returnDocument: 'after' }
            );
            return result;
        } catch (error) {
            throw error;
        }
    }
}

module.exports = new DocGiaService();