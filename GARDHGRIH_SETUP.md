# 🕉️ Garbh Grih - Sacred Inner Sanctum Page

## Overview

**Garbh Grih** (गर्भ गृह) means "inner womb" or "innermost chamber" - the holiest part of a Hindu temple where the principal deity resides.

This beautifully designed page showcases the 8 divine deities of Dasauti Mandir with:
- ✅ Detailed deity information
- ✅ Sacred mantras in Sanskrit
- ✅ Festival associations
- ✅ Divine qualities/attributes
- ✅ Spiritual significance
- ✅ High-quality deity images
- ✅ Interactive filtering system
- ✅ Responsive, accessible design

## Page Features

### 1. **Hero Section**
- Sacred header with Om (🕉️) symbol
- Title: "Garbh Grih" in English and Devanagari
- Spiritual introduction to the inner sanctum

### 2. **Attribute Filter**
- Filter deities by divine qualities:
  - Strength, Protection, Courage, Victory
  - Destruction, Meditation, Consciousness
  - Love, Wisdom, Joy, Devotion
  - Knowledge, Arts, Learning
  - And more...

### 3. **Deity Grid**
- Display all 8 deities in beautiful cards
- Click any card to view detailed information
- Shows image, name, Sanskrit, and key attributes
- Hover effects for interactivity

### 4. **Detailed Deity Panel**
When you click a deity, you see:
- **Large Image**: High-quality deity image
- **Name & Sanskrit**: English and Devanagari script
- **Full Description**: Detailed explanation of the deity
- **Divine Qualities**: List of attributes
- **Festival**: Associated celebration/festival
- **Sacred Mantra**: Sanskrit mantra (ॐ ...)
- **Color**: Associated sacred colors
- **Symbolism**: Spiritual significance

### 5. **Inner Sanctum Information**
Three information cards about the temple's inner chamber:
- Sacred Space
- Daily Worship & Aarti
- Devotion & Blessings

### 6. **Deity Reference Table**
Complete table showing:
- All 8 deities
- Sanskrit names
- Associated festivals
- Primary divine quality

## The 8 Deities

### 1. **Durga** (दुर्गा) - Goddess of Protection
- **Attributes:** Strength, Protection, Courage, Victory
- **Festival:** Navratri (Sep/Oct)
- **Color:** Red & Gold
- **Mantra:** ॐ दुं दुर्गायै नमः

### 2. **Shiva** (शिव) - God of Meditation
- **Attributes:** Destruction, Meditation, Consciousness, Transformation
- **Festival:** Maha Shivaratri (Feb/Mar)
- **Color:** White & Blue
- **Mantra:** ॐ नमः शिवाय

### 3. **Krishna** (कृष्ण) - God of Divine Love
- **Attributes:** Love, Wisdom, Joy, Devotion
- **Festival:** Janmashtami (Aug/Sep)
- **Color:** Blue & Yellow
- **Mantra:** ॐ कृष्णाय नमः

### 4. **Ganesh** (गणेश) - Lord of Beginnings
- **Attributes:** Wisdom, Success, Prosperity, Obstacle Removal
- **Festival:** Ganesh Chaturthi (Aug/Sep)
- **Color:** Red & Yellow
- **Mantra:** ॐ गं गणपतये नमः

### 5. **Lakshmi** (लक्ष्मी) - Goddess of Prosperity
- **Attributes:** Wealth, Prosperity, Fortune, Grace
- **Festival:** Diwali (Oct/Nov)
- **Color:** Gold & White
- **Mantra:** ॐ श्रीं महालक्ष्म्यै नमः

### 6. **Saraswati** (सरस्वती) - Goddess of Knowledge
- **Attributes:** Knowledge, Wisdom, Arts, Learning
- **Festival:** Basant Panchami (Jan/Feb)
- **Color:** White & Yellow
- **Mantra:** ॐ ऐं सरस्वत्यै नमः

### 7. **Hanuman** (हनुमान) - Lord of Devotion
- **Attributes:** Devotion, Courage, Strength, Loyalty
- **Festival:** Hanuman Jayanti (Apr)
- **Color:** Saffron & Red
- **Mantra:** ॐ हनुमते नमः

### 8. **Kali** (काली) - Goddess of Transformation
- **Attributes:** Destruction of Evil, Liberation, Time, Transformation
- **Festival:** Kali Puja (Oct/Nov)
- **Color:** Black & Red
- **Mantra:** ॐ कालिकायै नमः

## Setting Up Images

### Required Images
Place 8 deity images in: `frontend/public/deities/`

| File | Deity | Size | Format |
|------|-------|------|--------|
| `01-durga.jpg` | Durga | 800x800px | JPG/PNG |
| `02-shiva.jpg` | Shiva | 800x800px | JPG/PNG |
| `03-krishna.jpg` | Krishna | 800x800px | JPG/PNG |
| `04-ganesh.jpg` | Ganesh | 800x800px | JPG/PNG |
| `05-lakshmi.jpg` | Lakshmi | 800x800px | JPG/PNG |
| `06-saraswati.jpg` | Saraswati | 800x800px | JPG/PNG |
| `07-hanuman.jpg` | Hanuman | 800x800px | JPG/PNG |
| `08-kali.jpg` | Kali | 800x800px | JPG/PNG |

