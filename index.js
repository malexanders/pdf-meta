const express = require('express');
const multer = require('multer');
const fs = require('fs');
const { PDFDocument } = require('pdf-lib');
const path = require('path');

const app = express();
const port = 3000;

const upload = multer({ dest: 'uploads/' });

app.post('/update-metadata', upload.single('file'), async (req, res) => {
    try {
        const pdfBytes = fs.readFileSync(req.file.path);
        const pdfDoc = await PDFDocument.load(pdfBytes);

        const { title, author, subject, keywords, creator, producer } = req.body;

        pdfDoc.setTitle(title || '');
        pdfDoc.setAuthor(author || '');
        pdfDoc.setSubject(subject || '');
        pdfDoc.setKeywords(keywords ? keywords.split(',') : []);
        pdfDoc.setCreator(creator || 'Matthew A. Smith');
        pdfDoc.setProducer(producer || 'pdf-meta');

        const updatedPdfBytes = await pdfDoc.save();

        // Clean up the uploaded temp file
        fs.unlinkSync(req.file.path);

        res.set({
            'Content-Type': 'application/pdf',
            'Content-Disposition': 'attachment; filename=updated.pdf',
        });

        res.send(Buffer.from(updatedPdfBytes));
    } catch (error) {
        console.error(error);
        res.status(500).send('Failed to update PDF metadata.');
    }
});

app.listen(port, () => {
    console.log(`PDF Metadata Service running at http://localhost:${port}`);
});
