const fs = require('fs');
const p = require('tailwindcss-hero-patterns/src/patterns.js');
const base = p.topography;
// It has {{color}} and {{opacity}}.
// For light mode: color #000000, opacity 0.04
// For dark mode: color #ffffff, opacity 0.04

// Note: base string starts with "%3Csvg"
const lightStr = base.replace(/\{\{color\}\}/g, '%23000000').replace(/\{\{opacity\}\}/g, '0.04');
const darkStr = base.replace(/\{\{color\}\}/g, '%23ffffff').replace(/\{\{opacity\}\}/g, '0.04');

const css = `
.bg-topography-light {
  background-image: url("data:image/svg+xml,${lightStr}");
  background-size: 800px 800px;
}

.bg-topography-dark {
  background-image: url("data:image/svg+xml,${darkStr}");
  background-size: 800px 800px;
}
`;

fs.writeFileSync('src/topo.css', css.trim() + '\n');
console.log("Successfully generated src/topo.css cleanly.");
