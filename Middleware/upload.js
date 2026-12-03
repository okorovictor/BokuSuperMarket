const multer = require('multer');
const {cloudinaryStorage} = require('multer-storage-cloudinary');
const cloudinary = require('../Config/coludinary');

// Configure Cloudinary storage for multer
const storage = new cloudinaryStorage({
    cloudinary: cloudinary,
    params: {
        folder: 'Bokusupermarket', // Specify the folder in Cloudinary where files will be stored
        allowed_formats: ['jpg', 'jpeg', 'png'], 
        transformation: [{ width: 500, height: 500, crop: 'limit' }], // Optional transformation
    },
});