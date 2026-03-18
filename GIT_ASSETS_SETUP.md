# Git Assets Setup - DENR Web Application

## ✅ Configuration Complete

Your project is now configured to properly handle assets in git with optimization guidelines.

## 📁 What Was Created

### 1. Asset Folder Structure
```
/public/assets/
├── images/              # Optimized images folder
│   └── .gitkeep        # Ensures folder is tracked by git
├── icons/              # Optimized icons folder
│   └── .gitkeep
├── fonts/              # Optimized fonts folder
│   └── .gitkeep
├── README.md           # Asset documentation
└── CONTRIBUTING.md     # Quick guide for developers
```

### 2. Git Configuration Files

**`.gitignore`** - Specifies what NOT to track
- Excludes: node_modules, build files, logs, temp files
- Includes: All assets in `/public/assets/`

**`.gitattributes`** - Defines file handling rules
- Text files: Auto line-ending normalization
- Binary files: Proper handling of images, fonts
- Assets marked as vendored for GitHub stats

### 3. Documentation

**`/ASSET_OPTIMIZATION.md`** - Comprehensive optimization guide
- Image optimization (PNG, JPG, WebP, SVG)
- Font optimization (WOFF2, subsetting)
- Command-line tools and workflows
- Git best practices
- Performance monitoring

**`/public/assets/README.md`** - Asset directory guide
- Directory structure
- Optimization guidelines
- Usage examples in React
- Best practices

**`/public/assets/CONTRIBUTING.md`** - Quick developer guide
- Step-by-step asset contribution
- Size limits and guidelines
- Common mistakes to avoid
- Pre-commit checklist

### 4. NPM Scripts

Added to `package.json`:
```json
{
  "scripts": {
    "assets:info": "Check asset folder sizes",
    "assets:check": "Find large files (> 500KB)"
  }
}
```

## 🚀 Usage

### Adding New Assets

1. **Optimize first** (see `/ASSET_OPTIMIZATION.md`)
2. **Place in correct folder** (`/public/assets/images/`, `/icons/`, or `/fonts/`)
3. **Check size**: Run `npm run assets:check`
4. **Commit with good message**:
   ```bash
   git add public/assets/images/logo.webp
   git commit -m "Add optimized DENR logo (WebP, 45KB)"
   git push
   ```

### Using Assets in Code

#### React Components
```jsx
// Image
<img src="/assets/images/logo.png" alt="DENR Logo" />

// Icon
<img src="/assets/icons/home.svg" alt="Home" />
```

#### CSS
```css
/* Background image */
.header {
  background-image: url('/assets/images/bg.jpg');
}

/* Font */
@font-face {
  font-family: 'Poppins';
  src: url('/assets/fonts/poppins.woff2') format('woff2');
}
```

## 📊 Asset Size Guidelines

| File Type | Max Size | Target |
|-----------|----------|--------|
| PNG       | 200KB    | 100KB  |
| JPG       | 300KB    | 200KB  |
| WebP      | 150KB    | 100KB  |
| SVG       | 20KB     | 10KB   |
| WOFF2     | 100KB    | 50KB   |

## ⚡ Quick Commands

```bash
# Check asset folder sizes
npm run assets:info

# Find large files (> 500KB)
npm run assets:check

# View total repo size
git count-objects -vH

# See what will be committed
git status

# View file history
git log --follow public/assets/images/logo.png
```

## 🎯 Optimization Tools

### Online (No Installation)
- [TinyPNG](https://tinypng.com/) - PNG/JPG compression
- [Squoosh](https://squoosh.app/) - Image optimizer
- [SVGOMG](https://jakearchibald.github.io/svgomg/) - SVG optimizer
- [CloudConvert](https://cloudconvert.com/) - Format converter

### Command Line
```bash
# Optimize PNG
optipng -o7 image.png

# Optimize JPG
jpegoptim --max=85 image.jpg

# Convert to WebP
cwebp -q 80 image.jpg -o image.webp

# Optimize SVG
svgo icon.svg
```

## 🔍 Verification

### Check What's Tracked by Git
```bash
# List all tracked files in assets folder
git ls-files public/assets/

# Check if a specific file is tracked
git ls-files public/assets/images/logo.png
```

### View File Details
```bash
# File size
ls -lh public/assets/images/logo.png

# File type
file public/assets/images/logo.png

# Git status
git status public/assets/
```

## 📝 Commit Message Templates

Use these templates for consistency:

```bash
# Adding new assets
git commit -m "Add [asset description] ([format], [size])"
# Example: "Add DENR logo (WebP, 45KB)"

# Optimizing existing assets
git commit -m "Optimize [assets] ([improvement])"
# Example: "Optimize header images (PNG -> WebP, -60% size)"

# Removing unused assets
git commit -m "Remove unused [assets]"
# Example: "Remove unused dashboard icons"

# Updating assets
git commit -m "Update [asset description]"
# Example: "Update user avatar placeholder"
```

## ⚠️ Important Notes

1. **Always optimize before committing** - Large files slow down git operations
2. **Use WebP when possible** - Better compression than PNG/JPG
3. **Test assets after adding** - Ensure they display correctly
4. **Keep originals elsewhere** - Don't commit PSD/AI source files
5. **Use meaningful names** - `user-avatar.png` not `image123.png`

## 🆘 Troubleshooting

### Asset Not Showing
```bash
# Check file path
ls -la public/assets/images/

# Verify it's in git
git ls-files public/assets/images/your-file.png

# Check browser console for 404 errors
```

### File Too Large
```bash
# Find large files
find public/assets -type f -size +500k

# Optimize the file (see ASSET_OPTIMIZATION.md)
# Then replace it:
git add public/assets/images/optimized-file.png
git commit -m "Replace with optimized version (-70% size)"
```

### Git Showing Binary Diff
This is normal for images. Git shows:
```
Binary files a/image.png and b/image.png differ
```

To see actual changes, use:
```bash
git diff --stat
```

## 📚 Additional Resources

- Full optimization guide: `/ASSET_OPTIMIZATION.md`
- Asset directory guide: `/public/assets/README.md`
- Contributing guide: `/public/assets/CONTRIBUTING.md`
- Project README: `/README.md` (if exists)

## ✨ Benefits

This setup provides:
- ✅ Organized asset structure
- ✅ Clear optimization guidelines
- ✅ Proper git tracking of assets
- ✅ Size monitoring tools
- ✅ Developer-friendly documentation
- ✅ Performance best practices

## 🎉 You're All Set!

Your project is now configured for optimal asset management. All assets in `/public/assets/` will be:
- Properly tracked by git
- Handled correctly (binary/text)
- Ready for optimization
- Documented for team collaboration

**Next Steps:**
1. Read `/ASSET_OPTIMIZATION.md` for detailed optimization guides
2. Add your first optimized asset
3. Run `npm run assets:check` to verify
4. Share this guide with your team

Happy coding! 🚀
