/**
 * Custom GLSL shaders for the "Abyssal Aegean Kinetic Monolith" Hero centerpiece.
 * Zero external textures or .glb assets — 100% procedural WebGL2 shaders.
 *
 * Dual-theme support via smooth `uTheme` uniform:
 *   0.0 = Abyssal Aegean & Molten Amber (Dark)
 *   1.0 = Warm Mediterranean Limestone & Burnished Bronze (Light)
 */

/* ==========================================================================
   1. Atmospheric Backdrop Quad (PlaneGeometry(2, 2), depthWrite: false)
   ========================================================================== */

export const BACKDROP_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.999, 1.0);
  }
`;

export const BACKDROP_FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec2 uPointer;
  uniform vec2 uFocalPos;
  uniform float uScroll;
  uniform float uTheme;

  varying vec2 vUv;

  // Compact 2D Simplex Noise (Ashima Arts)
  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec3 permute(vec3 x) { return mod289(((x * 34.0) + 1.0) * x); }

  float snoise(vec2 v) {
    const vec4 C = vec4(
      0.211324865405187,
      0.366025403784439,
      -0.577350269189626,
      0.024390243902439
    );
    vec2 i = floor(v + dot(v, C.yy));
    vec2 x0 = v - i + dot(i, C.xx);
    vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod289(i);
    vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
    vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
    m = m * m;
    m = m * m;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
    vec3 g;
    g.x = a0.x * x0.x + h.x * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }

  // Screen-space hash for subtle anti-banding dithering
  float hash12(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }

  void main() {
    float aspect = uResolution.x / max(uResolution.y, 1.0);
    vec2 uv = vUv;
    vec2 aspectScale = vec2(aspect, 1.0);

    // Subtle scroll drift in atmospheric space
    float t = uTime * 0.11;
    vec2 domainUv = (uv - 0.5) * aspectScale * 1.45;
    domainUv.y += uScroll * 0.22;

    // 2-octave domain-warped fog
    float n1 = snoise(domainUv + vec2(t * 0.65, -t * 0.45));
    vec2 warp = vec2(
      snoise(domainUv * 1.35 + vec2(n1 * 0.55 + t * 0.35, -t * 0.25)),
      snoise(domainUv * 1.35 + vec2(-t * 0.3, n1 * 0.55 + t * 0.4))
    );
    float fog = snoise(domainUv * 1.15 + warp * 0.52) * 0.5 + 0.5;
    fog = smoothstep(0.18, 0.88, fog);

    // Distance fields in aspect-corrected space
    vec2 pFocal = (uv - uFocalPos) * aspectScale;
    vec2 pPointer = (uv - uPointer) * aspectScale;

    float focalHalo = exp(-dot(pFocal, pFocal) * 3.1);
    float focalCoreGlow = exp(-dot(pFocal, pFocal) * 7.8);
    float pointerPool = exp(-dot(pPointer, pPointer) * 5.2);

    // Seamless edge & bottom dissolve into exact --bg-canvas token
    float bottomFade = smoothstep(0.0, 0.22, uv.y);
    float topFade = smoothstep(1.0, 0.92, uv.y);
    float edgeMask = bottomFade * (0.65 + 0.35 * topFade);

    // Ultra-subtle architectural drafting hairline grid around focal field
    vec2 gridCoord = (uv - uFocalPos) * aspectScale * 14.0;
    vec2 gridDist = abs(fract(gridCoord - 0.5) - 0.5);
    float gridPx = max(fwidth(gridCoord.x), 0.008);
    float gridLine = 1.0 - smoothstep(0.0, gridPx * 1.25, min(gridDist.x, gridDist.y));
    float gridMask = gridLine * (focalHalo * 0.55 + pointerPool * 0.45) * edgeMask;

    // --- Dark Abyssal Aegean Palette (#09181D base) ---
    vec3 darkCanvas = vec3(0.0353, 0.0941, 0.1137);
    vec3 darkPetrolFog = vec3(0.0627, 0.1725, 0.2078);
    vec3 darkAegeanMist = vec3(0.0980, 0.2745, 0.3216);
    vec3 darkJadeWhisper = vec3(0.1216, 0.3608, 0.3882);
    vec3 moltenAmber = vec3(0.9216, 0.6941, 0.2745);
    vec3 burnishedCopper = vec3(0.8314, 0.4824, 0.1686);

    vec3 darkBg = mix(darkCanvas, darkPetrolFog, fog * 0.56 * edgeMask);
    darkBg += mix(darkAegeanMist, darkJadeWhisper, fog) * focalHalo * (0.34 + 0.18 * fog) * edgeMask;
    darkBg += mix(burnishedCopper, moltenAmber, 0.68) * focalCoreGlow * (0.095 + 0.018 * sin(uTime * 1.1)) * edgeMask;
    darkBg += moltenAmber * pointerPool * 0.062 * edgeMask;
    darkBg += vec3(0.76, 0.91, 0.95) * gridMask * 0.046;

    // --- Warm Mediterranean Limestone Palette (#F4F0E8 base) ---
    vec3 lightCanvas = vec3(0.9569, 0.9412, 0.9098);
    vec3 lightLimestoneFog = vec3(0.9098, 0.8784, 0.8196);
    vec3 lightSculptShadow = vec3(0.8196, 0.7843, 0.7216);
    vec3 lightWarmHighlight = vec3(0.9882, 0.9843, 0.9725);
    vec3 lightAmberTint = vec3(0.8471, 0.5686, 0.1333);

    vec3 lightBg = mix(lightCanvas, lightLimestoneFog, fog * 0.48 * edgeMask);
    lightBg = mix(lightBg, lightSculptShadow, focalHalo * 0.22 * edgeMask);
    lightBg = mix(lightBg, lightWarmHighlight, pointerPool * 0.38 * edgeMask);
    lightBg = mix(lightBg, lightAmberTint, focalCoreGlow * 0.085 * edgeMask);
    lightBg -= vec3(0.08, 0.20, 0.24) * gridMask * 0.058;

    vec3 finalColor = mix(darkBg, lightBg, uTheme);

    // Subtle scroll dim/settle at very bottom of hero travel
    vec3 pureCanvas = mix(darkCanvas, lightCanvas, uTheme);
    finalColor = mix(finalColor, pureCanvas, smoothstep(0.68, 1.0, uScroll) * 0.45);

    // Anti-banding dither (±0.5 / 255)
    float dither = (hash12(gl_FragCoord.xy) - 0.5) / 255.0;
    gl_FragColor = vec4(finalColor + dither, 1.0);
  }
`;

