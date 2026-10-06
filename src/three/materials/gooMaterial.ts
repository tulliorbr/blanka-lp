import { Color, ShaderMaterial } from 'three';
import { toneHex } from '@/lib/tones';

// Simplex noise 3D (Ashima Arts / Stefan Gustavson, licença MIT).
const noise = /* glsl */ `
vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }
float snoise(vec3 v) {
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;
  i = mod289(i);
  vec4 p = permute(permute(permute(
    i.z + vec4(0.0, i1.z, i2.z, 1.0)) + i.y + vec4(0.0, i1.y, i2.y, 1.0)) + i.x + vec4(0.0, i1.x, i2.x, 1.0));
  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);
  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
  vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
}
`;

const vertexShader = /* glsl */ `
uniform float uTime;
uniform float uAmp;
uniform float uFreq;
varying vec3 vNormal;
varying vec3 vView;
varying vec3 vObj;
${noise}

vec3 displace(vec3 dir, float radius) {
  float d = snoise(dir * uFreq + vec3(uTime * 0.21, uTime * 0.17, uTime * 0.13)) * uAmp;
  return dir * (radius + d);
}

void main() {
  float radius = length(position);
  vec3 dir = position / radius;
  // Normais recalculadas na superfície deformada (diferenças finitas):
  // sem isso a luz usa a esfera original e as bordas escurecem.
  vec3 t = normalize(cross(dir, abs(dir.y) < 0.99 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0)));
  vec3 b = cross(dir, t);
  float e = 0.012;
  vec3 p0 = displace(dir, radius);
  vec3 p1 = displace(normalize(dir + t * e), radius);
  vec3 p2 = displace(normalize(dir + b * e), radius);
  vec3 n = normalize(cross(p1 - p0, p2 - p0));
  if (dot(n, dir) < 0.0) n = -n;

  vObj = position;
  vNormal = normalize(normalMatrix * n);
  vec4 mv = modelViewMatrix * vec4(p0, 1.0);
  vView = -mv.xyz;
  gl_Position = projectionMatrix * mv;
}
`;

const fragmentShader = /* glsl */ `
uniform float uTime;
uniform float uShift;
uniform vec3 uC0;
uniform vec3 uC1;
uniform vec3 uC2;
uniform vec3 uC3;
varying vec3 vNormal;
varying vec3 vView;
varying vec3 vObj;

vec3 palette(float t) {
  t = fract(t) * 4.0;
  if (t < 1.0) return mix(uC0, uC1, smoothstep(0.0, 1.0, t));
  if (t < 2.0) return mix(uC1, uC2, smoothstep(0.0, 1.0, t - 1.0));
  if (t < 3.0) return mix(uC2, uC3, smoothstep(0.0, 1.0, t - 2.0));
  return mix(uC3, uC0, smoothstep(0.0, 1.0, t - 3.0));
}

void main() {
  vec3 n = normalize(vNormal);
  vec3 v = normalize(vView);
  vec3 base = palette(vObj.y * 0.16 + vObj.x * 0.1 + uTime * 0.025 + uShift);

  // Luz "envolvente": nunca escurece abaixo de 62%, mantém o ar suave.
  vec3 key = normalize(vec3(0.45, 0.8, 0.6));
  float diffuse = 0.62 + 0.38 * dot(n, key);
  float spec = pow(max(dot(n, normalize(key + v)), 0.0), 56.0) * 0.6;
  // Borda clara (não escura), lembrando gel/translúcido.
  float rim = pow(1.0 - max(dot(n, v), 0.0), 2.4);
  vec3 fill = uC3 * max(dot(n, normalize(vec3(-0.7, -0.4, 0.4))), 0.0) * 0.18;

  vec3 color = base * diffuse + fill + spec + rim * vec3(1.0, 0.94, 0.98) * 0.42;
  gl_FragColor = vec4(color, 1.0);
  #include <colorspace_fragment>
}
`;

export type GooMaterial = ShaderMaterial & {
  uniforms: {
    uTime: { value: number };
    uAmp: { value: number };
    uFreq: { value: number };
    uShift: { value: number };
  };
};

/** Material "gosma": deformação por noise + cor da paleta, barato para celular. */
export function createGooMaterial(): GooMaterial {
  const [c0, c1, c2, c3] = [toneHex.coral, toneHex.rose, toneHex.lilac, toneHex.sky].map(
    (hex) => new Color(hex),
  );
  return new ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms: {
      uTime: { value: 0 },
      uAmp: { value: 0.22 },
      uFreq: { value: 0.85 },
      uShift: { value: 0 },
      uC0: { value: c0 },
      uC1: { value: c1 },
      uC2: { value: c2 },
      uC3: { value: c3 },
    },
  }) as GooMaterial;
}
