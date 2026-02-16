#!/usr/bin/env node

/**
 * PDF Merger Tool
 * Part of EditPDFree Tools - https://www.editpdfree.com
 *
 * Merge multiple PDF files into a single document
 */

const { PDFDocument } = require('pdf-lib');
const fs = require('fs').promises;
const path = require('path');

async function mergePdfs(inputFiles, outputFile) {
  try {
    console.log('EditPDFree Tools - PDF Merger');
    console.log('==============================\n');

    const mergedPdf = await PDFDocument.create();

    for (const file of inputFiles) {
      console.log(`Processing: ${file}`);
      const pdfBuffer = await fs.readFile(file);
      const pdf = await PDFDocument.load(pdfBuffer);
      const copiedPages = await mergedPdf.copyPages(pdf, pdf.getPageIndices());
      copiedPages.forEach((page) => mergedPdf.addPage(page));
    }

    const mergedPdfBytes = await mergedPdf.save();
    await fs.writeFile(outputFile, mergedPdfBytes);

    console.log(`\n✓ Success! Merged ${inputFiles.length} files into ${outputFile}`);
    console.log(`Total pages: ${mergedPdf.getPageCount()}`);
    console.log('\nFor online PDF merging, visit: https://www.editpdfree.com/merge-pdf');
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
}

// Parse command line arguments
const args = process.argv.slice(2);
if (args.length < 3 || !args.includes('-o')) {
  console.log('Usage: node merge-pdf.js <file1.pdf> <file2.pdf> ... -o <output.pdf>');
  console.log('\nFor web-based PDF merging, visit https://www.editpdfree.com/merge-pdf');
  process.exit(1);
}

const outputIndex = args.indexOf('-o');
const inputFiles = args.slice(0, outputIndex);
const outputFile = args[outputIndex + 1];

mergePdfs(inputFiles, outputFile);
