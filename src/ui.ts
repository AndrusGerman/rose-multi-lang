const paths: Record<string,string> = {
  download:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
  pen:'M15 5 19 9M4 20l4.5-1L20 7.5a2.83 2.83 0 0 0-4-4L4.5 15Z',
  expand:'M8 4H4v4m12-4h4v4M4 16v4h4m12-4v4h-4',
  shrink:'M4 8h4V4m8 0v4h4M4 16h4v4m8 0v-4h4',
  eye:'M2 12s3-7 10-7 10 7 10 7-3 7-10 7S2 12 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  heart:'M12 20C9 17 2 13 2 8a5.2 5.2 0 0 1 10-1.7A5.2 5.2 0 0 1 22 8c0 5-7 9-10 12Z',
  chevron:'M9 6l6 6-6 6',
  plus:'M5 12h14M12 5v14',minus:'M5 12h14',
  focus:'M9 3H5l-2 2v4m12-6h4l2 2v4M3 15v4l2 2h4m12-6v4l-2 2h-4M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
  replay:'M3 4v6h6M3.5 10a8.5 8.5 0 1 1 .8 6',
  pause:'M7 5h3v14H7ZM14 5h3v14h-3Z',play:'M7 4 20 12 7 20Z',
  orbit:'M9 19C-2 17-1 7 12 7s14 10 3 12m2-3-3 3 4 2M12 3v11',
  close:'m6 6 12 12M18 6 6 18',
  mouse:'M5 9a7 7 0 0 1 14 0v6a7 7 0 0 1-14 0ZM12 7v4'
}
export function icon(element: HTMLElement, key: string) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg','svg')
  svg.setAttribute('viewBox','0 0 24 24')
  svg.setAttribute('aria-hidden','true')
  svg.innerHTML = '<path d="' + paths[key] + '"/>'
  element.querySelector('svg')?.remove()
  element.prepend(svg)
  element.dataset.icon = key
  if (element.ariaLabel) element.title = element.ariaLabel
}

export function stars(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d')!
  const w = canvas.width = innerWidth * 2, h = canvas.height = innerHeight * 2
  for (let i=0; i<w*h/3900; i++) {
    const x = Math.random()*w, y = Math.random()*h, k = Math.random()**10
    const r = (.5 + 2.5*k)
    const color = Math.random()>.42 ? '#ff8caa' : '#ffe2db'
    ctx.globalAlpha = .17 + Math.random() * .46
    if (k>.42) {
      const outer = r * (k>.9 ? 10 : 6)
      const light = ctx.createRadialGradient(x,y,0,x,y,outer)
      light.addColorStop(0,color+'ad')
      light.addColorStop(.24,'#fe577b38')
      light.addColorStop(1,'#fe577b00')
      ctx.fillStyle = light
      ctx.fillRect(x-outer,y-outer,outer*2,outer*2)
    }
    ctx.fillStyle = color
    ctx.beginPath()
    ctx.arc(x,y,r,0,2*Math.PI)
    ctx.fill()
    if (k>.97) {
      ctx.beginPath()
      ctx.moveTo(x-r*4,y)
      ctx.lineTo(x+r*4,y)
      ctx.moveTo(x,y-5*r)
      ctx.lineTo(x,y+5*r)
      ctx.strokeStyle = color
      ctx.stroke()
    }
  }
}
