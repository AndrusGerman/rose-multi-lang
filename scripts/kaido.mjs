import { mkdir, readFile, writeFile } from 'node:fs/promises'

const html = await readFile('dist/Rosa-Eterna.html', 'utf8')
if (!html.includes('<main data-gift="">') || !html.includes('<i id="recipient" dir="auto"></i>')) {
  throw new Error('Solo se puede publicar la rosa sin dedicatoria.')
}
if (Buffer.byteLength(html) > 1024 * 1024) {
  throw new Error('La rosa supera el tamaño máximo de un ConfigMap.')
}
await mkdir('k8s/kaido/site', { recursive: true })
await writeFile('k8s/kaido/site/Rosa-Eterna.html', html)
