#!/usr/bin/env python3
"""GLSL worker: reads frames from the Node renderer on stdin, runs the style's fragment shader, writes RGBA to stdout."""
import sys, json, struct, moderngl
def rd(n):
    b = sys.stdin.buffer.read(n)
    if len(b) < n: sys.exit(0)
    return b
def main():
    cfg = json.loads(rd(struct.unpack('<I', rd(4))[0]))
    W, H = cfg['w'], cfg['h']; ss = cfg.get('ss', 1)
    ctx = None
    for be in ('egl', None):
        try: ctx = moderngl.create_context(standalone=True, **({'backend': be} if be else {})); break
        except Exception as e: err = e
    if ctx is None: sys.exit(f'No OpenGL context: {err}')
    vs = '#version 330\nin vec2 q; void main(){gl_Position=vec4(q,0,1);}'
    try: prog = ctx.program(vertex_shader=vs, fragment_shader='#version 330\n' + cfg['frag'])
    except Exception as e: sys.stderr.write(str(e)); sys.exit(3)
    vao = ctx.vertex_array(prog, [(ctx.buffer(struct.pack('8f', -1, -1, 1, -1, -1, 1, 1, 1)), '2f', 'q')])
    fbo = ctx.framebuffer([ctx.texture((W, H), 4)])
    tex = {}
    for i, (name, tw, th, ch, mip) in enumerate(cfg['tex']):
        t = ctx.texture((tw, th), ch); t.repeat_x = t.repeat_y = False
        t.filter = (moderngl.LINEAR_MIPMAP_LINEAR if mip else moderngl.LINEAR, moderngl.LINEAR); tex[name] = (t, tw * th * ch, mip)
        if name in prog: prog[name].value = i
        t.use(i)
    def u(n, v):
        if n in prog: prog[n].value = v
    u('RES', (float(W), float(H))); u('SEED', float(cfg.get('seed', 0)))
    while True:
        u('T', struct.unpack('<f', rd(4))[0])
        for t, n, mip in tex.values():
            t.write(rd(n))
            if mip: t.build_mipmaps()
        fbo.use(); vao.render(moderngl.TRIANGLE_STRIP)
        sys.stdout.buffer.write(fbo.read(components=4, alignment=1)); sys.stdout.buffer.flush()
main()
