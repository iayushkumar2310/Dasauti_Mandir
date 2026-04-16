# 📸 Local Gallery Setup - Complete Guide

## Overview

The gallery is now configured to use **local images** stored in the frontend public folder. No backend, no cloud storage needed!

## 🚀 Quick Start

### **Step 1: Prepare Images**
1. Collect 9 temple photos (or any images)
2. Resize to ~1920x1080 (for optimal quality)
3. Export as JPG (best for web)

### **Step 2: Add to Folder**
Place images in: **`frontend/public/gallery/`**

Use these exact filenames:
- `01-entrance.jpg`
- `02-prayer-hall.jpg`
- `03-aarti.jpg`
- `04-festival.jpg`
- `05-deity.jpg`
- `06-community.jpg`
- `07-courtyard.jpg`
- `08-night-view.jpg`
- `09-donation-hall.jpg`

### **Step 3: Start Dev Server**
```bash
cd frontend
npm run dev
```

Gallery automatically loads images from the public folder! 🎉

---

## 📁 File Structure

```
frontend/
├── public/
│   └── gallery/
│       ├── 01-entrance.jpg
│       ├── 02-prayer-hall.jpg
│       ├── 03-aarti.jpg
│       ├── 04-festival.jpg
│       ├── 05-deity.jpg
│       ├── 06-community.jpg
│       ├── 07-courtyard.jpg
│       ├── 08-night-view.jpg
│       └── 09-donation-hall.jpg
└── src/
    └── services/
        └── galleryService.js  (configured for local paths)
```

---

## 🎨 Image Categories

| # | Title | Category | Purpose |
|---|-------|----------|---------|
| 01 | Temple Entrance | Architecture | Main entrance view |
| 02 | Prayer Hall | Interior | Prayer space |
| 03 | Evening Aarti | Rituals | Religious ceremony |
| 04 | Festival | Events | Festival celebration |
| 05 | Sacred Deity | Deity | Main deity/idol |
| 06 | Community | Community | Group events |
| 07 | Courtyard | Architecture | Outdoor space |
| 08 | Night View | Architecture | Illuminated temple |
| 09 | Donation Hall | Interior | Donation area |

---

## 🖼️ Best Practices

### Image Specifications
- **Format:** JPG (best), PNG, or WebP
- **Dimensions:** 1920x1080 (landscape) recommended
- **File Size:** 100KB - 1MB per image
- **Quality:** 80-90% compression

### Where to Find Images
- 📷 **Your photos:** Use actual Dasauti Mandir photos
- 🌐 **Stock sites:**
  - https://unsplash.com/search/temple
  - https://pixabay.com/search/temple/
  - https://pexels.com/search/temple/
  - https://commons.wikimedia.org (temples)

### Image Optimization
```bash
# Using ImageMagick (macOS)
brew install imagemagick

# Resize and compress
convert input.jpg -resize 1920x1080 -quality 85 output.jpg
```

---

## 🔄 How It Works

1. **Service Layer:** `galleryService.js` defines all images with local paths
2. **Public Folder:** Images served directly from `/public/gallery/`
3. **No Backend Needed:** Static files, instant loading
4. **Fast Loading:** Local files = no API delays
5. **Responsive:** Grid adapts to all screen sizes

### Image Flow
```
Gallery Page
    ↓
Imports galleryService.js
    ↓
Reads image paths (/gallery/xx-*.jpg)
    ↓
Serves from public folder
    ↓
Displays with filtering & lightbox
```

---

## ✨ Features

✅ **Category Filtering** - Filter by Architecture, Interior, Rituals, Events, Deity, Community
✅ **Image Lightbox** - Click to view full size
✅ **Navigation** - Previous/Next buttons in lightbox
✅ **Responsive Grid** - Mobile, tablet, desktop views
✅ **Fast Loading** - Local files, no uploads
✅ **Image Preview** - Shows image info and description
✅ **Graceful Fallback** - Shows gradient if image missing

---

## 🆘 Troubleshooting

### **Images Not Showing?**
1. Check filenames match exactly (case-sensitive)
2. Verify files in `frontend/public/gallery/`
3. Clear browser cache (Cmd+Shift+R)
4. Check console for 404 errors

### **Wrong Image Showing?**
1. Verify file naming (01-, 02-, etc.)
2. Ensure correct numbering sequence
3. Reload dev server

### **Gallery is Empty?**
1. Verify folder exists: `frontend/public/gallery/`
2. Add at least one image
3. Restart `npm run dev`

### **Image Quality Issues?**
1. Resize to 1920x1080
2. Use 85% JPG compression
3. Optimize with ImageMagick or online tools

---

## 🔧 Customizing Gallery

### Add More Images
1. Add image to `/public/gallery/`
2. Update `src/services/galleryService.js`
3. Add new object to `galleryImages` array

### Example:
```javascript
{
  id: 10,
  title: 'Bell Tower',
  description: 'The sacred bell tower',
  category: 'Architecture',
  image: '/gallery/10-bell-tower.jpg',
  alt: 'Temple bell tower'
}
```

### Change Categories
Edit categories in `galleryService.js`:
```javascript
category: 'YourCategory' // e.g., 'Renovation', 'Statues'
```

---

## 🌐 Gallery URL

When running dev server:
```
http://localhost:5173/gallery
```

To see statistics:
```
http://localhost:5173/gallery  (scroll to bottom)
```

---

## 📊 Current Status

| Item | Status |
|------|--------|
| Gallery Page | ✅ Ready |
| Image Service | ✅ Configured |
| Local Paths | ✅ Set up |
| Category Filter | ✅ Working |
| Image Lightbox | ✅ Implemented |
| Responsive Grid | ✅ Active |
| **Images** | ⏳ **Waiting to be added** |

---

## 💡 Pro Tips

1. **Start with one image** to test setup
2. **Use consistent aspect ratios** for gallery alignment
3. **Optimize images** before adding (better performance)
4. **Add descriptions** that are informative
5. **Use high-quality originals** (downscaling is better than upscaling)

---

## 🎯 Next Steps

1. ✅ Frontend gallery configured
2. ⏳ Add images to `frontend/public/gallery/`
3. ⏳ Test in browser at `http://localhost:5173/gallery`
4. ⏳ Verify filtering and lightbox work
5. ⏳ Deploy to production

---

## 📞 Support

For help with image optimization:
- Use free tools: TinyPNG, Squoosh, or ImageMagick
- Check file sizes (target: 100-500KB per image)
- Test in browser DevTools (Network tab)

---

**Gallery is ready! Just add your photos.** 🏛️✨
