# ✅ Garbh Grih Quick Setup Checklist

## 🏛️ Garbh Grih (Inner Sanctum) - Sacred Deities Page

Beautiful page showcasing 8 divine deities with descriptions, mantras, and styling.

### 📋 Setup Checklist

#### **Prepare Deity Images**
- [ ] Find or create 8 deity images
- [ ] Durga (fierce, protective goddess)
- [ ] Shiva (meditation, cosmic dancer)
- [ ] Krishna (divine love, cowherd)
- [ ] Ganesh (wisdom, obstacle remover)
- [ ] Lakshmi (prosperity, wealth)
- [ ] Saraswati (knowledge, arts)
- [ ] Hanuman (devotion, strength)
- [ ] Kali (transformation, liberation)

#### **Optimize Images**
- [ ] Resize to 800x800px (square)
- [ ] Format: JPG or PNG
- [ ] Quality: 85% compression
- [ ] File size: 150-500KB each
- [ ] Clear, high-contrast images

#### **Add to Project**
- [ ] Create folder: `frontend/public/deities/`
- [ ] Copy images to folder
- [ ] Rename exactly:
  - [ ] `01-durga.jpg`
  - [ ] `02-shiva.jpg`
  - [ ] `03-krishna.jpg`
  - [ ] `04-ganesh.jpg`
  - [ ] `05-lakshmi.jpg`
  - [ ] `06-saraswati.jpg`
  - [ ] `07-hanuman.jpg`
  - [ ] `08-kali.jpg`

#### **Test Page**
- [ ] Start dev server: `npm run dev`
- [ ] Visit: `http://localhost:5173/gardhgrih`
- [ ] Verify all 8 deities appear
- [ ] Test filtering by attributes
- [ ] Click cards to view details
- [ ] Check mobile responsiveness
- [ ] Verify mantras display
- [ ] Test navigation in navbar

### 🎯 Success Criteria

✅ All 8 deity cards display
✅ Images load with fallback gradient
✅ Click card to view full details
✅ Filter by divine qualities works
✅ Mantras show in Sanskrit (ॐ)
✅ Festivals display correctly
✅ Information panels complete
✅ Responsive on mobile/tablet/desktop
✅ Hover animations work
✅ Navigation in navbar active

---

## 📸 Deity Images - Quick Reference

| # | Name | Sanskrit | Color | Festival |
|---|------|----------|-------|----------|
| 01 | Durga | दुर्गा | Red & Gold | Navratri |
| 02 | Shiva | शिव | White & Blue | Maha Shivaratri |
| 03 | Krishna | कृष्ण | Blue & Yellow | Janmashtami |
| 04 | Ganesh | गणेश | Red & Yellow | Ganesh Chaturthi |
| 05 | Lakshmi | लक्ष्मी | Gold & White | Diwali |
| 06 | Saraswati | सरस्वती | White & Yellow | Basant Panchami |
| 07 | Hanuman | हनुमान | Saffron & Red | Hanuman Jayanti |
| 08 | Kali | काली | Black & Red | Kali Puja |

---

## 🖼️ Image Resources

### Free Stock Sites
- **Unsplash** - https://unsplash.com/search/hindu-deity
- **Pixabay** - https://pixabay.com/search/hindu-god/
- **Pexels** - https://pexels.com/search/deity/
- **Wikimedia Commons** - hindudeity images

### Search Terms
- "Hindu deity art [name]"
- "Mandir idol [name]"
- "[Deity] traditional illustration"
- "Indian classical god [name]"

### Temple Photos
- Use actual temple idol photos
- Well-lit, clear images
- Direct view of deity

---

## 🚀 Quick Start Commands

```bash
# Start dev server
cd frontend
npm run dev

# Visit page
# http://localhost:5173/gardhgrih
```

---

## 📁 File Locations

| File | Purpose |
|------|---------|
| `frontend/public/deities/` | Image folder (add 8 images) |
| `src/pages/GardhGrih.jsx` | Main page component |
| `src/components/DeityCard.jsx` | Deity card component |
| `src/services/deitiesService.js` | Deity data & info |
| `src/App.jsx` | Route configured |
| `src/components/Navbar.jsx` | Menu link added |

---

## 🎨 Page Features

- **Hero Section** - Sacred header with Om symbol
- **Attribute Filter** - Filter deities by qualities
- **Deity Grid** - All 8 deities in cards
- **Detailed Panel** - Full info for selected deity
- **Information Cards** - About the sanctum
- **Reference Table** - Quick deity lookup

---

## 💡 Tips

1. **Use consistent image quality** across all deities
2. **Square images** (800x800) work best
3. **High contrast** helps images stand out
4. **Test on mobile** to ensure responsiveness
5. **Keep images optimized** for fast loading

---

## 🔧 Customization

### Change Colors
Edit Tailwind classes in:
- `GardhGrih.jsx`
- `DeityCard.jsx`

### Add Deity
Edit `deitiesService.js` and add to array

### Modify Text
Edit in `deitiesService.js` deity objects

### Update Styling
All CSS is Tailwind - edit inline classes

---

## 🆘 Troubleshooting

### Images Not Showing
- ✓ Check filenames match exactly
- ✓ Verify folder: `/public/deities/`
- ✓ Clear browser cache (Cmd+Shift+R)
- ✓ Check console for 404 errors

### Wrong Information
- ✓ Verify deitiesService.js
- ✓ Check deity numbering
- ✓ Reload page

### Mobile Layout Broken
- ✓ Test with DevTools
- ✓ Check Tailwind classes
- ✓ Clear CSS cache

---

## 📊 Page Statistics

- **Total Deities:** 8
- **Attributes:** 20+
- **Festivals:** 8
- **Mantras:** 8 (Sanskrit)
- **Responsive:** Yes (mobile/tablet/desktop)
- **Performance:** Fast (no API calls)

---

## ✨ Next Steps

1. **Gather deity images** (8 images needed)
2. **Optimize images** (800x800px, JPG)
3. **Add to folder** (`frontend/public/deities/`)
4. **Test page** (`http://localhost:5173/gardhgrih`)
5. **Verify all features** work correctly

---

**Garbh Grih page is ready to display your deity images!** 🕉️
