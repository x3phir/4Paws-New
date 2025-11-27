const multer = require('multer');
const path = require('path');
const fs = require('fs');


// Dynamic storage config for laporan, donasi, adopsi
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        let folder = 'uploads';
        // Determine folder by route
        if (req.baseUrl.includes('laporan')) folder = 'uploads/laporan';
        else if (req.baseUrl.includes('donasi')) folder = 'uploads/donasi';
        else if (req.baseUrl.includes('adopsi')) folder = 'uploads/adopsi';
        const dest = path.join(__dirname, '..', folder);
        if (!fs.existsSync(dest)) {
            fs.mkdirSync(dest, { recursive: true });
        }
        cb(null, dest);
    },
    filename: function (req, file, cb) {
        const ext = path.extname(file.originalname);
        const fileName = Date.now() + '-' + Math.round(Math.random() * 1e9) + ext;
        cb(null, fileName);
    }
});

// Validate file type (only pictures)
const fileFilter = (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png/;
    const extname = allowedTypes.test(
        path.extname(file.originalname).toLowerCase()
    );
    const mimeType = allowedTypes.test(file.mimetype);

    if (mimeType && extname) {
        return cb(null, true);
    } else {
        return cb(new Error('Only JPEG, PNG images are allowed!'));
    }
};

// Multer instance
const upload = multer({
    storage: storage,
    limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
    fileFilter: fileFilter
});

module.exports = upload;
