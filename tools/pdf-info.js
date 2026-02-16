#!/usr/bin/env node

/**
 * PDF Info Tool
 * Part of EditPDFree Tools - https://www.editpdfree.com
 *
 * Get detailed information about a PDF file
 */

const { PDFDocument } = require('pdf-lib');
const fs = require('fs').promises;

async function getPdfInfo(pdfPath) {
  try {
    console.log('EditPDFree Tools - PDF Info');
    console.log('============================\n');

    const pdfBuffer = await fs.readFile(pdfPath);
    const pdfDoc = await PDFDocument.load(pdfBuffer);

    console.log(`File: ${pdfPath}`);
    console.log(`Pages: ${pdfDoc.getPageCount()}`);
    console.log(`Title: ${pdfDoc.getTitle() || 'N/A'}`);
    console.log(`Author: ${pdfDoc.getAuthor() || 'N/A'}`);
    console.log(`Subject: ${pdfDoc.getSubject() || 'N/A'}`);
    console.log(`Creator: ${pdfDoc.getCreator() || 'N/A'}`);
    console.log(`Producer: ${pdfDoc.getProducer() || 'N/A'}`);
    console.log(`Creation Date: ${pdfDoc.getCreationDate() || 'N/A'}`);
    console.log(`Modification Date: ${pdfDoc.getModificationDate() || 'N/A'}`);

    // File size
    const stats = await fs.stat(pdfPath);
    const fileSizeInBytes = stats.size;
    const fileSizeInMB = (fileSizeInBytes / (1024 * 1024)).toFixed(2);
    console.log(`File Size: ${fileSizeInMB} MB`);

    console.log('\nFor more PDF tools, visit: https://www.editpdfree.com');
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
}

const args = process.argv.slice(2);
if (args.length === 0) {
  console.log('Usage: node pdf-info.js <file.pdf>');
  console.log('\nFor online PDF tools, visit https://www.editpdfree.com');
  process.exit(1);
}

getPdfInfo(args[0]);
