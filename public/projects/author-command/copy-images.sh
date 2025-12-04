#!/bin/bash
# Script to copy all 8 AuthorCommand Console screenshots
# Usage: ./copy-images.sh <path_to_image1> <path_to_image2> ...

TARGET_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"

echo "Copying AuthorCommand Console screenshots..."
echo "Target directory: $TARGET_DIR"
echo ""

# Suggested filenames based on image descriptions
FILENAMES=(
  "01-dashboard.png"
  "02-editorial-setup.png"
  "03-upload.png"
  "04-loading-10.png"
  "05-loading-76.png"
  "06-ideas-analysis.png"
  "07-cross-chapter-consistency.png"
  "08-consistency-problems.png"
)

if [ $# -eq 0 ]; then
  echo "Usage: $0 <image1> <image2> ... <image8>"
  echo ""
  echo "Or provide the directory containing all 8 images:"
  echo "  $0 /path/to/images/*.png"
  exit 1
fi

counter=0
for img in "$@"; do
  if [ -f "$img" ]; then
    if [ $counter -lt ${#FILENAMES[@]} ]; then
      target="${FILENAMES[$counter]}"
      echo "Copying: $(basename "$img") -> $target"
      cp "$img" "$TARGET_DIR/$target"
      counter=$((counter + 1))
    fi
  fi
done

echo ""
echo "✓ Copied $counter images"
ls -lh "$TARGET_DIR"/*.png 2>/dev/null | awk '{print "  " $9 " (" $5 ")"}'
