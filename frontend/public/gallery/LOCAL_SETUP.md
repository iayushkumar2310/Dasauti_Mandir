# 🏛️ Local Photo Setup Guide

## Directory Structure

Create this structure in your frontend:

```
frontend/public/gallery/
├── 01-entrance.jpg
├── 02-prayer-hall.jpg
├── 03-aarti.jpg
├── 04-festival.jpg
├── 05-deity.jpg
├── 06-community.jpg
├── 07-courtyard.jpg
├── 08-night-view.jpg
└── 09-donation-hall.jpg
```

## How to Add Your Local Photos

### **Step 1: Prepare Images**
1. Collect or download temple photos
2. Resize to optimal size (1920x1080 recommended)
3. Name them with prefix (01-entrance.jpg, 02-prayer-hall.jpg, etc.)

### **Step 2: Add to Folder**
Place images in: `/frontend/public/gallery/`

### **Step 3: Gallery Auto-Updates**
The gallery will automatically display all images with proper:
- Filtering by category
- Image preview in lightbox
- Responsive grid layout
- Fast local loading

## Image Naming Convention

Use this format:
```
[NUMBER]-[CATEGORY]-[TITLE].jpg
```

Examples:
- `01-entrance.jpg` - Temple entrance
- `02-prayer-hall.jpg` - Prayer hall
- `03-aarti.jpg` - Evening ceremony
- `04-festival.jpg` - Festival decoration
- `05-deity.jpg` - Sacred idol
- `06-community.jpg` - Community event
- `07-courtyard.jpg` - Courtyard view
- `08-night-view.jpg` - Night illumination
- `09-donation-hall.jpg` - Donation area

## Image Specifications

| Property | Specification |
|----------|---|
| Format | JPG, PNG, WebP |
| Size | Max 5MB each |
| Dimensions | 1920x1080 or similar |
| Quality | 80-90% compression |
| DPI | 72 DPI (web) |

## Current Status

✅ Gallery Service Ready (local paths configured)
⏳ Waiting for image files in `/public/gallery/`
⏳ Photos will auto-load once added

## Testing Without Images

The gallery page includes graceful fallback:
- Shows gradient placeholder if image missing
- Still displays title and description
- Category filtering still works
- No errors in console

## How Gallery Works

1. Images served from `/public/gallery/` (local static folder)
2. No backend API needed for serving
3. No Cloudinary credentials required
4. Fast loading (no upload processing)
5. Works offline during development

## Adding More Photos Later

1. Add image to `/public/gallery/`
2. Update `src/services/galleryService.js` with new entry
3. Reload page - gallery updates automatically

## Example Entry

```javascript
{
  id: 10,
  title: 'Bell Tower',
  description: 'The sacred bell tower of the temple',
  category: 'Architecture',
  image: '/gallery/10-bell-tower.jpg',
  alt: 'Temple bell tower'
}
```

---

**Note:** All images are loaded locally from the public folder. No external API or storage needed!
