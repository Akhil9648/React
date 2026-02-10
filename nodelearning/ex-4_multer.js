const express = require('express');
const multer = require('multer');
const fs = require('fs');
const path = require('path');
const app = express();
//Create the uploads directory if it doesn't exist
const dir = './uploads';
if (!fs.existsSync(dir)) {
  fs.mkdirSync(dir);
}
//Setup storage configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, './uploads');
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if(ext == '.pptx'){//ONly accept .pptx files
        cb(null, file.fieldname + '-' + Date.now() + '.pptx');//Save  with a timestamp
    }else{
        cb(new Error('Only .pptx files are allowed!'),false);
        //Reject non-pptx files
    }
  },
});
//Create the multer instance
const upload = multer({ 
    storage: storage, 
    limits: {fileSize: 50 * 1024 * 1024}
});//Limit file size to 50 mb
//Middleware to serve static
//files from 'uploads' directory
app.use('/uploads', express.static('uploads'));

//Serve the file upload form (HTML)
app.get('/', (req, res) => {
  res.send(`
    <form action="/upload" method="POST"
        enctype="multipart/form-data">
        <label for="file">Choose a file:</label><br>
        <input type="file" name="file" id="file"
        accept=".pptx"<br><br>
        <input type="submit" value="Upload">
    </form>`
    );
});
//Handle file upload
app.post('/upload', upload.single('file'), (req, res) => {
  res.send('File uploaded successfully!');
});
//Start the server
app.listen(3000, () => console.log('Server is running http://localhost:3000'))