#!/bin/bash

# Local Photo Setup Script
# Creates placeholder images for gallery testing

echo "🏛️ Dasauti Mandir - Local Photo Setup"
echo "======================================"

GALLERY_DIR="./frontend/public/gallery"

# Check if directory exists
if [ ! -d "$GALLERY_DIR" ]; then
    mkdir -p "$GALLERY_DIR"
    echo "✓ Created gallery directory: $GALLERY_DIR"
fi

# List of required images
IMAGES=(
    "01-entrance.jpg"
    "02-prayer-hall.jpg"
    "03-aarti.jpg"
    "04-festival.jpg"
    "05-deity.jpg"
    "06-community.jpg"
    "07-courtyard.jpg"
    "08-night-view.jpg"
    "09-donation-hall.jpg"
)

echo ""
echo "Required image files:"
echo "====================="

for image in "${IMAGES[@]}"; do
    if [ -f "$GALLERY_DIR/$image" ]; then
        echo "✓ $image (exists)"
    else
        echo "⏳ $image (missing)"
    fi
done

echo ""
echo "Instructions:"
echo "============="
echo "1. Download or take temple photos"
echo "2. Rename files to match the naming scheme above"
echo "3. Place them in: $GALLERY_DIR/"
echo "4. Restart the dev server"
echo ""
echo "Or download sample images from:"
echo "https://unsplash.com/search/temple"
echo "https://pixabay.com/search/temple/"
echo ""
echo "✓ Setup complete! Add images to proceed."
