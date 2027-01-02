// Cached game data is loaded independently by the server.
const fs = require('node:fs');
const path = require('node:path');
const output = 'dist/index.html';
function newer(file,mtime) {
  const stat=fs.statSync(file);
  return stat.isDirectory()
    ? fs.readdirSync(file).some(child=>newer(path.join(file,child),mtime))
    : stat.mtimeMs>mtime;
}
if (!fs.existsSync(output) || !fs.existsSync('dist/assets') ||
    ['src','index.html','vite.config.ts','package-lock.json','server']
      .some(file=>newer(file,fs.statSync(output).mtimeMs))) process.exitCode=1;
