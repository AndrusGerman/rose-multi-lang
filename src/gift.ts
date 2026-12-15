import {cleanName,type Mode} from './languages.ts'

const standalone = !!document.querySelector('script[data-standalone]')
const template = standalone ? '<!doctype html>\n'+document.documentElement.outerHTML : ''


export function loadGift(encoded?:string): { recipient:string, mode:Mode } {
  try {
    if(encoded) {
      const {recipient,mode}=JSON.parse(decodeURIComponent(encoded))
      if(typeof recipient==='string' && ['both','adore','love'].includes(mode))
        return {recipient:cleanName(recipient),mode}
    }
  } catch { /* A malformed dedication falls back to the unnamed rose. */ }
  return {recipient:'',mode:'both'}
}

export async function downloadRose(recipient:string,mode:Mode){
  let source=template
  if(!source){
    const response=await fetch('./Rosa-Eterna.html')
    if(!response.ok) throw Error('Missing standalone build')
    source=await response.text()
  }
  const doc=new DOMParser().parseFromString(source,'text/html')
  const main=doc.querySelector('main')
  if(!main || !doc.querySelector('script[data-standalone]')) throw Error('Invalid template')
  main.dataset.gift=encodeURIComponent(JSON.stringify({recipient,mode}))
  doc.querySelector('#recipient')!.textContent=recipient
  doc.querySelector('#love')!.textContent=(mode==='adore'?'Te adoro':'Te amo') + (recipient ? ',' : '')
  const html='<!doctype html>\n'+doc.documentElement.outerHTML
  const url=URL.createObjectURL(new Blob([html],{type:'text/html;charset=utf-8'}))
  const link=document.createElement('a')
  link.href=url
  link.download='Rosa-Eterna.html'
  link.click()
  setTimeout(()=>URL.revokeObjectURL(url),30000)
}
