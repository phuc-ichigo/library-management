require('dotenv').config();
const { MongoClient, ObjectId } = require('mongodb');
const bcrypt = require('bcrypt');

const DB_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/library_management";

const seedData = async () => {
    const client = new MongoClient(DB_URI);
    try {
        await client.connect();
        const db = client.db();
        console.log("🟢 Kết nối thành công. Đang dọn dẹp và tạo dữ liệu mới...");

        await Promise.all([
            db.collection('nhanvien').deleteMany({}),
            db.collection('nhaxuatban').deleteMany({}),
            db.collection('sach').deleteMany({}),
            db.collection('docgia').deleteMany({}),
            db.collection('phieumuon').deleteMany({}),
            db.collection('caidathethong').deleteMany({})
        ]);

        // MÃ HÓA MẬT KHẨU TRƯỚC KHI LƯU
        const salt = await bcrypt.genSalt(10);
        const hashedAdminPwd = await bcrypt.hash("admin", salt);
        const hashedUserPwd = await bcrypt.hash("123", salt);

        // 2. Tạo Admin
        await db.collection('nhanvien').insertOne({
            hoTenNV: "Admin",
            chucVu: "Quản trị viên",
            diaChi: "Cần Thơ",
            soDienThoai: "0999999999",
            password: hashedAdminPwd,
            hinhAnh: "",
            createdAt: new Date(),
            updatedAt: new Date()
        });

        // 3. Tạo NXB
        const nxbs = [
            { _id: new ObjectId(), tenNXB: "NXB Trẻ", diaChi: "TP.HCM", createdAt: new Date(), updatedAt: new Date() },
            { _id: new ObjectId(), tenNXB: "NXB Kim Đồng", diaChi: "TP.HCM", createdAt: new Date(), updatedAt: new Date() },
            { _id: new ObjectId(), tenNXB: "NXB Giáo Dục", diaChi: "Hà Nội", createdAt: new Date(), updatedAt: new Date() },
            { _id: new ObjectId(), tenNXB: "NXB Văn Học", diaChi: "Hà Nội", createdAt: new Date(), updatedAt: new Date() },
            { _id: new ObjectId(), tenNXB: "NXB Tổng Hợp TP.HCM", diaChi: "TP.HCM", createdAt: new Date(), updatedAt: new Date() }
        ];
        await db.collection('nhaxuatban').insertMany(nxbs);

        // 4. Tạo Sách
        const sachs = [
            { _id: new ObjectId(), tenSach: "Đắc Nhân Tâm", tacGia: "Dale Carnegie", maNXB: nxbs[0]._id, namXuatBan: 2020, donGia: 85000, soQuyen: 10, soQuyenHienTai: 10, hinhAnh: "uploads/dac_nhan_tam.jpg", trangThai: true, createdAt: new Date(), updatedAt: new Date() },
            { _id: new ObjectId(), tenSach: "Nhà Giả Kim", tacGia: "Paulo Coelho", maNXB: nxbs[1]._id, namXuatBan: 2019, donGia: 70000, soQuyen: 5, soQuyenHienTai: 4, hinhAnh: "uploads/dac_nhan_tam.jpg", trangThai: true, createdAt: new Date(), updatedAt: new Date() },
            { _id: new ObjectId(), tenSach: "Hoàng Tử Bé", tacGia: "Antoine De Saint-Exupéry", maNXB: nxbs[1]._id, namXuatBan: 2021, donGia: 55000, soQuyen: 25, soQuyenHienTai: 25, hinhAnh: "uploads/hoang_tu_be.jpg", trangThai: true, createdAt: new Date(), updatedAt: new Date() },
            { _id: new ObjectId(), tenSach: "Bố Già", tacGia: "Mario Puzo", maNXB: nxbs[3]._id, namXuatBan: 2016, donGia: 115000, soQuyen: 15, soQuyenHienTai: 15, hinhAnh: "uploads/bo gia.jpg", trangThai: true, createdAt: new Date(), updatedAt: new Date() },
            { _id: new ObjectId(), tenSach: "Kính Vạn Hoa", tacGia: "Nguyễn Nhật Ánh", maNXB: nxbs[1]._id, namXuatBan: 2018, donGia: 95000, soQuyen: 30, soQuyenHienTai: 30, hinhAnh: "uploads/review-sach-kinh-van-hoa-sachhaynendoceduvn.jpg", trangThai: true, createdAt: new Date(), updatedAt: new Date() },
            { _id: new ObjectId(), tenSach: "Lược Sử Thời Gian", tacGia: "Stephen Hawking", maNXB: nxbs[2]._id, namXuatBan: 2015, donGia: 125000, soQuyen: 8, soQuyenHienTai: 8, hinhAnh: "uploads/luoc su thoi gian.jpg", trangThai: true, createdAt: new Date(), updatedAt: new Date() },
            { _id: new ObjectId(), tenSach: "Súng, Vi Trùng Và Thép", tacGia: "Jared Diamond", maNXB: nxbs[4]._id, namXuatBan: 2021, donGia: 190000, soQuyen: 12, soQuyenHienTai: 12, hinhAnh: "uploads/sung_vi_trung_va_thep_so_phan_cac_xa_hoi_loai_nguoi.jpg", trangThai: true, createdAt: new Date(), updatedAt: new Date() },
            { _id: new ObjectId(), tenSach: "Suối Nguồn", tacGia: "Ayn Rand", maNXB: nxbs[3]._id, namXuatBan: 2017, donGia: 165000, soQuyen: 10, soQuyenHienTai: 10, hinhAnh: "uploads/suoi-nguon.jpg", trangThai: true, createdAt: new Date(), updatedAt: new Date() },
            { _id: new ObjectId(), tenSach: "Dế Mèn Phiêu Lưu Ký", tacGia: "Tô Hoài", maNXB: nxbs[1]._id, namXuatBan: 2012, donGia: 45000, soQuyen: 50, soQuyenHienTai: 50, hinhAnh: "uploads/de men.jpg", trangThai: true, createdAt: new Date(), updatedAt: new Date() },
            { _id: new ObjectId(), tenSach: "Đất Rừng Phương Nam", tacGia: "Đoàn Giỏi", maNXB: nxbs[0]._id, namXuatBan: 2014, donGia: 65000, soQuyen: 20, soQuyenHienTai: 20, hinhAnh: "uploads/dat_rung_phuong_nam_KzNzZ8Y.jpg", trangThai: true, createdAt: new Date(), updatedAt: new Date() },
            { _id: new ObjectId(), tenSach: "Khởi Nghiệp Tinh Gọn", tacGia: "Eric Ries", maNXB: nxbs[4]._id, namXuatBan: 2019, donGia: 145000, soQuyen: 15, soQuyenHienTai: 15, hinhAnh: "uploads/khoi nghiep tin gon.jpg", trangThai: true, createdAt: new Date(), updatedAt: new Date() },
            { _id: new ObjectId(), tenSach: "Không Gia Đình", tacGia: "Hector Malot", maNXB: nxbs[3]._id, namXuatBan: 2020, donGia: 110000, soQuyen: 18, soQuyenHienTai: 18, hinhAnh: "uploads/khong_gia_dinh.jpg", trangThai: true, createdAt: new Date(), updatedAt: new Date() },
            { _id: new ObjectId(), tenSach: "Mắt Biếc", tacGia: "Nguyễn Nhật Ánh", maNXB: nxbs[0]._id, namXuatBan: 2019, donGia: 80000, soQuyen: 25, soQuyenHienTai: 25, hinhAnh: "uploads/poster-chinh-thuc-bo-phim-mat-biec.jpg", trangThai: true, createdAt: new Date(), updatedAt: new Date() },
            { _id: new ObjectId(), tenSach: "Tôi Thấy Hoa Vàng Trên Cỏ Xanh", tacGia: "Nguyễn Nhật Ánh", maNXB: nxbs[0]._id, namXuatBan: 2015, donGia: 92000, soQuyen: 22, soQuyenHienTai: 22, hinhAnh: "uploads/Toi-thay-hoa-vang-tren-co-xanh.jpg", trangThai: true, createdAt: new Date(), updatedAt: new Date() },
            { _id: new ObjectId(), tenSach: "Mật Mã Da Vinci", tacGia: "Dan Brown", maNXB: nxbs[3]._id, namXuatBan: 2018, donGia: 135000, soQuyen: 14, soQuyenHienTai: 14, hinhAnh: "uploads/mat ma da.jpg", trangThai: true, createdAt: new Date(), updatedAt: new Date() }
        ];
        await db.collection('sach').insertMany(sachs);

        // 5. Tạo Độc giả
        const docGias = [
            {
                _id: new ObjectId(),
                hoLot: "Nguyễn Văn",
                ten: "Nam",
                dienThoai: "0912345678",
                password: hashedUserPwd,
                phai: "Nam",
                diemUyTin: 100,
                trangThai: true,
                hinhAnh: "",
                diaChi: "123 Đường Láng, Đống Đa, Hà Nội",
                ngaySinh: new Date("1998-05-15"),
                createdAt: new Date(),
                updatedAt: new Date()
            },
            {
                _id: new ObjectId(),
                hoLot: "Trần Thị",
                ten: "Mai",
                dienThoai: "0987654321",
                password: hashedUserPwd,
                phai: "Nữ",
                diemUyTin: 100,
                trangThai: true,
                hinhAnh: "",
                diaChi: "456 Nguyễn Thị Minh Khai, Quận 3, TP.HCM",
                ngaySinh: new Date("2000-09-20"),
                createdAt: new Date(),
                updatedAt: new Date()
            },
            {
                _id: new ObjectId(),
                hoLot: "Lê Hoàng",
                ten: "Long",
                dienThoai: "0905111222",
                password: hashedUserPwd,
                phai: "Nam",
                diemUyTin: 95,
                trangThai: true,
                hinhAnh: "",
                diaChi: "78 Lê Duẩn, Hải Châu, Đà Nẵng",
                ngaySinh: new Date("1995-12-02"),
                createdAt: new Date(),
                updatedAt: new Date()
            },
            {
                _id: new ObjectId(),
                hoLot: "Phạm Minh",
                ten: "Thư",
                dienThoai: "0933444555",
                password: hashedUserPwd,
                phai: "Nữ",
                diemUyTin: 90,
                trangThai: true,
                hinhAnh: "",
                diaChi: "12 Đại lộ Hòa Bình, Ninh Kiều, Cần Thơ",
                ngaySinh: new Date("2002-04-10"),
                createdAt: new Date(),
                updatedAt: new Date()
            },
            {
                _id: new ObjectId(),
                hoLot: "Đỗ Anh",
                ten: "Tuấn",
                dienThoai: "0977888999",
                password: hashedUserPwd,
                phai: "Nam",
                diemUyTin: 100,
                trangThai: true,
                hinhAnh: "",
                diaChi: "89 Lạch Tray, Ngô Quyền, Hải Phòng",
                ngaySinh: new Date("1997-07-25"),
                createdAt: new Date(),
                updatedAt: new Date()
            },
            {
                _id: new ObjectId(),
                hoLot: "Hoàng Khánh",
                ten: "Linh",
                dienThoai: "0966555444",
                password: hashedUserPwd,
                phai: "Nữ",
                diemUyTin: 85,
                trangThai: true,
                hinhAnh: "",
                diaChi: "56 Nguyễn Huệ, TP. Huế",
                ngaySinh: new Date("2001-11-18"),
                createdAt: new Date(),
                updatedAt: new Date()
            },
            {
                _id: new ObjectId(),
                hoLot: "Vũ Quốc",
                ten: "Bảo",
                dienThoai: "0944333222",
                password: hashedUserPwd,
                phai: "Nam",
                diemUyTin: 100,
                trangThai: true,
                hinhAnh: "",
                diaChi: "23 Trần Phú, Nha Trang, Khánh Hòa",
                ngaySinh: new Date("1999-03-30"),
                createdAt: new Date(),
                updatedAt: new Date()
            },
            {
                _id: new ObjectId(),
                hoLot: "Bùi Phương",
                ten: "Thảo",
                dienThoai: "0911222333",
                password: hashedUserPwd,
                phai: "Nữ",
                diemUyTin: 75,
                trangThai: true,
                hinhAnh: "",
                diaChi: "102 Đồng Khởi, Biên Hòa, Đồng Nai",
                ngaySinh: new Date("1996-08-14"),
                createdAt: new Date(),
                updatedAt: new Date()
            },
            {
                _id: new ObjectId(),
                hoLot: "Ngô Minh",
                ten: "Quang",
                dienThoai: "0988999111",
                password: hashedUserPwd,
                phai: "Nam",
                diemUyTin: 100,
                trangThai: true,
                hinhAnh: "",
                diaChi: "67 Ba Cu, Vũng Tàu, Bà Rịa - Vũng Tàu",
                ngaySinh: new Date("1994-01-05"),
                createdAt: new Date(),
                updatedAt: new Date()
            },
            {
                _id: new ObjectId(),
                hoLot: "Đặng Mỹ",
                ten: "Hạnh",
                dienThoai: "0909000999",
                password: hashedUserPwd,
                phai: "Nữ",
                diemUyTin: 100,
                trangThai: true,
                hinhAnh: "",
                diaChi: "34 Nguyễn Huệ, Quy Nhơn, Bình Định",
                ngaySinh: new Date("2003-10-12"),
                createdAt: new Date(),
                updatedAt: new Date()
            }
        ];
        await db.collection('docgia').insertMany(docGias);

        // 6. Tạo Phiếu Mượn (50 phiếu rải rác từ tháng 2 đến tháng 4)
        const today = new Date();

        const phieuMuons = [];
        for (let i = 0; i < 50; i++) {
            const randomDocGia = docGias[Math.floor(Math.random() * docGias.length)]._id;
            const randomSach = sachs[Math.floor(Math.random() * sachs.length)]._id;

            const daysAgo = Math.floor(Math.random() * 85);
            const ngayMuon = new Date(today.getTime() - daysAgo * 24 * 60 * 60 * 1000);
            const hanTra = new Date(ngayMuon.getTime() + 14 * 24 * 60 * 60 * 1000);

            const r = Math.random();
            let trangThai = 'DANG_MUON';
            let ngayTraThucTe = null;
            let tienPhat = 0;
            let daThanhToanPhat = false;

            if (r < 0.20) {
                trangThai = 'CHO_DUYET';
            } else if (r < 0.70) {
                trangThai = 'DA_TRA';
                const returnedDays = Math.floor(Math.random() * 16) + 5;
                ngayTraThucTe = new Date(ngayMuon.getTime() + returnedDays * 24 * 60 * 60 * 1000);

                if (ngayTraThucTe > hanTra) {
                    tienPhat = (returnedDays - 14) * 5000;
                    daThanhToanPhat = Math.random() > 0.3;
                }
            } else if (r < 0.95) {
                trangThai = 'DANG_MUON';
                if (today > hanTra) {
                    tienPhat = Math.floor((today - hanTra) / (1000 * 60 * 60 * 24)) * 5000;
                }
            } else {
                trangThai = 'DA_HUY';
            }

            phieuMuons.push({
                maDocGia: randomDocGia,
                maSach: randomSach,
                ngayMuon,
                hanTra,
                ngayTraThucTe,
                trangThai,
                tienPhat,
                daThanhToanPhat,
                soLanGiaHan: 0,
                trangThaiGiaHan: 'KHONG',
                createdAt: ngayMuon,
                updatedAt: ngayTraThucTe || ngayMuon
            });
        }

        await db.collection('phieumuon').insertMany(phieuMuons);

        // 7. Tạo Cấu hình hệ thống mặc định
        await db.collection('caidathethong').insertOne({
            _id: "system_settings",
            soNgayMuonToiDa: Number(process.env.SO_NGAY_MUON_TOI_DA) || 14,
            phiPhatTrenNgay: Number(process.env.PHI_PHAT_TREN_NGAY) || 5000,
            soSachMuonToiDa: Number(process.env.SO_SACH_MUON_TOI_DA) || 5,
            createdAt: new Date(),
            updatedAt: new Date()
        });

        console.log("✅ SEED DỮ LIỆU THÀNH CÔNG!");
        console.log("Admin: 0999999999 / admin | User: 0912345678 / 123");
    } catch (error) {
        console.error("❌ Lỗi Seed:", error);
    } finally {
        await client.close();
        process.exit();
    }
};

seedData();