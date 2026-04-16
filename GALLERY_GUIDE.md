# 🏛️ Dasauti Mandir Gallery - Photo Management Guide

## Adding Temple Photos

There are **3 ways** to add photos to the gallery:

### **Option 1: Admin Upload Form (Recommended)**
- Visit: `http://localhost:5173/admin/gallery`
- Click "Upload Photo"
- Select image, add title, description, and category
- Photos are automatically stored on Cloudinary CDN
- **Requires:** Cloudinary API credentials in `.env`

### **Option 2: Static Photos (Development)**
Place image files in `/public/gallery/` folder:
```
frontend/public/gallery/
├── entrance.jpg
├── prayer-hall.jpg
├── aarti.jpg
├── festival.jpg
├── deity.jpg
├── community.jpg
├── courtyard.jpg
├── night-view.jpg
└── donation-hall.jpg
```

Then update `src/services/galleryService.js` to point to these local images.

### **Option 3: Database Upload (Production)**
- Photos uploaded via admin form are stored in MongoDB
- Images are hosted on Cloudinary
- Fetch photos dynamically from API `/api/upload`

---

## Recommended Image Specs

| Specification | Details |
|---|---|
| **Dimensions** | 1920x1080 or larger |
| **Format** | JPG, PNG, or WebP |
| **File Size** | 100KB - 10MB |
| **Quality** | High quality (80%+ compression) |
| **Aspect Ratio** | Any (auto-fit in gallery) |

---

## Photo Categories

The gallery supports these categories:
- **Architecture** - Temple structure, entrance, courtyard
- **Interior** - Prayer halls, sanctum, decorations
- **Rituals** - Aarti, prayers, ceremonies
- **Events** - Festivals, celebrations, gatherings
- **Deity** - Idol, sanctum, religious symbols
- **Community** - Devotees, volunteers, gatherings

---

## Setting Up Cloudinary

1. **Create Cloudinary Account:**
   - Visit: https://cloudinary.com
   - Sign up for free account
   - Get API credentials from Dashboard

2. **Add to Backend `.env`:**
   ```env
   CLOUDINARY_CLOUD_NAME=your_cloud_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret
   ```

3. **Test Upload:**
   - Go to Admin Gallery page
   - Upload a test image
   - Image should appear on gallery page

---

## Current Gallery Preview

The gallery displays **9 temple photos**:
1. Temple Entrance
2. Main Prayer Hall
3. Evening Aarti
4. Festival Celebration
5. Sacred Deity
6. Community Gathering
7. Temple Courtyard
8. Night View
9. Donation Hall

---

## API Endpoints

| Endpoint | Method | Description |
|---|---|---|
| `/api/upload` | POST | Upload new photo |
| `/api/upload` | GET | Get all photos |
| `/api/upload/:id` | GET | Get photo by ID |
| `/api/upload/:id` | PATCH | Update photo details |
| `/api/upload/:id` | DELETE | Delete photo |
| `/api/upload/stats/categories` | GET | Get gallery statistics |

---

## Example Upload Request

```bash
curl -X POST http://localhost:5000/api/upload \
  -F "file=@temple.jpg" \
  -F "title=Temple Entrance" \
  -F "description=Main entrance of Dasauti Mandir" \
  -F "category=Architecture"
```

---

## Troubleshooting

### Images Not Uploading?
- Check Cloudinary credentials in `.env`
- Verify file size < 10MB
- Ensure image format is supported

### Photos Not Showing in Gallery?
- Verify MongoDB connection
- Check if photos are saved in database
- Clear browser cache

### Gallery Empty?
- Go to `/admin/gallery` to upload photos
- Or add images to `/public/gallery/` folder
- Update `galleryService.js` with correct paths

---

## Future Enhancements

- [ ] Auto-tagging with AI
- [ ] Photo editing interface
- [ ] Bulk upload support
- [ ] Photo sharing to social media
- [ ] User submissions with moderation
- [ ] Image gallery lightbox
- [ ] Video support

---

**Last Updated:** April 16, 2026
