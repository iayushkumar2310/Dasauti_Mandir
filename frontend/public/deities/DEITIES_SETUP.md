# 🕉️ Garbh Grih (Inner Sanctum) - Deity Images Setup

## Overview

This folder contains images of the 8 divine deities worshipped in Dasauti Mandir's inner sanctum (Garbh Grih).

## Deity Image Files Required

Place these images in: `frontend/public/deities/`

| File | Deity | Color | Description |
|------|-------|-------|-------------|
| `01-durga.jpg` | Durga | Red & Gold | Fierce goddess of protection |
| `02-shiva.jpg` | Shiva | White & Blue | Supreme god of meditation |
| `03-krishna.jpg` | Krishna | Blue & Yellow | Divine cowherd of love |
| `04-ganesh.jpg` | Ganesh | Red & Yellow | Lord of wisdom and beginnings |
| `05-lakshmi.jpg` | Lakshmi | Gold & White | Goddess of prosperity |
| `06-saraswati.jpg` | Saraswati | White & Yellow | Goddess of knowledge |
| `07-hanuman.jpg` | Hanuman | Saffron & Red | Devoted follower of Rama |
| `08-kali.jpg` | Kali | Black & Red | Goddess of transformation |

## Image Specifications

- **Format:** JPG, PNG, or WebP
- **Dimensions:** 800x800px minimum (square for deity cards)
- **Display Size:** 400x400px to 600x600px recommended
- **File Size:** 100KB - 1MB per image
- **Background:** Can be transparent (PNG) or deity-colored gradient
- **Quality:** High quality (85-90% compression)

## Deity Images - Where to Find

### Option 1: Traditional Deity Art
- Search online for traditional depictions of each god
- Look for classical Indian religious art
- Use images with good resolution

