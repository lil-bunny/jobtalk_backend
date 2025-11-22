require('dotenv').config();
const express = require('express');
const cors = require('cors');
const multer = require('multer');
const pdfParse = require('pdf-parse');

const app = express();
app.use(cors());
app.use(express.json());

// Configure multer to store files in memory with size limits
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 }, // 10 MB
  fileFilter: (req, file, cb) => {
    if (file.mimetype !== 'application/pdf') {
      return cb(new Error('Only PDF files are allowed'));
    }
    cb(null, true);
  }
});

// POST /api/parse-pdf - Upload a PDF and return concatenated text
app.post('/api/parse-pdf', upload.single('file'), async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded. Use form field name "file".' });
    }

    const data = await pdfParse(req.file.buffer);
    const text = (data && typeof data.text === 'string') ? data.text.trim() : '';

    return res.json({
      pages: data?.numpages ?? null,
      text
    });
  } catch (err) {
    return next(err);
  }
});

// Multer and general error handler
app.use((err, req, res, next) => {
  if (err) {
    if (err instanceof multer.MulterError) {
      // Multer-specific errors
      if (err.code === 'LIMIT_FILE_SIZE') {
        return res.status(413).json({ error: 'File too large. Max 10MB.' });
      }
      return res.status(400).json({ error: `Upload error: ${err.message}` });
    }

    // Custom file type validation or other errors
    const status = err.message?.includes('PDF') ? 400 : 500;
    return res.status(status).json({ error: err.message || 'Internal server error' });
  }
  next();
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