/* ==========================================================================
   2. Sculptural Focal Monolith (IcosahedronGeometry(1.42, detail))
   ========================================================================== */

export const MONOLITH_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform vec2 uPointer;
  uniform float uScroll;
  uniform float uPointerStrength;

  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying vec3 vLocalPos;
  varying float vDisplacement;
  varying float vPointerProximity;

  // Compact 3D Simplex Noise (Ashima Arts)
  vec4 permute(vec4 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }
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

    i = mod(i, 289.0);
    vec4 p = permute(
      permute(
        permute(i.z + vec4(0.0, i1.z, i2.z, 1.0)) +
        i.y + vec4(0.0, i1.y, i2.y, 1.0)
      ) +
      i.x + vec4(0.0, i1.x, i2.x, 1.0)
    );

    float n_ = 1.0 / 7.0;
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
    p0 *= norm.x;
    p1 *= norm.y;
    p2 *= norm.z;
    p3 *= norm.w;

    vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
  }

  // Smooth organic curl-inspired displacement field + pointer impulse + scroll morph
  float evaluateDisplacement(vec3 dir, float time, float scroll, vec3 pointerDir, float pStrength) {
    float flow = time * 0.26;
    vec3 q1 = dir * 1.38 + vec3(flow * 0.72, -flow * 0.54, flow * 0.44);
    float n1 = snoise(q1);

    // Curl-like cross-advected second octave
    vec3 warpOffset = vec3(n1 * 0.42, -n1 * 0.36, n1 * 0.30);
    float n2 = snoise(dir * 2.45 + warpOffset + vec3(-flow * 0.48, flow * 0.62, -flow * 0.35));

    // Architectural harmonic fluting that gently shifts with hero scroll
    float flute = sin(dir.y * 5.0 + dir.x * 2.2 + n1 * 1.65 + scroll * 2.4) * 0.036;

    // Tactile magnetic swell toward pointer
    float align = max(dot(dir, pointerDir), 0.0);
    float pointerImpulse = pow(align, 3.2) * 0.145 * pStrength;

    float scrollScale = 1.0 + scroll * 0.22;
    return (n1 * 0.205 + n2 * 0.072 + flute) * scrollScale + pointerImpulse;
  }

  void main() {
    vec3 unitDir = normalize(position);
    float baseRadius = length(position);

    // Project normalized pointer [0, 1] into a smooth directional vector
    vec3 pointerDir = normalize(vec3((uPointer.x - 0.5) * 2.1, (uPointer.y - 0.5) * 1.85, 0.92));

    // Construct an orthonormal tangent frame on the sphere for accurate finite-difference normals
    vec3 refAxis = abs(unitDir.y) < 0.99 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
    vec3 tangent = normalize(cross(refAxis, unitDir));
    vec3 bitangent = cross(unitDir, tangent);

    float eps = 0.011;
    vec3 dirT = normalize(unitDir + tangent * eps);
    vec3 dirB = normalize(unitDir + bitangent * eps);

    float d0 = evaluateDisplacement(unitDir, uTime, uScroll, pointerDir, uPointerStrength);
    float dT = evaluateDisplacement(dirT, uTime, uScroll, pointerDir, uPointerStrength);
    float dB = evaluateDisplacement(dirB, uTime, uScroll, pointerDir, uPointerStrength);

    vec3 p0 = unitDir * (baseRadius + d0);
    vec3 pT = dirT * (baseRadius + dT);
    vec3 pB = dirB * (baseRadius + dB);

    vec3 displacedNormal = normalize(cross(pT - p0, pB - p0));
    if (dot(displacedNormal, unitDir) < 0.0) {
      displacedNormal = -displacedNormal;
    }

    vec4 worldPos = modelMatrix * vec4(p0, 1.0);
    vWorldPos = worldPos.xyz;
    vWorldNormal = normalize(mat3(modelMatrix) * displacedNormal);
    vLocalPos = p0;
    vDisplacement = d0;
    vPointerProximity = pow(max(dot(unitDir, pointerDir), 0.0), 2.4) * uPointerStrength;

    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

export const MONOLITH_FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  uniform float uTime;
  uniform vec2 uPointer;
  uniform float uScroll;
  uniform float uTheme;

  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying vec3 vLocalPos;
  varying float vDisplacement;
  varying float vPointerProximity;

  float hash12(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }

  void main() {
    vec3 N = normalize(vWorldNormal);
    vec3 V = normalize(cameraPosition - vWorldPos);
    float NdotV = clamp(dot(N, V), 0.0, 1.0);

    // Analytic Fresnel curves
    float fresnelBroad = pow(1.0 - NdotV, 2.35);
    float fresnelRim = pow(1.0 - NdotV, 3.6);
    float fresnelSharp = pow(1.0 - NdotV, 6.2);

    // Studio 3-point lighting + dynamic cursor key
    vec3 LKey = normalize(vec3(-0.68, 0.84, 0.62));
    vec3 LFill = normalize(vec3(0.82, -0.46, 0.36));
    vec3 LPointer = normalize(vec3((uPointer.x - 0.5) * 2.8, (uPointer.y - 0.5) * 2.3, 1.35));

    float diffKey = max(dot(N, LKey), 0.0);
    float wrapKey = clamp((dot(N, LKey) + 0.42) / 1.42, 0.0, 1.0);
    float diffFill = max(dot(N, LFill), 0.0);
    float diffPointer = max(dot(N, LPointer), 0.0);

    vec3 HKey = normalize(LKey + V);
    vec3 HFill = normalize(LFill + V);
    vec3 HPointer = normalize(LPointer + V);

    float specBrushed = pow(max(dot(N, HKey), 0.0), 20.0);
    float specCrisp = pow(max(dot(N, HKey), 0.0), 92.0);
    float specFill = pow(max(dot(N, HFill), 0.0), 28.0);
    float specPointer = pow(max(dot(N, HPointer), 0.0), 44.0);

    // Elevation-driven ambient occlusion & surface ridge factor
    float ridge = smoothstep(-0.22, 0.26, vDisplacement);
    float cavityAO = smoothstep(-0.28, 0.14, vDisplacement);

    // Anti-aliased architectural topographic contour sheen
    float contourCoord = vDisplacement * 14.5 + vLocalPos.y * 2.35 + vLocalPos.x * 0.65;
    float contourDist = abs(fract(contourCoord) - 0.5);
    float contourFw = max(fwidth(contourCoord), 0.018);
    float contourLine = 1.0 - smoothstep(0.018, 0.018 + contourFw * 1.45, contourDist);
    float contourVisibility = contourLine * (0.16 + 0.84 * fresnelBroad);

    // =========================================================================
    // DARK THEME: Abyssal Petrol Core + Iridescent Aegean Slate + Molten Amber Rim
    // =========================================================================
    vec3 petrolCore = vec3(0.0431, 0.1176, 0.1412);       // #0B1E24
    vec3 aegeanSlate = vec3(0.0902, 0.2275, 0.2706);      // #173A45
    vec3 glacierTealPeak = vec3(0.1686, 0.3804, 0.4314);  // #2B616E
    vec3 moltenAmber = vec3(0.9216, 0.6941, 0.2745);      // #EBB146
    vec3 burnishedCopper = vec3(0.8314, 0.4824, 0.1686);  // #D47B2B

    vec3 darkBase = mix(petrolCore, aegeanSlate, wrapKey * 0.72 + ridge * 0.28);
    darkBase = mix(darkBase, glacierTealPeak, diffFill * 0.36 + specBrushed * 0.46);
    darkBase *= 0.64 + 0.36 * cavityAO;

    // Oceanic teal-petrol inner subsurface scatter on shadow shoulders
    darkBase += vec3(0.14, 0.44, 0.49) * fresnelBroad * (1.0 - diffKey) * 0.38;

    // Brushed studio specular highlights (glacier-pearl key + deep jade fill + warm amber cursor)
    darkBase += vec3(0.76, 0.92, 0.96) * specCrisp * 0.52;
    darkBase += vec3(0.28, 0.68, 0.72) * specFill * 0.28;
    darkBase += mix(vec3(0.96, 0.89, 0.76), moltenAmber, 0.48) * specPointer * (0.30 + 0.26 * vPointerProximity);

    // Subtle architectural topographic contour sheen (glacier-teal -> molten amber)
    darkBase += mix(vec3(0.32, 0.64, 0.70), moltenAmber, fresnelRim * 0.78) * contourVisibility * 0.26;

    // Two-stage Molten Gold -> Burnished Copper Fresnel rim + warm optical grazing dispersion
    float dispR = pow(1.0 - clamp(NdotV + 0.025, 0.0, 1.0), 4.2);
    float dispG = pow(1.0 - NdotV, 3.7);
    float dispB = pow(1.0 - max(NdotV - 0.022, 0.0), 4.8);
    vec3 warmChromaticGrazing = vec3(dispR * 1.0, dispG * 0.78, dispB * 0.34);

    float rimMod = 0.82 + 0.18 * sin(uTime * 0.9 + vLocalPos.y * 2.2);
    vec3 rimGold = mix(burnishedCopper, moltenAmber, 0.52 + 0.48 * diffKey);
    darkBase += rimGold * fresnelRim * (0.86 + 0.34 * diffKey + 0.42 * vPointerProximity) * rimMod;
    darkBase += warmChromaticGrazing * fresnelSharp * 0.46;

    // =========================================================================
    // LIGHT THEME: Warm Limestone Ceramic + Deep Petrol Crevices + Burnished Bronze Rim
    // =========================================================================
    vec3 limestoneBody = vec3(0.9059, 0.8824, 0.8353);    // #E7E1D5
    vec3 porcelainPeak = vec3(0.9882, 0.9843, 0.9725);    // #FCFBF8
    vec3 petrolCrevice = vec3(0.0784, 0.1922, 0.2275);    // #14313A
    vec3 coastalSlateMid = vec3(0.3451, 0.4431, 0.4745);  // #587179
    vec3 burnishedBronze = vec3(0.5216, 0.3020, 0.0275);  // #854D07
    vec3 solarGold = vec3(0.8745, 0.6000, 0.1608);        // #DF9929

    // Sculptural ceramic shading: warm limestone planes with tactile deep petrol crevices
    float ceramicShade = clamp(wrapKey * 0.72 + diffFill * 0.26 + ridge * 0.18, 0.0, 1.0);
    vec3 lightBase = mix(petrolCrevice, coastalSlateMid, smoothstep(0.08, 0.45, ceramicShade * cavityAO));
    lightBase = mix(lightBase, limestoneBody, smoothstep(0.28, 0.82, ceramicShade));
    lightBase = mix(lightBase, porcelainPeak, pow(diffKey, 1.8) * 0.46);

    // Refined matte-satin ceramic specular highlights
    lightBase += porcelainPeak * specBrushed * 0.28;
    lightBase += vec3(1.0, 0.992, 0.975) * specCrisp * 0.48;
    lightBase += vec3(0.98, 0.94, 0.85) * specPointer * (0.24 + 0.20 * vPointerProximity);

    // Subtle deep-petrol etched topographic contours
    lightBase = mix(lightBase, petrolCrevice, contourVisibility * 0.22);

    // Refined deep-petrol + burnished bronze grazing rim (prevents washed-out edge on #F4F0E8)
    vec3 lightGrazingRim = mix(petrolCrevice, burnishedBronze, 0.46 + 0.36 * diffPointer);
    lightBase = mix(lightBase, lightGrazingRim, fresnelRim * 0.54);

    // Delicate Solar Gold optical micro-glint strictly at specular grazing edge
    vec3 lightChromatic = vec3(dispR * 0.96, dispG * 0.72, dispB * 0.24);
    lightBase += mix(solarGold, lightChromatic, 0.45) * fresnelSharp * (0.28 + 0.50 * specPointer + 0.25 * diffKey);

    // =========================================================================
    // Seamless Dual-Theme Blend & Filmic Soft Clip
    // =========================================================================
    vec3 color = mix(darkBase, lightBase, uTheme);

    // Gentle highlight compression so Molten Amber stays luminous without harsh clipping
    color = color / (1.0 + max(color - 0.92, 0.0) * 0.45);

    // Subtle scroll fade near the bottom of the hero viewport
    float alpha = 1.0 - smoothstep(0.76, 1.0, uScroll) * 0.18;

    float dither = (hash12(gl_FragCoord.xy) - 0.5) / 255.0;
    gl_FragColor = vec4(color + dither, alpha);
  }
`;

/* ==========================================================================
   3. Precision Architectural Orbital Ring (High-tier subtle 3rd draw call)
   ========================================================================== */

export const ORBIT_RING_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vWorldPos;

  void main() {
    vUv = uv;
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPos.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

export const ORBIT_RING_FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  uniform float uTime;
  uniform float uTheme;
  uniform float uScroll;

  varying vec2 vUv;
  varying vec3 vWorldPos;

  void main() {
    // Traveling architectural pulse along the orbital circumference
    float angle = vUv.x * 6.28318530718;
    float travel = 0.5 + 0.5 * sin(angle - uTime * 0.85);
    float glint = pow(travel, 8.0);
    float secondary = pow(0.5 + 0.5 * sin(angle * 2.0 + uTime * 0.45), 6.0);

    // Depth cue so the far side of the ring recedes subtly behind the monolith
    float depthFade = smoothstep(-2.4, 2.0, vWorldPos.z);

    vec3 darkLine = mix(vec3(0.34, 0.56, 0.62), vec3(0.9216, 0.6941, 0.2745), glint * 0.94);
    vec3 lightLine = mix(vec3(0.14, 0.28, 0.33), vec3(0.68, 0.41, 0.08), glint * 0.88);
    vec3 color = mix(darkLine, lightLine, uTheme);

    float baseOpacity = mix(0.16, 0.15, uTheme);
    float alpha = (baseOpacity + glint * 0.42 + secondary * 0.12) * (0.35 + 0.65 * depthFade);
    alpha *= 1.0 - smoothstep(0.65, 1.0, uScroll);

    gl_FragColor = vec4(color, alpha);
  }
`;
