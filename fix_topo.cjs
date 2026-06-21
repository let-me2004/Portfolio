const fs = require('fs');
let css = fs.readFileSync('src/topo.css', 'utf8');
css = css.replace(/url\("data:image\/svg\+xml,url\("data:image\/svg\+xml,/g, 'url("data:image/svg+xml,');
fs.writeFileSync('src/topo.css', css);
console.log("Fixed topo.css");
