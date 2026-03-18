# Assets Directory

This directory contains optimized static assets for the DENR web application.

## Directory Structure

```
/public/assets/
├── images/          # Optimized images (PNG, JPG, WebP)
├── icons/           # SVG icons and icon files
├── fonts/           # Web fonts (WOFF, WOFF2)
└── README.md        # This file
```

## Asset Optimization Guidelines

### Images
- Use WebP format for better compression
- Compress PNG/JPG files before adding
- Recommended tools: TinyPNG, ImageOptim, or Squoosh
- Maintain aspect ratios
- Use appropriate sizes (don't use oversized images)

### Icons
- Prefer SVG format for scalability
- Optimize SVG files using SVGO
- Remove unnecessary metadata
- Use inline SVG for critical icons

### Fonts
- Use WOFF2 format (best compression)
- Include WOFF as fallback
- Subset fonts to include only needed characters
- Use font-display: swap for better performance

## Git Configuration

All files in this directory are tracked by git to ensure assets are available across all environments. The `.gitkeep` files maintain empty directories in version control.

## Usage

### In React Components
```jsx
// For images
<img src="/assets/images/logo.png" alt="Logo" />

// For icons
<img src="/assets/icons/icon.svg" alt="Icon" />
```

### In CSS
```css
/* For fonts */
@font-face {
  font-family: 'CustomFont';
  src: url('/assets/fonts/font.woff2') format('woff2'),
       url('/assets/fonts/font.woff') format('woff');
  font-display: swap;
}

/* For background images */
.element {
  background-image: url('/assets/images/bg.jpg');
}
```

## Best Practices

1. **Naming Convention**: Use kebab-case for file names (e.g., `logo-denr.png`)
2. **Version Control**: Always include optimized assets in commits
3. **Documentation**: Update this README when adding new asset categories
4. **Performance**: Regularly audit and optimize assets to reduce bundle size
5. **Accessibility**: Always provide meaningful alt text for images
