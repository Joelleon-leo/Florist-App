const fs = require('fs');
const path = require('path');

// Create icons directory if it doesn't exist
const iconsDir = path.join(__dirname, 'icons');
if (!fs.existsSync(iconsDir)) {
    fs.mkdirSync(iconsDir, { recursive: true });
}

// SVG template for flower icon
const createFlowerSVG = (size) => `
<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#ff69b4;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#ff1493;stop-opacity:1" />
    </linearGradient>
  </defs>
  <!-- Background -->
  <circle cx="${size/2}" cy="${size/2}" r="${size/2}" fill="#fff9fc"/>
  
  <!-- Petals -->
  <circle cx="${size/2}" cy="${size*0.2}" r="${size*0.15}" fill="url(#grad1)"/>
  <circle cx="${size*0.8}" cy="${size*0.35}" r="${size*0.15}" fill="url(#grad1)"/>
  <circle cx="${size*0.8}" cy="${size*0.65}" r="${size*0.15}" fill="url(#grad1)"/>
  <circle cx="${size*0.5}" cy="${size*0.85}" r="${size*0.15}" fill="url(#grad1)"/>
  <circle cx="${size*0.2}" cy="${size*0.65}" r="${size*0.15}" fill="url(#grad1)"/>
  <circle cx="${size*0.2}" cy="${size*0.35}" r="${size*0.15}" fill="url(#grad1)"/>
  
  <!-- Center -->
  <circle cx="${size/2}" cy="${size/2}" r="${size*0.1}" fill="#FFD700"/>
</svg>
`;

// Sizes to generate
const sizes = [72, 96, 128, 144, 152, 192, 384, 512];

// Generate regular icons
sizes.forEach(size => {
    const filename = path.join(iconsDir, `icon-${size}x${size}.png`);
    console.log(`Creating placeholder for icon-${size}x${size}.png`);
    // For now, create a simple SVG version
    const svgPath = path.join(iconsDir, `icon-${size}x${size}.svg`);
    fs.writeFileSync(svgPath, createFlowerSVG(size));
});

// Generate maskable icons (for Android)
sizes.forEach(size => {
    const filename = path.join(iconsDir, `icon-${size}x${size}-maskable.svg`);
    console.log(`Creating placeholder for icon-${size}x${size}-maskable.svg`);
    fs.writeFileSync(filename, createFlowerSVG(size));
});

// Create apple touch icon
const appleTouchPath = path.join(iconsDir, 'apple-touch-icon.svg');
fs.writeFileSync(appleTouchPath, createFlowerSVG(180));
console.log('Creating apple-touch-icon.svg');

console.log('\n✅ Icon files created successfully!');
console.log('\n⚠️  IMPORTANT: To use PNG icons instead of SVG:');
console.log('   1. Visit: https://www.favicon-generator.org/');
console.log('   2. Or use: https://convertio.co/ to convert SVG to PNG');
console.log('   3. Upload your flower logo and download all sizes');
console.log('   4. Place the PNG files in the icons/ folder');
