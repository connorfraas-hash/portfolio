#!/bin/bash
# Helper script to organize AuthorCommand Console screenshots
# Place your 8 image files in this directory and run this script

DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"
cd "$DIR"

echo "AuthorCommand Console Screenshot Organizer"
echo "==========================================="
echo ""
echo "Expected 8 screenshots. Current files in directory:"
echo ""

# List current image files
ls -1 *.png *.jpg *.jpeg *.webp 2>/dev/nuvscode-file://vscode-app/Users/connorfraas/Library/Application%20Support/Cursor/User/workspaceStorage/1976c5d0f7a56d2a61997c0af81ffb6b/images/66d4dbb95059e3f213cb59fc01cc7308982cae7d64349dec6949711e8a1c3636-e20f36eb-6964-4df8-84af-6cf34be7b2d6.png?t=1764716723891ll | nl

echo ""
echo "The page will automatically display all images in this directory."
echo ""
echo "Suggested naming convention (optional):"
echo "  01-dashboard.png"
echo "  02-editorial-setup.png"
echo "  03-upload.png"
echo "  04-loading-10.png"
echo "  05-loading-76.png"
echo "  06-ideas-analysis.png"
echo "  07-cross-chapter-consistency.png"
echo "  08-consistency-problems.png"
