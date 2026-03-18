# Contributing Assets to the DENR Project

## Quick Start Guide

Before adding any assets to this project, please follow these steps:

### 1. Optimize Your Assets First

**Never commit unoptimized assets!** Optimize before adding to git.

#### Images
- **PNG**: Use [TinyPNG](https://tinypng.com/) or `optipng -o7 file.png`
- **JPG**: Use [JPEGmini](https://www.jpegmini.com/) or `jpegoptim --max=85 file.jpg`
- **WebP**: Convert using `cwebp -q 80 file.jpg -o file.webp`

#### Icons
- **SVG**: Use [SVGOMG](https://jakearchibald.github.io/svgomg/) or `svgo file.svg`

#### Fonts
- **Convert to WOFF2**: Use [FontSquirrel](https://www.fontsquirrel.com/tools/webfont-generator)

### 2. Place in Correct Folder

```
/public/assets/
├── images/          # Put images here
├── icons/           # Put icons here
└── fonts/           # Put fonts here
```

### 3. Follow Naming Convention

Use **kebab-case** (lowercase with hyphens):
- ✅ `denr-logo.png`
- ✅ `user-avatar-placeholder.jpg`
- ✅ `home-icon.svg`
- ❌ `DENR_Logo.PNG`
- ❌ `UserAvatar.jpg`
- ❌ `homeIcon.svg`

### 4. Size Guidelines

| File Type | Maximum Size | Recommended |
|-----------|-------------|-------------|
| PNG       | 200KB       | < 100KB     |
| JPG       | 300KB       | < 200KB     |
| WebP      | 150KB       | < 100KB     |
| SVG       | 20KB        | < 10KB      |
| WOFF2     | 100KB       | < 50KB      |

### 5. Check Before Committing

Run these commands to verify:

```bash
# Check asset sizes
npm run assets:info

# Find large files (> 500KB)
npm run assets:check
```

### 6. Commit with Good Message

```bash
# Good examples
git add public/assets/images/denr-logo.webp
git commit -m "Add optimized DENR logo (WebP, 45KB)"

git add public/assets/icons/
git commit -m "Add navigation icons (SVG, optimized)"

# Bad examples
git commit -m "Add files"
git commit -m "Update"
```

## Asset Usage in Code

### Images
```jsx
// In React components
<img src="/assets/images/denr-logo.png" alt="DENR Logo" />

// With WebP fallback
<picture>
  <source srcSet="/assets/images/logo.webp" type="image/webp" />
  <img src="/assets/images/logo.png" alt="DENR Logo" />
</picture>
```

### Icons
```jsx
// SVG icon
<img src="/assets/icons/home-icon.svg" alt="Home" />
```

### Fonts
```css
/* In CSS file */
@font-face {
  font-family: 'Poppins';
  src: url('/assets/fonts/poppins-regular.woff2') format('woff2');
  font-weight: 400;
  font-display: swap;
}
```

## Common Mistakes to Avoid

1. ❌ Committing unoptimized images (> 500KB)
2. ❌ Using absolute paths (`C:/Users/...`)
3. ❌ Forgetting alt text for images
4. ❌ Using spaces in file names
5. ❌ Uploading PSD/AI source files
6. ❌ Not testing on different devices

## Need Help?

- Read the full guide: `/ASSET_OPTIMIZATION.md`
- Ask your team lead
- Check existing assets for examples

## Tools & Resources

### Online Tools
- [TinyPNG](https://tinypng.com/) - PNG/JPG compression
- [Squoosh](https://squoosh.app/) - Image optimization
- [SVGOMG](https://jakearchibald.github.io/svgomg/) - SVG optimization
- [CloudConvert](https://cloudconvert.com/) - Format conversion

### Command Line Tools
```bash
# Install common tools
npm install -g imagemin-cli svgo

# Or use system package manager
brew install optipng jpegoptim webp  # macOS
apt-get install optipng jpegoptim webp  # Ubuntu/Debian
```

## Pre-Commit Checklist

Before committing assets:
- [ ] Asset is optimized
- [ ] File size is within limits
- [ ] File name uses kebab-case
- [ ] Placed in correct folder
- [ ] Tested in the application
- [ ] Alt text provided (for images)
- [ ] Good commit message written
- [ ] Ran `npm run assets:check`

Thank you for contributing to the DENR project! 🌿
