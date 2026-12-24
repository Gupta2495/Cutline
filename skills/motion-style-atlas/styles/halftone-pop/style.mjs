// Pop art / comic halftone: Ben-Day dots, flat primaries, heavy black keyline.
export default { id: 'halftone-pop', name: 'Halftone pop art', family: 'Print', subject: 'auto', step: 12,
  look: 'Ben-Day dots, flat primaries and a heavy black keyline, printed on slightly yellow comic stock.',
  motion: 'Punch in with a hard scale overshoot, hold, then snap the background to the next colour on the beat. Dots grow and shrink; outlines never move alone.',
  use: 'Punchlines, reactions, product drops, comic panels', refs: { cpp: [456, 496, 449, 594], lemo: ['pop-art'], cut: [34], vsr: ['Halftone comic panel'] },
  pal: { sky: '#ffe14d', main: '#e8272e', main2: '#b81d2a', accent: '#1f7fd6', accent2: '#ffd23a', dark: '#101014', light: '#ffffff', skin: '#ffc49a', sun: '#ff7a2f', far: '#f7a8c0', mid: '#8fd0f0', near: '#2a8a5a', water: '#38a0e0', water2: '#bfe6fa' },
  text: { title: 'BEEP!' },
  draw(c, t, E) { const beat = Math.floor(t / 1), cols = ['#ffe14d', '#ff9ec2', '#7fd6f2', '#ffe14d']; E.bg(c, cols[beat % 4]);
    c.save(); c.rotate(beat * .4 + t * .06); for (let i = 0; i < 18; i++) { const a = i / 18 * E.TAU; E.fill(c, [[0, 0], [Math.cos(a) * 130, Math.sin(a) * 130], [Math.cos(a + .17) * 130, Math.sin(a + .17) * 130]], E.mixc(cols[beat % 4], '#ffffff', .45)); } c.restore();
    const s = E.lerp(.4, 1, E.spring(t, 2.4, .35)) * 1.12, sh = E.place(E.subjects[E.subject](t), -6, 33, s); c.save(); for (const o of sh) if (!o.l) E.stroke(c, o.p, '#101014', 2.6); E.paint(c, sh, E.pal); for (const o of sh) if (!o.l) E.stroke(c, o.p, '#101014', .75); c.restore();
    const k = E.spring(t - .5, 3, .3); if (k > 0) { const x = E.tall ? 18 : 46, y = E.tall ? -46 : -24; c.save(); c.translate(x, y); c.scale(k, k); c.rotate(-.12 + Math.sin(t * 20) * .02 * (t < 1.4)); const st = E.poly(28, 26, 0, 0, 0, 18); E.fill(c, st, '#fff'); E.stroke(c, st, '#101014', 1.2); E.text(c, E.txt.title, 0, 1, 15, 'Bangers', '#e8272e', { stroke: '#101014', sw: .12, fit: 33 }); c.restore(); } },
  glsl: `float dots(vec2 p,float a,float g,float v){vec2 q=rot(a)*p/g;vec2 f=fract(q)-.5;float r=sqrt(clamp(v,0.,1.))*.72;return smoothstep(r+.06,r-.06,length(f));}
vec3 shade(vec2 uv,vec2 p){vec3 c=tx(p).rgb;float k=lum(c);vec3 b=c;
 float shd=.5+.5*sin(p.x*.05+p.y*.07+1.);float isInk=step(k,.13);
 vec3 d=mix(c,c*vec3(.82,.62,.62),dots(p,.4,1.5,smoothstep(.3,1.05,shd)*.75));d=mix(d,mix(c,vec3(1),.65),dots(p,.4,1.5,smoothstep(.62,.0,shd)*.5));
 c=mix(d,vec3(.06,.06,.08),isInk);return c*vec3(1.,.985,.93)*(.97+.05*fbm(p*3.));}` };
