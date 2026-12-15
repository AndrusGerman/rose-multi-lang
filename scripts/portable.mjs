import { readFileSync, writeFileSync } from 'node:fs'

const read = path => readFileSync('dist' + path,'utf8')
const inline = (path, type) => 'data:' + type + ';base64,' + readFileSync('dist' + path).toString('base64')
const notices = ['three','@fontsource/manrope','@fontsource/cormorant-garamond']
  .map(pkg=>pkg+'\n'+readFileSync('node_modules/'+pkg+'/LICENSE','utf8')).join('\n\n')
writeFileSync('dist/NOTICE.txt',notices)
const document = read('/index.html')
  .replace('</head>',()=>'<script type="text/plain" id="licenses">'+notices+'</script>\n</head>')
  .replace(/<script [^>]*src="([^"]+)"[^>]*><\/script>/, (_,path) =>
    '<script data-standalone type="module">' + read(path).replace(/<\/script/gi, '<\\/script') + '</script>')
  .replace(/<link rel="stylesheet" [^>]*href="([^"]+)"[^>]*>/, (_,path) => {
    const style = read(path).replace(/url\((\/assets\/[^)]+\.(woff2?))\)/g, (_,url,ext) => 'url('+inline(url,'font/'+ext)+')')
    return '<style>' + style + '</style>'
  })
  .replaceAll('/rose.svg', inline('/rose.svg','image/svg+xml'))
if (document.includes('/assets/')) throw new Error('La versión portátil aún contiene referencias a recursos externos')
writeFileSync('dist/Rosa-Eterna.html',document)
