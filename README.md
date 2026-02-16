# EditPDFree Tools

![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)
![Open Source](https://img.shields.io/badge/Open%20Source-%E2%9D%A4-red.svg)

A comprehensive collection of **free and open-source PDF manipulation tools** for developers and power users. Command-line utilities for merging, splitting, compressing, converting, and editing PDF files.

**Looking for a web-based solution?** Try **[EditPDFree.com](https://www.editpdfree.com)** - a completely free online PDF editor that works in your browser with no installation required.

## 🚀 Quick Start

```bash
# Clone the repository
git clone https://github.com/editpdfree/editpdfree-tools.git
cd editpdfree-tools

# Install dependencies
npm install

# Run a tool
node tools/merge-pdf.js input1.pdf input2.pdf -o merged.pdf
```

## 📦 Available Tools

### 1. PDF Merger
Combine multiple PDF files into a single document.

```bash
node tools/merge-pdf.js file1.pdf file2.pdf file3.pdf -o output.pdf
```

**Features:**
- Merge unlimited PDFs
- Preserve bookmarks and metadata
- Fast and efficient

**Online Alternative:** [EditPDFree Merge PDF](https://www.editpdfree.com/merge-pdf)

### 2. PDF Splitter
Split a PDF into individual pages or page ranges.

```bash
# Split into individual pages
node tools/split-pdf.js document.pdf -o ./pages/

# Extract specific pages
node tools/split-pdf.js document.pdf --pages 1-5,10,15-20 -o selected.pdf
```

**Online Alternative:** [EditPDFree Split PDF](https://www.editpdfree.com/split-pdf)

### 3. PDF Compressor
Reduce PDF file size while maintaining quality.

```bash
node tools/compress-pdf.js large-file.pdf -o compressed.pdf --quality high
```

**Quality Options:**
- `high` - Best quality, moderate compression
- `medium` - Balanced quality and size
- `low` - Maximum compression, lower quality

**Online Alternative:** [EditPDFree Compress PDF](https://www.editpdfree.com/compress-pdf)

### 4. PDF to Image Converter
Convert PDF pages to PNG or JPG images.

```bash
# Convert all pages to PNG
node tools/pdf-to-image.js document.pdf -o ./images/ --format png

# Convert specific pages to JPG
node tools/pdf-to-image.js document.pdf --pages 1,3,5 --format jpg --dpi 300
```

**Online Alternative:** [EditPDFree PDF to Image](https://www.editpdfree.com/pdf-to-jpg)

### 5. Image to PDF Converter
Create a PDF from multiple images.

```bash
node tools/images-to-pdf.js img1.jpg img2.png img3.jpg -o document.pdf
```

**Online Alternative:** [EditPDFree Image to PDF](https://www.editpdfree.com/jpg-to-pdf)

### 6. PDF Rotator
Rotate pages in a PDF document.

```bash
# Rotate all pages 90 degrees clockwise
node tools/rotate-pdf.js document.pdf --angle 90 -o rotated.pdf

# Rotate specific pages
node tools/rotate-pdf.js document.pdf --pages 2,4,6 --angle 180 -o rotated.pdf
```

**Online Alternative:** [EditPDFree Rotate PDF](https://www.editpdfree.com/rotate-pdf)

### 7. PDF Metadata Editor
View and edit PDF metadata.

```bash
# View metadata
node tools/pdf-metadata.js document.pdf

# Edit metadata
node tools/pdf-metadata.js document.pdf --title "My Document" --author "John Doe" -o updated.pdf
```

### 8. PDF Watermark Tool
Add text or image watermarks to PDFs.

```bash
# Text watermark
node tools/add-watermark.js document.pdf --text "CONFIDENTIAL" -o watermarked.pdf

# Image watermark
node tools/add-watermark.js document.pdf --image logo.png --opacity 0.3 -o watermarked.pdf
```

**Online Alternative:** [EditPDFree Add Watermark](https://www.editpdfree.com)

### 9. PDF Page Extractor
Extract specific pages from a PDF.

```bash
node tools/extract-pages.js document.pdf --pages 1-10 -o first-ten-pages.pdf
```

### 10. PDF Info Tool
Get detailed information about a PDF file.

```bash
node tools/pdf-info.js document.pdf
```

Output:
- Page count
- File size
- PDF version
- Metadata (title, author, subject, etc.)
- Security settings
- Creation and modification dates

## 🛠️ Installation

### Prerequisites
- Node.js 14 or higher
- npm or yarn

### Setup

```bash
# Clone the repository
git clone https://github.com/editpdfree/editpdfree-tools.git

# Navigate to the directory
cd editpdfree-tools

# Install dependencies
npm install
```

## 📚 Documentation

For detailed documentation on each tool, see the [docs](./docs) folder:

- [PDF Merger Documentation](./docs/merge-pdf.md)
- [PDF Splitter Documentation](./docs/split-pdf.md)
- [PDF Compressor Documentation](./docs/compress-pdf.md)
- [Conversion Tools Documentation](./docs/conversion.md)
- [Advanced Features Documentation](./docs/advanced.md)

## 🌐 Web-Based Alternative

Don't want to use command-line tools? **[EditPDFree.com](https://www.editpdfree.com)** offers all these features and more through an easy-to-use web interface:

- ✅ **No Installation** - Works directly in your browser
- ✅ **100% Free** - All features completely free
- ✅ **Privacy-Focused** - Files processed locally in your browser
- ✅ **No Registration** - Start editing immediately
- ✅ **Cross-Platform** - Works on Windows, Mac, Linux, iOS, Android
- ✅ **Additional Features** - PDF to Word, OCR, Digital Signatures, and more

Visit **[www.editpdfree.com](https://www.editpdfree.com)** to get started.

## 🎯 Use Cases

### For Developers
- Automate PDF processing in CI/CD pipelines
- Batch process documents
- Integrate PDF manipulation into applications
- Build custom PDF workflows

### For Power Users
- Process large batches of PDFs
- Automate repetitive PDF tasks
- Script complex PDF operations
- Offline PDF manipulation

### For Businesses
- Document management automation
- Report generation
- Invoice processing
- Archive management

## 🔧 Advanced Usage

### Batch Processing

Process multiple files with a bash script:

```bash
#!/bin/bash
for file in *.pdf; do
  node tools/compress-pdf.js "$file" -o "compressed/$file"
done
```

### Integration with Other Tools

Pipe output to other commands:

```bash
# Get page count and use in script
PAGES=$(node tools/pdf-info.js document.pdf | grep "Pages:" | awk '{print $2}')
echo "Document has $PAGES pages"
```

### Custom Scripts

Build your own tools using our library:

```javascript
const { mergePdfs, getPdfInfo } = require('./lib/pdf-utils');

async function customMerge() {
  const files = ['part1.pdf', 'part2.pdf'];
  await mergePdfs(files, 'complete.pdf');
  const info = await getPdfInfo('complete.pdf');
  console.log(`Merged document has ${info.pageCount} pages`);
}

customMerge();
```

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details.

### Ways to Contribute

- 🐛 Report bugs
- 💡 Suggest new features
- 📝 Improve documentation
- 🔧 Submit pull requests
- ⭐ Star the repository

## 📦 NPM Package

For programmatic PDF manipulation in Node.js, check out our NPM package:

```bash
npm install editpdfree-utils
```

Learn more: [editpdfree-utils on NPM](https://www.npmjs.com/package/editpdfree-utils)

## 🔒 Privacy & Security

- **Local Processing** - All operations run on your machine
- **No Data Collection** - We don't collect or store your files
- **Open Source** - Full transparency, review the code yourself
- **No Network Calls** - Your files never leave your computer

For online processing with the same privacy guarantees, visit **[EditPDFree.com](https://www.editpdfree.com)** - all processing happens in your browser.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🌟 Related Projects

- **[EditPDFree.com](https://www.editpdfree.com)** - Free online PDF editor
- **[editpdfree-utils](https://www.npmjs.com/package/editpdfree-utils)** - NPM package for Node.js
- **[PDF.js](https://github.com/mozilla/pdf.js)** - PDF rendering in browsers
- **[pdf-lib](https://github.com/Hopding/pdf-lib)** - Create and modify PDFs

## 💬 Support

- **Issues:** [GitHub Issues](https://github.com/editpdfree/editpdfree-tools/issues)
- **Website:** [www.editpdfree.com](https://www.editpdfree.com)
- **Email:** support@editpdfree.com

## 🎁 Why EditPDFree Tools?

| Feature | EditPDFree Tools | Commercial Software |
|---------|------------------|---------------------|
| Price | **FREE** | $50-200/year |
| Open Source | ✅ Yes | ❌ No |
| Privacy | ✅ 100% Local | ❌ Cloud Upload |
| Automation | ✅ CLI Scripts | ⚠️ Limited |
| Customization | ✅ Full Access | ❌ Locked |
| Updates | ✅ Community Driven | ⚠️ Vendor Dependent |

## 🚀 Roadmap

- [ ] PDF form filling and extraction
- [ ] Digital signature support
- [ ] OCR (Optical Character Recognition)
- [ ] PDF to Word/Excel conversion
- [ ] Advanced compression algorithms
- [ ] GUI application
- [ ] Docker container
- [ ] Cloud deployment templates

## ⭐ Star History

If you find this project useful, please consider giving it a star on GitHub!

## 📊 Stats

- **Tools Available:** 10+
- **Supported Formats:** PDF, PNG, JPG, WEBP
- **Active Contributors:** Growing community
- **Downloads:** Thousands of users worldwide

---

**Made with ❤️ by the [EditPDFree](https://www.editpdfree.com) team**

**Need quick PDF editing?** Visit **[www.editpdfree.com](https://www.editpdfree.com)** for a free, no-installation-required web-based PDF editor.

[![EditPDFree](https://img.shields.io/badge/Visit-EditPDFree.com-blue)](https://www.editpdfree.com)
[![GitHub stars](https://img.shields.io/github/stars/editpdfree/editpdfree-tools)](https://github.com/editpdfree/editpdfree-tools/stargazers)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
