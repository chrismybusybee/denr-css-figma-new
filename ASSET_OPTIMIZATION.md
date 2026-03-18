# Asset Optimization Guide for DENR Web Application

## Overview
This guide provides instructions for optimizing and managing assets in the DENR web application to ensure optimal performance and git version control.

## Asset Folder Structure

```
/public/assets/
├── images/          # Optimized raster images
├── icons/           # SVG and icon files  
├── fonts/           # Web fonts
└── README.md        # Asset documentation
```

## Why Optimize Assets?

1. **Faster Load Times**: Smaller files = faster downloads
2. **Better SEO**: Google ranks faster sites higher
3. **Reduced Bandwidth**: Lower hosting costs
4. **Better User Experience**: Especially on mobile/slow connections
5. **Git Efficiency**: Smaller repo size, faster clones

## Image Optimization

### PNG Images
**Tools:**
- [TinyPNG](https://tinypng.com/) - Online compression (up to 70% reduction)
- [ImageOptim](https://imageoptim.com/) - Mac desktop app
- [PNGGauntlet](https://pnggauntlet.com/) - Windows desktop app

**Command Line:**
```bash
# Using optipng
optipng -o7 input.png

# Using pngquant
pngquant --quality=65-80 input.png
```

**Best Practices:**
- Use PNG for graphics with transparency
- Compress before adding to git
- Target: < 100KB per image

### JPG Images
**Tools:**
- [JPEGmini](https://www.jpegmini.com/) - Professional tool
- [Squoosh](https://squoosh.app/) - Google's web app

**Command Line:**
```bash
# Using ImageMagick
convert input.jpg -quality 85 output.jpg

# Using jpegoptim
jpegoptim --max=85 input.jpg
```

**Best Practices:**
- Use JPG for photographs
- Quality: 80-85 is optimal balance
- Target: < 200KB per photo

### WebP Format (Recommended)
**Why WebP?**
- 25-35% smaller than PNG/JPG
- Supports transparency
- Modern browser support

**Conversion:**
```bash
# Using cwebp
cwebp -q 80 input.jpg -o output.webp
cwebp -q 90 input.png -o output.webp
```

**Usage in React:**
```jsx
<picture>
  <source srcSet="/assets/images/logo.webp" type="image/webp" />
  <source srcSet="/assets/images/logo.png" type="image/png" />
  <img src="/assets/images/logo.png" alt="Logo" />
</picture>
```

### SVG Optimization

**Tools:**
- [SVGO](https://github.com/svg/svgo) - Node.js tool
- [SVGOMG](https://jakearchibald.github.io/svgomg/) - Web interface

**Command Line:**
```bash
# Install SVGO
npm install -g svgo

# Optimize SVG
svgo input.svg -o output.svg

# Optimize directory
svgo -f ./icons -o ./optimized-icons
```

**Manual Optimization:**
1. Remove comments
2. Remove metadata
3. Remove invisible layers
4. Simplify paths
5. Round decimal values

**Best Practices:**
- Remove unnecessary groups
- Use viewBox instead of width/height
- Minify inline SVG
- Target: < 10KB per icon

## Font Optimization

### Font Formats Priority
1. **WOFF2** - Best compression (use first)
2. **WOFF** - Good fallback
3. **TTF/OTF** - Avoid (use only as last resort)

### Convert Fonts to WOFF2
**Online Tools:**
- [CloudConvert](https://cloudconvert.com/ttf-to-woff2)
- [Font Squirrel Webfont Generator](https://www.fontsquirrel.com/tools/webfont-generator)

**Command Line:**
```bash
# Using fonttools
pip install fonttools brotli
pyftsubset font.ttf --output-file=font.woff2 --flavor=woff2
```

### Font Subsetting
Reduce font size by including only needed characters:

```bash
pyftsubset font.ttf \
  --unicodes="U+0020-007E,U+00A0-00FF" \
  --output-file=font-subset.woff2 \
  --flavor=woff2
```

### Font CSS Implementation
```css
@font-face {
  font-family: 'Poppins';
  src: url('/assets/fonts/poppins-regular.woff2') format('woff2'),
       url('/assets/fonts/poppins-regular.woff') format('woff');
  font-weight: 400;
  font-style: normal;
  font-display: swap; /* Important for performance */
}
```

## Git Best Practices for Assets

### Before Committing Assets

1. **Optimize First**: Never commit unoptimized assets
2. **Check File Size**: Images > 500KB should be reviewed
3. **Verify Necessity**: Is this asset actually needed?
4. **Use Git LFS** (Optional): For very large files

### Git LFS Setup (Optional)
For large binary files (> 1MB):

```bash
# Install Git LFS
git lfs install

# Track large images
git lfs track "*.psd"
git lfs track "public/assets/images/*.png"

# Add .gitattributes
git add .gitattributes

# Commit as usual
git add public/assets/images/large-image.png
git commit -m "Add optimized large image"
```

### Commit Messages for Assets
```bash
# Good commit messages
git commit -m "Add optimized DENR logo (WebP, 45KB)"
git commit -m "Optimize header images (PNG -> WebP, -60% size)"
git commit -m "Add Poppins font subset (WOFF2, Latin characters only)"

# Bad commit messages
git commit -m "Add images"
git commit -m "Update assets"
```

## Automated Optimization Workflow

### Using npm Scripts
Add to `package.json`:

```json
{
  "scripts": {
    "optimize:images": "imagemin 'src/assets/images/*.{jpg,png}' --out-dir='public/assets/images'",
    "optimize:svg": "svgo -f src/assets/icons -o public/assets/icons",
    "optimize:all": "npm run optimize:images && npm run optimize:svg"
  }
}
```

### Pre-commit Hook
Create `.husky/pre-commit`:

```bash
#!/bin/sh
# Check for large files
for file in $(git diff --cached --name-only --diff-filter=ACM | grep -E '\.(jpg|jpeg|png|gif)$'); do
  size=$(wc -c < "$file")
  if [ $size -gt 500000 ]; then
    echo "Error: $file is larger than 500KB. Please optimize before committing."
    exit 1
  fi
done
```

## Performance Checklist

Before deploying:
- [ ] All images are optimized (< 200KB each)
- [ ] WebP versions exist for key images
- [ ] SVGs are minified (< 10KB each)
- [ ] Fonts are in WOFF2 format
- [ ] Font subsets are used where possible
- [ ] Unused assets are removed
- [ ] Asset paths are correct in code
- [ ] Alt text provided for all images

## Monitoring & Maintenance

### Regular Audits
```bash
# Check asset sizes
du -sh public/assets/*

# Find large files
find public/assets -type f -size +200k

# Count total assets
find public/assets -type f | wc -l
```

### Performance Tools
- [Lighthouse](https://developers.google.com/web/tools/lighthouse) - Google's audit tool
- [WebPageTest](https://www.webpagetest.org/) - Detailed performance analysis
- [PageSpeed Insights](https://pagespeed.web.dev/) - Google's performance tool

## Quick Reference Commands

```bash
# Optimize single PNG
optipng -o7 image.png

# Optimize single JPG
jpegoptim --max=85 image.jpg

# Convert to WebP
cwebp -q 80 image.jpg -o image.webp

# Optimize SVG
svgo icon.svg -o icon-optimized.svg

# Convert font to WOFF2
pyftsubset font.ttf --output-file=font.woff2 --flavor=woff2

# Check git repo size
git count-objects -vH
```

## Additional Resources

- [Web.dev Image Optimization](https://web.dev/fast/#optimize-your-images)
- [MDN Web Fonts Guide](https://developer.mozilla.org/en-US/docs/Learn/CSS/Styling_text/Web_fonts)
- [Can I Use WebP](https://caniuse.com/webp)
- [Font Subsetting Guide](https://markoskon.com/creating-font-subsets/)

## Support

For questions about asset optimization, consult:
1. This documentation
2. The project's main README.md
3. Your team lead or senior developer
