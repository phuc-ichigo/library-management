const { Sach, NhaXuatBan } = require("../models");
const { ObjectId } = require('mongodb');
const ApiError = require('../api-error');

const populatePublisher = async (book) => {
    if (!book) return null;
    if (book.maNXB) {
        const publisherId = typeof book.maNXB === 'string' ? new ObjectId(book.maNXB) : book.maNXB;
        const publisher = await NhaXuatBan.findOne({ _id: publisherId });
        book.maNXB = publisher ? { _id: publisher._id, tenNXB: publisher.tenNXB } : null;
    }
    return book;
};

const populatePublishers = async (books) => {
    if (!books || books.length === 0) return books;
    const nxbIds = books.map(b => b.maNXB).filter(Boolean);
    const uniqueNxbIds = [...new Set(nxbIds.map(id => id.toString()))].map(id => new ObjectId(id));
    const publishers = await NhaXuatBan.find({ _id: { $in: uniqueNxbIds } }).toArray();
    const publisherMap = publishers.reduce((acc, nxb) => {
        acc[nxb._id.toString()] = { _id: nxb._id, tenNXB: nxb.tenNXB };
        return acc;
    }, {});
    
    for (const book of books) {
        if (book.maNXB) {
            book.maNXB = publisherMap[book.maNXB.toString()] || null;
        }
    }
    return books;
};

class SachService {
    async create(data) {
        // Ép kiểu các trường số
        data.soQuyen = Number(data.soQuyen);
        data.soQuyenHienTai = data.soQuyen;
        data.namXuatBan = data.namXuatBan ? Number(data.namXuatBan) : null;
        data.donGia = data.donGia ? Number(data.donGia) : 0;
        data.trangThai = data.trangThai !== undefined ? data.trangThai : true;

        if (data.maNXB) {
            data.maNXB = new ObjectId(data.maNXB);
        }
        data.createdAt = new Date();
        data.updatedAt = new Date();

        const result = await Sach.insertOne(data);
        const newSach = await Sach.findOne({ _id: result.insertedId });
        return await populatePublisher(newSach);
    }

    async getById(id) {
        if (!ObjectId.isValid(id)) throw new ApiError(400, 'ID không hợp lệ!');
        const sach = await Sach.findOne({ _id: new ObjectId(id) });
        if (!sach || !sach.trangThai) {
            throw new ApiError(404, 'Không tìm thấy sách!');
        }
        return await populatePublisher(sach);
    }

    async update(id, data) {
        if (!ObjectId.isValid(id)) throw new ApiError(400, 'ID không hợp lệ!');
        const sachId = new ObjectId(id);
        const sachCu = await Sach.findOne({ _id: sachId });
        if (!sachCu) throw new ApiError(404, 'Không tìm thấy sách!');

        // Loại bỏ các trường không được cập nhật
        delete data._id;
        delete data.createdAt;
        delete data.soQuyenHienTai; // Sẽ tự tính bên dưới nếu cần

        console.log('[UPDATE] data sau khi xóa _id/createdAt:', JSON.stringify(data));

        if (data.soQuyen !== undefined) {
            data.soQuyen = Number(data.soQuyen);
        }

        // Nếu Admin thay đổi tổng số quyển
        if (data.soQuyen !== undefined && data.soQuyen !== sachCu.soQuyen) {
            const chenhLech = data.soQuyen - sachCu.soQuyen;
            data.soQuyenHienTai = sachCu.soQuyenHienTai + chenhLech;
            if (data.soQuyenHienTai < 0) {
                throw new ApiError(400, 'Số lượng sách cập nhật không hợp lệ (Số quyển hiện tại bị âm)!');
            }
        }

        // Chuyển maNXB về ObjectId một cách an toàn (hỗ trợ string, ObjectId, hoặc object { _id })
        if (data.maNXB !== undefined && data.maNXB !== null && data.maNXB !== '') {
            let nxbId = data.maNXB;
            if (typeof nxbId === 'object' && nxbId !== null) {
                nxbId = nxbId._id ? nxbId._id.toString() : nxbId.toString();
            }
            if (ObjectId.isValid(nxbId)) {
                data.maNXB = new ObjectId(nxbId);
            } else {
                console.warn('[UPDATE] maNXB không hợp lệ, bỏ qua:', data.maNXB);
                delete data.maNXB;
            }
        } else {
            delete data.maNXB;
        }

        if (data.namXuatBan !== undefined) {
            data.namXuatBan = data.namXuatBan ? Number(data.namXuatBan) : null;
        }
        if (data.donGia !== undefined) {
            data.donGia = Number(data.donGia) || 0;
        }
        data.updatedAt = new Date();

        console.log('[UPDATE] payload gửi vào $set:', JSON.stringify({ ...data, maNXB: data.maNXB?.toString() }));

        const updatedSach = await Sach.findOneAndUpdate(
            { _id: sachId },
            { $set: data },
            { returnDocument: 'after' }
        );

        console.log('[UPDATE] kết quả findOneAndUpdate:', JSON.stringify(updatedSach));

        return await populatePublisher(updatedSach);
    }

    async delete(id) {
        if (!ObjectId.isValid(id)) throw new ApiError(400, 'ID không hợp lệ!');
        const sachId = new ObjectId(id);
        // Xóa mềm: Đổi trạng thái thành false thay vì xóa hẳn khỏi DB
        const deletedSach = await Sach.findOneAndUpdate(
            { _id: sachId },
            { $set: { trangThai: false, updatedAt: new Date() } },
            { returnDocument: 'after' }
        );
        if (!deletedSach) {
            throw new ApiError(404, 'Không tìm thấy sách!');
        }
        return deletedSach;
    }

    async findAll(query = {}) {
        const page = parseInt(query.page) || 1;
        const limit = parseInt(query.limit) || 10;
        const skip = (page - 1) * limit;

        const filter = { trangThai: true }; 

        if (query.search && query.search.trim() !== "") {
            filter.$or = [
                { tenSach: { $regex: query.search, $options: 'i' } },
                { tacGia: { $regex: query.search, $options: 'i' } }
            ];
        }
        if (query.maNXB && query.maNXB !== "" && query.maNXB !== "undefined") {
            filter.maNXB = new ObjectId(query.maNXB);
        }

        const booksCursor = Sach.find(filter)
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit);

        const [booksRaw, total] = await Promise.all([
            booksCursor.toArray(),
            Sach.countDocuments(filter)
        ]);

        const books = await populatePublishers(booksRaw);

        return { books: books || [], totalPages: Math.ceil(total / limit) || 1, currentPage: page, totalItems: total || 0 };
    }
    
    async findById(id) {
        if (!ObjectId.isValid(id)) throw new ApiError(400, 'ID không hợp lệ!');
        const sach = await Sach.findOne({ _id: new ObjectId(id) });
        return await populatePublisher(sach);
    }
}

module.exports = new SachService();