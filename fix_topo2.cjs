const fs = require('fs');
let css = fs.readFileSync('src/topo.css', 'utf8');
css = css.replace(/\"\);\"\);/g, '");');
fs.writeFileSync('src/topo.css', css);
console.log("Fixed topo.css trailing characters");