### Image Guidelines
- **Format:** JPG (best), PNG, or WebP
- **Size:** 800x800px minimum (square)
- **Quality:** 85-90% compression
- **File Size:** 150-500KB per image
- **Background:** Colored or transparent
- **Clarity:** High resolution, good contrast

### Where to Find Deity Images

**Traditional Art:**
- Search "Hindu deity art [deity name]"
- Look for classical Indian religious art
- High-quality illustrated deities

**Stock Sites:**
- [Wikimedia Commons](https://commons.wikimedia.org) - Hindu deity images
- [Unsplash](https://unsplash.com) - Search "Hindu deity"
- [Pixabay](https://pixabay.com) - Search "Hindu god"
- [Pexels](https://pexels.com) - Temple images

**Temple Photos:**
- Photograph temple idols (if available)
- Professional deity images
- Well-lit and composed

## Installation Steps

### Step 1: Prepare Images
1. Collect 8 deity images
2. Resize to 800x800px (square)
3. Optimize: 85% quality, 200-500KB
4. Test images look good

### Step 2: Add to Folder
```
frontend/public/deities/
├── 01-durga.jpg
├── 02-shiva.jpg
├── 03-krishna.jpg
├── 04-ganesh.jpg
├── 05-lakshmi.jpg
├── 06-saraswati.jpg
├── 07-hanuman.jpg
└── 08-kali.jpg
```

### Step 3: Start Dev Server
```bash
cd frontend
npm run dev
```

### Step 4: View Page
Visit: `http://localhost:5173/gardhgrih`

### Step 5: Test Features
- ✅ All 8 deities display
- ✅ Click cards to view details
- ✅ Filter by attributes works
- ✅ Mantras display correctly
- ✅ Information complete
- ✅ Responsive on mobile

## Customization

### Add More Deities
Edit `src/services/deitiesService.js`:

```javascript
{
  id: 9,
  name: 'YourDeity',
  image: '/deities/09-yourdeity.jpg',
  sanskrit: 'संस्कृत',
  description: 'Description of the deity...',
  attributes: ['Quality1', 'Quality2', 'Quality3'],
  festival: 'Festival Name',
  mantra: 'ॐ ... नमः',
  color: 'Color1 & Color2',
  symbolism: 'Spiritual significance...'
}
```

### Change Deity Information
Edit the deity object in `deitiesService.js`

### Update Colors
Edit Tailwind classes in:
- `src/pages/GardhGrih.jsx`
- `src/components/DeityCard.jsx`

### Modify Styling
All styling uses Tailwind CSS - edit classes directly

## URL Routing

Navigate to Garbh Grih page:
```
http://localhost:5173/gardhgrih
```

Navigation is in navbar menu under "Garbh Grih"

## File Structure

```
frontend/
├── public/
│   └── deities/
│       ├── 01-durga.jpg
│       ├── 02-shiva.jpg
│       ├── 03-krishna.jpg
│       ├── 04-ganesh.jpg
│       ├── 05-lakshmi.jpg
│       ├── 06-saraswati.jpg
│       ├── 07-hanuman.jpg
│       ├── 08-kali.jpg
│       └── DEITIES_SETUP.md
│
└── src/
    ├── pages/
    │   └── GardhGrih.jsx (main page)
    ├── components/
    │   └── DeityCard.jsx (card component)
    └── services/
        └── deitiesService.js (deity data)
```

## Components

### **GardhGrih.jsx** (Main Page)
- Hero section
- Filter controls
- Deity grid
- Detailed panel
- Information cards
- Deity table

### **DeityCard.jsx** (Card Component)
- Displays single deity
- Click to select
- Hover effects
- Image display
- Attributes

### **deitiesService.js** (Data Service)
- All 8 deities data
- Descriptions & mantras
- Attributes & festivals
- Color & symbolism

## Features Breakdown

✅ **Responsive Design**
- Mobile, tablet, desktop views
- Touch-friendly interactive cards
- Readable on all screen sizes

✅ **Interactive Filtering**
- Filter by divine qualities
- Dynamically update display
- Click table rows to select deity

✅ **Rich Information**
- Sanskrit names (Devanagari)
- Full descriptions
- Spiritual significance
- Festival associations

✅ **Sacred Elements**
- Mantras in Sanskrit (ॐ)
- Sacred colors for each deity
- Traditional symbolism
- Spiritual information

✅ **Beautiful Styling**
- Temple color scheme (Gold, Saffron, Dark)
- Gradient backgrounds
- Hover animations
- Professional layout

## Performance

✅ Fast loading (no API calls)
✅ Local images
✅ No database needed
✅ Graceful fallbacks
✅ Optimized CSS

## Accessibility

✅ Semantic HTML
✅ Alt text for images
✅ Keyboard navigation
✅ High contrast colors
✅ Readable fonts

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Images not showing | Check filenames, folder location |
| Wrong deity showing | Verify numbering (01, 02, 03...) |
| Mantras not displaying | Check deitiesService.js |
| Mobile layout broken | Test with DevTools |
| Slow loading | Compress images more |

## Next Steps

1. ✅ **Prepare Images** - Get 8 deity photos
2. ✅ **Optimize Images** - Resize to 800x800px
3. ✅ **Add to Folder** - Place in `/public/deities/`
4. ✅ **Test Page** - Visit `/gardhgrih`
5. ✅ **Verify Features** - Check all elements work

---

**Garbh Grih page is ready! Add your deity images to complete the sacred inner sanctum.** 🕉️✨
