# ✅ Local Gallery Quick Checklist

## Setup Gallery with Local Photos

### 📋 Checklist

- [ ] **Prepare Images**
  - [ ] Collect 9 temple photos (or use stock images)
  - [ ] Resize to 1920x1080
  - [ ] Export as JPG format
  - [ ] Optimize file size (100-500KB each)

- [ ] **Add to Project**
  - [ ] Create folder: `frontend/public/gallery/`
  - [ ] Copy images to that folder
  - [ ] Rename with correct numbering:
    - [ ] `01-entrance.jpg`
    - [ ] `02-prayer-hall.jpg`
    - [ ] `03-aarti.jpg`
    - [ ] `04-festival.jpg`
    - [ ] `05-deity.jpg`
    - [ ] `06-community.jpg`
    - [ ] `07-courtyard.jpg`
    - [ ] `08-night-view.jpg`
    - [ ] `09-donation-hall.jpg`

- [ ] **Test Gallery**
  - [ ] Start dev server: `npm run dev`
  - [ ] Visit: `http://localhost:5173/gallery`
  - [ ] Check all 9 images appear
  - [ ] Test category filtering
  - [ ] Click images to view in lightbox
  - [ ] Test Previous/Next buttons

### 🎯 Success Criteria

✅ All 9 images display in gallery grid
✅ Images show correct titles
✅ Category filter works
✅ Lightbox viewer opens on click
✅ Navigation buttons work in lightbox
✅ Gallery responsive on mobile

---

## 📥 Where to Get Temple Photos

### Option 1: Real Temple Photos
- Use actual Dasauti Mandir photos if available
- Ask temple members for permission
- Take your own photos if visiting

### Option 2: Stock Image Sites
**Free stock photos:**
- [Unsplash](https://unsplash.com/search/temple)
- [Pixabay](https://pixabay.com/search/temple/)
- [Pexels](https://pexels.com/search/temple/)
- [Wikimedia Commons](https://commons.wikimedia.org)

**Search terms:**
- "Hindu temple"
- "Mandir"
- "Temple architecture"
- "Temple interior"
- "Temple deity"
- "Temple festival"

### Option 3: Generate Placeholder Images
Use online tools for quick testing:
- [Placeholder.com](https://placeholder.com)
- [Unsplash](https://unsplash.com) - Random temples
- [Pixabay](https://pixabay.com) - Search "temple"

---

## 🖼️ Image Optimization

### Resize Images (macOS with ImageMagick)
```bash
# Install
brew install imagemagick

# Resize and compress
for file in *.jpg; do
    convert "$file" -resize 1920x1080 -quality 85 "optimized_$file"
done
```

### Online Tools
- **TinyPNG/TinyJPG:** https://tinypng.com
- **Squoosh:** https://squoosh.app
- **Pixlr:** https://pixlr.com

### Target Specifications
- Width: 1920px
- Quality: 85%
- File size: 200-500KB per image

---

## 🚀 Deployment Checklist

- [ ] All 9 images added to `frontend/public/gallery/`
- [ ] Gallery page tested and working
- [ ] Image filenames correct (01-, 02-, etc.)
- [ ] Gallery filtering working
- [ ] Lightbox viewer functioning
- [ ] Responsive on mobile devices
- [ ] Images optimized for web
- [ ] .gitignore configured (optional)

---

## 🔗 File Locations

- **Images:** `frontend/public/gallery/*.jpg`
- **Service:** `frontend/src/services/galleryService.js`
- **Gallery Page:** `frontend/src/pages/Gallery.jsx`
- **Setup Guide:** [LOCAL_GALLERY_SETUP.md](LOCAL_GALLERY_SETUP.md)

---

## 💡 Tips

1. **Start with one image** to test setup
2. **Use consistent image quality** across all photos
3. **Add descriptions** that are informative and temple-relevant
4. **Test on mobile** to ensure responsive display
5. **Keep image sizes reasonable** for faster loading

---

## 🆘 Troubleshooting

| Issue | Solution |
|-------|----------|
| Images not showing | Check filenames, folder location |
| Wrong images | Verify numbering (01, 02, 03...) |
| Gallery empty | Add images to `frontend/public/gallery/` |
| Slow loading | Compress images more |
| Mobile broken | Test with browser DevTools |

---

**Ready? Start with the ✅ checklist above!**
