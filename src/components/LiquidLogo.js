import React, { useEffect, useRef } from 'react';

const VERTEX_SHADER = `#version 300 es
in vec2 a_position;
out vec2 v_uv;
void main() {
  v_uv = a_position * 0.5 + 0.5;
  v_uv.y = 1.0 - v_uv.y;
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

/**
 * Liquid-metal edge-refraction fragment shader inspired by paper-design/liquid-logo.
 * Computes local gradients from the emblem mask and wraps contours in animated
 * sovereign gold & chrome reflections.
 */
const FRAGMENT_SHADER = `#version 300 es
precision highp float;

in vec2 v_uv;
out vec4 outColor;

uniform sampler2D u_tex;
uniform float u_time;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

void main() {
  vec2 uv = v_uv;
  float px = 1.0 / 512.0;

  // Fluid domain warp along logo edges
  float n1 = noise(uv * 7.0 + vec2(u_time * 0.45, -u_time * 0.35));
  float n2 = noise(uv * 13.0 - vec2(u_time * 0.3, u_time * 0.5));
  vec2 warp = vec2(n1 - 0.5, n2 - 0.5) * 0.012;

  float mask = texture(u_tex, uv + warp).a;
  if (mask < 0.04) {
    discard;
  }

  // Sobel-like gradient for metallic normal approximation
  float dx = texture(u_tex, uv + warp + vec2(px * 3.0, 0.0)).a -
             texture(u_tex, uv + warp - vec2(px * 3.0, 0.0)).a;
  float dy = texture(u_tex, uv + warp + vec2(0.0, px * 3.0)).a -
             texture(u_tex, uv + warp - vec2(0.0, px * 3.0)).a;

  vec3 normal = normalize(vec3(-dx * 4.5, -dy * 4.5, 0.42));
  vec3 lightDir = normalize(vec3(sin(u_time * 0.7) * 0.8, cos(u_time * 0.5) * 0.6, 1.0));
  vec3 viewDir = vec3(0.0, 0.0, 1.0);
  vec3 halfVec = normalize(lightDir + viewDir);

  float diff = max(dot(normal, lightDir), 0.0);
  float spec = pow(max(dot(normal, halfVec), 0.0), 28.0);
  float rim = pow(1.0 - max(dot(normal, viewDir), 0.0), 2.2);

  // Liquid gold & brushed chrome palette
  vec3 baseGold = vec3(0.66, 0.50, 0.19);
  vec3 brightGold = vec3(0.95, 0.84, 0.52);
  vec3 chrome = vec3(0.96, 0.95, 0.91);

  float stripe = sin((uv.x + uv.y) * 14.0 - u_time * 1.6 + n1 * 3.0) * 0.5 + 0.5;
  vec3 metal = mix(baseGold, brightGold, diff * 0.75 + stripe * 0.25);
  metal = mix(metal, chrome, spec * 0.85 + rim * 0.45);

  outColor = vec4(metal, smoothstep(0.04, 0.25, mask));
}
`;

function drawRepublicCrest(ctx, size) {
  ctx.clearRect(0, 0, size, size);
  const c = size / 2;

  ctx.strokeStyle = '#ffffff';
  ctx.fillStyle = '#ffffff';
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Outer sovereign ring
  ctx.lineWidth = size * 0.032;
  ctx.beginPath();
  ctx.arc(c, c, size * 0.39, 0, Math.PI * 2);
  ctx.stroke();

  // Inner meridian globe
  ctx.lineWidth = size * 0.02;
  ctx.beginPath();
  ctx.arc(c, c, size * 0.23, 0, Math.PI * 2);
  ctx.stroke();

  // Latitude & longitude lines
  ctx.beginPath();
  ctx.ellipse(c, c, size * 0.11, size * 0.23, 0, 0, Math.PI * 2);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(c - size * 0.23, c);
  ctx.lineTo(c + size * 0.23, c);
  ctx.stroke();

  // Orbital harmony arc
  ctx.lineWidth = size * 0.024;
  ctx.beginPath();
  ctx.ellipse(c, c, size * 0.34, size * 0.12, -0.45, 0, Math.PI * 2);
  ctx.stroke();

  // Twin civic laurel arcs (left & right)
  for (const dir of [-1, 1]) {
    for (let i = 0; i < 6; i++) {
      const angle = (i * 0.26 - 0.65) * dir + (dir === -1 ? Math.PI : 0);
      const r = size * 0.32;
      const lx = c + Math.cos(angle) * r;
      const ly = c + Math.sin(angle) * r;
      ctx.save();
      ctx.translate(lx, ly);
      ctx.rotate(angle + Math.PI * 0.35 * dir);
      ctx.beginPath();
      ctx.ellipse(0, 0, size * 0.036, size * 0.015, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  // Apex Sovereign Star
  ctx.beginPath();
  const starY = c - size * 0.39;
  const outerR = size * 0.055;
  const innerR = size * 0.022;
  for (let i = 0; i < 8; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const a = (i * Math.PI) / 4 - Math.PI / 2;
    const sx = c + Math.cos(a) * r;
    const sy = starY + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(sx, sy);
    else ctx.lineTo(sx, sy);
  }
  ctx.closePath();
  ctx.fill();
}

export function LiquidLogo({ size = 240 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: false });
    if (!gl) return;

    const compile = (type, src) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };

    const vs = compile(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW
    );

    const loc = gl.getAttribLocation(prog, 'a_position');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    // Rasterize emblem onto offscreen 512x512 canvas
    const offscreen = document.createElement('canvas');
    offscreen.width = 512;
    offscreen.height = 512;
    drawRepublicCrest(offscreen.getContext('2d'), 512);

    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, offscreen);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

    const uTime = gl.getUniformLocation(prog, 'u_time');
    let rafId = 0;
    const start = performance.now();

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const render = (now) => {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(uTime, (now - start) * 0.001);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      if (!reduced.matches) rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return React.createElement('canvas', {
    ref: canvasRef,
    width: size * 2,
    height: size * 2,
    style: { width: size, height: size, display: 'block' },
    'aria-label': 'Grand Earth Republic Liquid-Metal Sovereign Crest',
  });
}