### Option 2: Stock Sites
- [Wikimedia Commons](https://commons.wikimedia.org) - Hindu temple images
- [Unsplash](https://unsplash.com) - Search "Hindu deity"
- [Pixabay](https://pixabay.com) - Search "Hindu god"
- [Pexels](https://pexels.com) - Temple and deity images

### Option 3: Temple Photos
- Photograph the actual deities from the temple
- Professional photos of temple idols
- Use with proper lighting and composition

## Setting Up Images

### Step 1: Prepare Images
1. Find or create deity images
2. Resize to 800x800px (square format)
3. Crop/compose to show the deity well
4. Ensure good contrast and colors

### Step 2: Optimize Images
```bash
# Using ImageMagick
convert input.jpg -resize 800x800 -quality 85 output.jpg

# Or use online tools:
# TinyPNG, Squoosh, or ImageMagick
```

### Step 3: Add to Folder
Place all 8 images in: `frontend/public/deities/`

### Step 4: Test
Visit: `http://localhost:5173/gardhgrih`

## Display Features

✅ **Deity Cards** - Grid view of all 8 deities
✅ **Attribute Filtering** - Filter by Strength, Knowledge, Wealth, etc.
✅ **Detailed View** - Large panel with full information
✅ **Sacred Mantra** - Hindi mantras displayed for each deity
✅ **Festival Info** - Associated festival for each deity
✅ **Characteristics** - Divine qualities and symbolism
✅ **Responsive** - Works on mobile, tablet, desktop

## Deity Information Included

Each deity has:
- **Name & Sanskrit**: English and Devanagari script
- **Image**: Centered display with hover effects
- **Description**: Full description of the deity
- **Attributes**: Divine qualities (Strength, Wisdom, etc.)
- **Festival**: Associated celebration
- **Mantra**: Sacred chant in Sanskrit (ॐ)
- **Color**: Associated sacred color(s)
- **Symbolism**: Spiritual significance

## Current Deities

### 1. Durga (दुर्गा)
- **Attributes:** Strength, Protection, Courage, Victory
- **Festival:** Navratri
- **Mantra:** ॐ दुं दुर्गायै नमः
- **Color:** Red & Gold
- **Symbolism:** Protection against negativity

### 2. Shiva (शिव)
- **Attributes:** Destruction, Meditation, Consciousness, Transformation
- **Festival:** Maha Shivaratri
- **Mantra:** ॐ नमः शिवाय
- **Color:** White & Blue
- **Symbolism:** Supreme consciousness

### 3. Krishna (कृष्ण)
- **Attributes:** Love, Wisdom, Joy, Devotion
- **Festival:** Janmashtami
- **Mantra:** ॐ कृष्णाय नमः
- **Color:** Blue & Yellow
- **Symbolism:** Divine love and reality

### 4. Ganesh (गणेश)
- **Attributes:** Wisdom, Success, Prosperity, Obstacle Removal
- **Festival:** Ganesh Chaturthi
- **Mantra:** ॐ गं गणपतये नमः
- **Color:** Red & Yellow
- **Symbolism:** Remover of obstacles

### 5. Lakshmi (लक्ष्मी)
- **Attributes:** Wealth, Prosperity, Fortune, Grace
- **Festival:** Diwali
- **Mantra:** ॐ श्रीं महालक्ष्म्यै नमः
- **Color:** Gold & White
- **Symbolism:** Divine abundance

### 6. Saraswati (सरस्वती)
- **Attributes:** Knowledge, Wisdom, Arts, Learning
- **Festival:** Basant Panchami
- **Mantra:** ॐ ऐं सरस्वत्यै नमः
- **Color:** White & Yellow
- **Symbolism:** Intellectual enlightenment

### 7. Hanuman (हनुमान)
- **Attributes:** Devotion, Courage, Strength, Loyalty
- **Festival:** Hanuman Jayanti
- **Mantra:** ॐ हनुमते नमः
- **Color:** Saffron & Red
- **Symbolism:** Ultimate devotion

### 8. Kali (काली)
- **Attributes:** Destruction of Evil, Liberation, Time, Transformation
- **Festival:** Kali Puja
- **Mantra:** ॐ कालिकायै नमः
- **Color:** Black & Red
- **Symbolism:** Ultimate power and liberation

## Testing

1. **Start dev server:**
   ```bash
   npm run dev
   ```

2. **Navigate to:**
   ```
   http://localhost:5173/gardhgrih
   ```

3. **Test features:**
   - ✅ All 8 deities appear
   - ✅ Click cards to view details
   - ✅ Filter by attributes works
   - ✅ Information displays correctly
   - ✅ Images load properly
   - ✅ Responsive on mobile

## Troubleshooting

### Images Not Showing
1. Check filenames match exactly (case-sensitive)
2. Verify files in `frontend/public/deities/`
3. Clear browser cache (Cmd+Shift+R)
4. Check console for 404 errors

### Text Not Displaying
- All text is hardcoded - no database needed
- Check browser console for errors
- Verify service file loaded

### Styling Issues
- Clear Tailwind CSS cache
- Restart dev server
- Check browser DevTools

## Customization

### Add More Deities
1. Edit `src/services/deitiesService.js`
2. Add new deity object to array
3. Add image file to `/public/deities/`
4. Page updates automatically

### Change Information
Edit `src/services/deitiesService.js`:
```javascript
{
  id: 9,
  name: 'Your Deity',
  image: '/deities/09-your-deity.jpg',
  sanskrit: 'संस्कृत',
  description: 'Your description here...',
  attributes: ['Quality1', 'Quality2'],
  festival: 'Festival Name',
  mantra: 'ॐ ...',
  color: 'Color1 & Color2',
  symbolism: 'Significance here...'
}
```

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
│       └── DEITIES_SETUP.md (this file)
└── src/
    ├── pages/GardhGrih.jsx
    ├── components/DeityCard.jsx
    └── services/deitiesService.js
```

## Page URL

```
http://localhost:5173/gardhgrih
```

**Garbh Grih page is ready! Add your deity images to display.** 🕉️✨
