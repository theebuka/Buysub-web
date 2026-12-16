'use client'

// ============================================================
// BUYSUB — Home hero background: fluted glass over a violet gradient
// ============================================================
// One WebGL quad behind the whole hero. Soft violet shapes drift slowly behind
// vertical glass flutes, which bend them like reeded glass. The hero's rules,
// headline and phone are drawn on top; nothing here touches the stage's clip.
//
// Paper and accent come from the theme tokens, so it follows light and dark.
// It draws one still frame under reduced motion, pauses when the hero is off
// screen or the tab is hidden, and renders nothing without WebGL.

import { useEffect, useRef } from 'react'
import s from './home.module.css'

const VERT = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'

const FRAG = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 R;uniform float T,S,D;uniform vec3 P,A;
float blob(vec2 p,vec2 c,float r){vec2 d=p-c;return exp(-dot(d,d)/r);}
void main(){
  vec2 f=gl_FragCoord.xy;
  float fw=28.*S;float u=fract(f.x/fw);float o=u-.5;
  vec2 p=vec2(f.x+o*fw*2.4,f.y)/R.y;
  float ar=R.x/R.y;float t=T*.12;
  float g=blob(p,vec2(ar*(.62+.10*sin(t)),.70+.08*cos(t*.8)),.10);
  g+=.8*blob(p,vec2(ar*(.30+.12*cos(t*.7+1.)),.86+.06*sin(t*1.1)),.07);
  g+=.7*blob(p,vec2(ar*(.86+.06*sin(t*.6+2.)),.36+.10*sin(t*.5)),.08);
  g+=.5*blob(p,vec2(ar*(.16+.08*sin(t*.9+3.)),.48+.08*cos(t*.7)),.05);
  /* Calmer towards the bottom left, where the headline sits on desktop. */
  g=min(g,1.2)*mix(.55,1.,smoothstep(0.,.6,length(vec2(p.x/ar*1.2,p.y*1.6))));
  vec3 col=mix(P,mix(P,A,.35),smoothstep(0.,.5,g));
  col=mix(col,A,smoothstep(.45,1.1,g)*(.55-.1*D));
  /* The flutes: a hairline where two meet, a sheen down each one, and a
     slight fall-off across it so it reads as curved glass. */
  float edge=1.-smoothstep(0.,.06,min(u,1.-u));
  col*=1.-edge*(.06+.04*D)-.035*o;
  col+=pow(1.-abs(o*2.),3.)*(.035-.015*D);
  gl_FragColor=vec4(col,1.);
}`

function rgb(v: string, fallback: [number, number, number]): [number, number, number] {
  const m = v.trim().match(/^#?([0-9a-f]{6})$/i)
  if (!m) return fallback
  const n = parseInt(m[1], 16)
  return [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]
}

export default function HeroGlass() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const cv = ref.current
    const host = cv?.parentElement
    if (!cv || !host) return
    const gl = cv.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' })
    if (!gl) return

    const sh = (type: number, src: string) => {
      const x = gl.createShader(type)!
      gl.shaderSource(x, src); gl.compileShader(x)
      return gl.getShaderParameter(x, gl.COMPILE_STATUS) ? x : null
    }
    const vs = sh(gl.VERTEX_SHADER, VERT), fs = sh(gl.FRAGMENT_SHADER, FRAG)
    if (!vs || !fs) return
    const prog = gl.createProgram()!
    gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog)
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return
    gl.useProgram(prog)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const loc = gl.getAttribLocation(prog, 'a')
    gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)
    const U = (n: string) => gl.getUniformLocation(prog, n)
    const uR = U('R'), uT = U('T'), uS = U('S'), uD = U('D'), uP = U('P'), uA = U('A')

    const reduce = matchMedia('(prefers-reduced-motion: reduce)')
    const t0 = performance.now()
    let raf = 0, onScreen = true, scale = 1

    const theme = () => {
      const css = getComputedStyle(host)
      const dark = document.documentElement.getAttribute('data-theme') !== 'light'
      gl.uniform1f(uD, dark ? 1 : 0)
      gl.uniform3fv(uP, rgb(css.getPropertyValue('--bs-bg-base'), dark ? [0.035, 0.035, 0.047] : [1, 1, 1]))
      gl.uniform3fv(uA, rgb(css.getPropertyValue('--bs-accent'), [0.486, 0.361, 1]))
    }
    const size = () => {
      scale = Math.min(window.devicePixelRatio || 1, 1.25)
      cv.width = Math.max(1, Math.round(host.clientWidth * scale))
      cv.height = Math.max(1, Math.round(host.clientHeight * scale))
      gl.viewport(0, 0, cv.width, cv.height)
      gl.uniform2f(uR, cv.width, cv.height); gl.uniform1f(uS, scale)
    }
    const frame = () => {
      raf = 0
      // Starts 20s in so the shapes are already spread out on the first frame.
      gl.uniform1f(uT, reduce.matches ? 20 : 20 + (performance.now() - t0) / 1000)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
      cv.dataset.ready = ''
      if (!reduce.matches && onScreen && !document.hidden) raf = requestAnimationFrame(frame)
    }
    // Draws now (resize clears the canvas, and background tabs may never run
    // a frame callback), then keeps animating from there.
    const kick = () => { cancelAnimationFrame(raf); frame() }

    theme(); size(); kick()
    const sizeRO = new ResizeObserver(() => { size(); kick() })
    sizeRO.observe(host)
    const viewIO = new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; if (onScreen) kick() })
    viewIO.observe(host)
    const themeMO = new MutationObserver(() => { theme(); kick() })
    themeMO.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    document.addEventListener('visibilitychange', kick)
    reduce.addEventListener('change', kick)

    return () => {
      cancelAnimationFrame(raf)
      sizeRO.disconnect(); viewIO.disconnect(); themeMO.disconnect()
      document.removeEventListener('visibilitychange', kick)
      reduce.removeEventListener('change', kick)
      // Not loseContext(): a remount (React dev runs effects twice) gets the
      // same context back from getContext, and a lost one draws nothing.
      gl.deleteProgram(prog); gl.deleteShader(vs); gl.deleteShader(fs)
    }
  }, [])

  return <canvas ref={ref} className={s.glass} aria-hidden="true" />
}
