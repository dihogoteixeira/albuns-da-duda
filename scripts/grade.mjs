import sharp from "sharp";

/**
 * Revelação estilo Lightroom, pixel a pixel:
 * balanço de branco, exposição, sombras (+), realces (-), curva S suave,
 * vibração, leve calor, vinheta sutil e nitidez.
 */
export async function proGrade(img, opts = {}) {
  const o = { shadows: 0.6, highlights: 0.16, contrast: 0.18, vibrance: 0.35, vignette: 0.12, ...opts };

  const pre = img.clone().removeAlpha().toColourspace("srgb");
  const st = await pre.clone().stats();
  const m = st.channels.slice(0, 3).map((c) => c.mean);
  const avg = (m[0] + m[1] + m[2]) / 3;
  const lift = Math.min(1.25, Math.max(1, 112 / Math.max(avg, 40)));
  const warm = [1.02, 1.0, 0.97];
  const k = m.map((v, i) => (1 + (avg / v - 1) * 0.4) * lift * warm[i]);

  const { data, info } = await pre
    .linear(k, [0, 0, 0])
    .normalise({ lower: 0.5, upper: 99.7 })
    .raw()
    .toBuffer({ resolveWithObject: true });
  const { width: w, height: h, channels: ch } = info;

  // luminância desfocada = "luz local" (para sombras/realces locais)
  const blurR = Math.max(4, w / 70);
  const lum = await sharp(data, { raw: { width: w, height: h, channels: ch } })
    .greyscale()
    .blur(blurR)
    .raw()
    .toBuffer();

  // curva S (tabela)
  const curve = new Float32Array(256);
  for (let i = 0; i < 256; i++) {
    const x = i / 255;
    const s = x * x * (3 - 2 * x);
    curve[i] = (x + (s - x) * o.contrast) * 255;
  }

  const out = Buffer.alloc(data.length);
  const cx = w / 2, cy = h * 0.48, maxD = Math.hypot(cx, cy);
  for (let y = 0, p = 0, q = 0; y < h; y++) {
    for (let x = 0; x < w; x++, p += ch, q++) {
      const own = (data[p] * 0.299 + data[p + 1] * 0.587 + data[p + 2] * 0.114) / 255;
      const s = 0.55 * (lum[q] / 255) + 0.45 * own; // menos halo nas bordas
      let gain = 1;
      if (s < 0.5) gain += o.shadows * Math.pow(1 - s / 0.5, 1.6);
      if (s > 0.7) gain -= o.highlights * ((s - 0.7) / 0.3);
      const d = Math.hypot(x - cx, y - cy) / maxD;
      gain *= 1 - o.vignette * Math.pow(d, 2.4);

      let r = data[p] * gain, g = data[p + 1] * gain, b = data[p + 2] * gain;
      r = curve[Math.min(255, r | 0)];
      g = curve[Math.min(255, g | 0)];
      b = curve[Math.min(255, b | 0)];
      // vibração: realça mais as cores pouco saturadas, protege pele/cores já fortes
      const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
      const sat = (mx - mn) / 255;
      const f = 1 + o.vibrance * (1 - sat) * (1 - sat);
      const mean = (r + g + b) / 3;
      out[p] = Math.max(0, Math.min(255, mean + (r - mean) * f));
      out[p + 1] = Math.max(0, Math.min(255, mean + (g - mean) * f));
      out[p + 2] = Math.max(0, Math.min(255, mean + (b - mean) * f));
    }
  }

  return sharp(out, { raw: { width: w, height: h, channels: ch } }).sharpen({
    sigma: 0.9, m1: 0.5, m2: 2, x1: 2, y2: 12, y3: 20,
  });
}
