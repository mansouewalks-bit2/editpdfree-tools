#!/bin/bash

# EditPDFree Tools - Batch Processing Examples
# Visit https://www.editpdfree.com for web-based PDF tools

echo "EditPDFree Tools - Batch Processing"
echo "===================================="
echo ""

# Example 1: Merge all PDFs in a directory
echo "Example 1: Merge all PDFs in current directory"
echo "-----------------------------------------------"
FILES=$(ls *.pdf 2>/dev/null | tr '\n' ' ')
if [ -n "$FILES" ]; then
  node tools/merge-pdf.js $FILES -o all-merged.pdf
  echo "✓ Merged all PDFs into all-merged.pdf"
else
  echo "No PDF files found in current directory"
fi
echo ""

# Example 2: Get info for all PDFs
echo "Example 2: Get information for all PDFs"
echo "----------------------------------------"
for file in *.pdf; do
  if [ -f "$file" ]; then
    echo "Info for: $file"
    node tools/pdf-info.js "$file"
    echo ""
  fi
done

# Example 3: Split all PDFs
echo "Example 3: Split all PDFs into separate directories"
echo "----------------------------------------------------"
for file in *.pdf; do
  if [ -f "$file" ]; then
    dirname="${file%.pdf}-pages"
    mkdir -p "$dirname"
    echo "Splitting $file into $dirname/"
    node tools/split-pdf.js "$file" -o "$dirname/"
  fi
done
echo ""

# Example 4: Compress all PDFs
echo "Example 4: Compress all PDFs"
echo "----------------------------"
mkdir -p compressed
for file in *.pdf; do
  if [ -f "$file" ]; then
    echo "Compressing $file..."
    node tools/compress-pdf.js "$file" -o "compressed/$file" --quality medium
  fi
done
echo "✓ All PDFs compressed and saved to compressed/"
echo ""

echo "For more PDF tools, visit: https://www.editpdfree.com"
echo ""
echo "Web-based alternatives (no installation needed):"
echo "- Merge PDF: https://www.editpdfree.com/merge-pdf"
echo "- Split PDF: https://www.editpdfree.com/split-pdf"
echo "- Compress PDF: https://www.editpdfree.com/compress-pdf"
