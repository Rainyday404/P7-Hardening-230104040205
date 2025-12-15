let members = require('../data/members.data'); // Import data dummy

// Fungsi utilitas untuk mendapatkan ID berikutnya
const getNextId = () => {
    return members.length > 0 ? Math.max(...members.map(m => m.id)) + 1 : 1;
};

// --- VALIDATION UTILITY ---
const validateMember = (body) => {
    const { name, role } = body;
    const errors = [];

    // Validasi field 'name'
    if (!name || typeof name !== 'string' || name.trim() === '') {
        errors.push({ field: 'name', message: "Field 'name' wajib diisi" });
    }

    // Validasi field 'role'
    if (!role || typeof role !== 'string' || role.trim() === '') {
        errors.push({ field: 'role', message: "Field 'role' wajib diisi" });
    }
    
    return errors; // Mengembalikan array of errors
}
// --------------------------

// 1. GET All (200)
exports.getAll = (req, res) => {
    res.status(200).json({
        status: "success",
        data: members
    });
};

// 2. GET by ID (200 / 404)
exports.getById = (req, res) => {
    const id = parseInt(req.params.id);
    const member = members.find(m => m.id === id);

    if (!member) {
        // Status Code 404 jika tidak ditemukan
        return res.status(404).json({
            status: "fail",
            message: "Data anggota tidak ditemukan"
        });
    }
    
    res.status(200).json({
        status: "success",
        data: member
    });
};

// 3. POST (201 / 400)
exports.create = (req, res) => {
    const errors = validateMember(req.body); // Validasi

    if (errors.length > 0) {
        // Status Code 400 jika validasi gagal
        return res.status(400).json({ 
            status: "fail",
            // Sederhanakan pesan error agar sesuai format di UTS
            message: errors[0].message 
        });
    }
    
    const { name, role, joinedAt } = req.body;
    
    const newMember = {
        id: getNextId(),
        name,
        role,
        joinedAt: joinedAt || new Date().toISOString().split('T')[0] 
    };

    members.push(newMember);

    // Status Code 201 (Created)
    res.status(201).json({ 
        status: "success",
        message: "Data anggota berhasil ditambahkan",
        data: newMember
    });
};

// 4. PUT (200 / 400 / 404)
exports.update = (req, res) => {
    const id = parseInt(req.params.id);
    const index = members.findIndex(m => m.id === id);

    if (index === -1) {
        // Status Code 404 jika ID tidak ditemukan
        return res.status(404).json({ 
            status: "fail", 
            message: "Data anggota tidak ditemukan" 
        });
    }

    const errors = validateMember(req.body); // Validasi input baru

    if (errors.length > 0) {
        // Status Code 400 jika validasi gagal
        return res.status(400).json({ 
            status: "fail",
            message: errors[0].message
        });
    }

    const { name, role, joinedAt } = req.body;

    members[index] = {
        id, 
        name,
        role,
        joinedAt: joinedAt || members[index].joinedAt 
    };

    // Status Code 200 (OK)
    res.status(200).json({
        status: "success",
        message: "Data anggota berhasil diperbarui",
        data: members[index]
    });
};

// 5. DELETE (204 / 404)
exports.remove = (req, res) => {
    const id = parseInt(req.params.id);
    const index = members.findIndex(m => m.id === id);

    if (index === -1) {
        // Status Code 404 jika ID tidak ditemukan
        return res.status(404).json({ 
            status: "fail", 
            message: "Data anggota tidak ditemukan" 
        });
    }

    members.splice(index, 1);

    // Status Code 204 (No Content) untuk DELETE sukses
    res.status(204).send(); 
};

// 6. Endpoint Info (200)
exports.getInfo = (req, res) => {
    // Prinsip: Discoverability (7)
    res.status(200).json({
        serviceName: "UTS Web Service Engineering",
        resource: "members (Anggota Organisasi)",
        nim: "23104040205",
        developer: "Nama Anda",
        endpoints: [
            "GET /api/members",
            "GET /api/members/:id",
            "POST /api/members",
            "PUT /api/members/:id",
            "DELETE /api/members/:id",
            "GET /api/info"
        ]
    });
};