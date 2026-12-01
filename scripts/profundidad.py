"""Port of img-auto-parallax-build `generateDepthMap` (v0.2.1) to Python + onnxruntime.

Same model (Depth Anything V2 small q4f16), same input size (long side 518, multiple 14),
same box resize, ImageNet normalisation, per-image min/max normalisation, 128 gray levels,
map written at the model's own output size as an 8-bit grayscale PNG (near = bright).

usage: python3 -I precompute.py MODEL.onnx OUT_JSON IMG [IMG ...]
"""
import json, os, sys, time
import numpy as np
import onnxruntime as ort
from PIL import Image

MEAN = np.array([0.485, 0.456, 0.406], np.float32)
STD = np.array([0.229, 0.224, 0.225], np.float32)


def inference_size(w, h, resolution=518, multiple=14):
    scale = resolution / max(w, h)
    snap = lambda v: max(multiple, round((v * scale) / multiple) * multiple)
    return snap(w), snap(h)


def box_resize(rgb, dw, dh):
    # Area resize identical to resizeRgba(): integer source boxes per output pixel.
    sh, sw, _ = rgb.shape
    sx, sy = sw / dw, sh / dh
    x0 = np.floor(np.arange(dw) * sx).astype(int)
    x1 = np.maximum(x0 + 1, np.minimum(sw, np.floor((np.arange(dw) + 1) * sx).astype(int)))
    y0 = np.floor(np.arange(dh) * sy).astype(int)
    y1 = np.maximum(y0 + 1, np.minimum(sh, np.floor((np.arange(dh) + 1) * sy).astype(int)))
    integ = np.zeros((sh + 1, sw + 1, 3), np.float64)
    integ[1:, 1:] = rgb.astype(np.float64).cumsum(0).cumsum(1)
    Y0, X0 = np.meshgrid(y0, x0, indexing='ij'); Y1, X1 = np.meshgrid(y1, x1, indexing='ij')
    s = integ[Y1, X1] - integ[Y0, X1] - integ[Y1, X0] + integ[Y0, X0]
    n = ((Y1 - Y0) * (X1 - X0))[..., None]
    return np.clip(np.floor(s / n), 0, 255).astype(np.uint8)  # Uint8ClampedArray assignment


def main():
    model, out_json, *images = sys.argv[1:]
    opts = ort.SessionOptions(); opts.intra_op_num_threads = min(4, os.cpu_count() or 1)
    t = time.perf_counter()
    sess = ort.InferenceSession(model, opts, providers=['CPUExecutionProvider'])
    load_ms = (time.perf_counter() - t) * 1000
    results = []
    for path in images:
        t0 = time.perf_counter()
        im = Image.open(path).convert('RGB'); w, h = im.size
        iw, ih = inference_size(w, h)
        small = box_resize(np.asarray(im), iw, ih)
        x = ((small.astype(np.float32) / 255 - MEAN) / STD).transpose(2, 0, 1)[None]
        t1 = time.perf_counter()
        raw = sess.run(['predicted_depth'], {'pixel_values': x})[0]
        t2 = time.perf_counter()
        raw = raw.reshape(raw.shape[-2], raw.shape[-1]).astype(np.float64)
        lo, hi = np.nanmin(raw), np.nanmax(raw)
        near = np.zeros_like(raw) if not hi > lo else np.nan_to_num((raw - lo) / (hi - lo))
        steps = 127  # levels 128
        v = np.round(np.round(np.clip(near, 0, 1) * steps) * 255 / steps).astype(np.uint8)
        out = path.rsplit('.', 1)[0] + '.depth.png'
        Image.fromarray(v, 'L').save(out, optimize=True, compress_level=9)
        t3 = time.perf_counter()
        results.append({
            'imagen': os.path.basename(path), 'mapa': os.path.basename(out),
            'imagen_px': [w, h], 'mapa_px': [int(v.shape[1]), int(v.shape[0])],
            'imagen_bytes': os.path.getsize(path), 'mapa_bytes': os.path.getsize(out),
            'inferencia_ms': round((t2 - t1) * 1000), 'total_ms': round((t3 - t0) * 1000),
        })
        print(results[-1], flush=True)
    json.dump({'modelo': os.path.basename(model), 'modelo_bytes': os.path.getsize(model),
               'carga_modelo_ms': round(load_ms), 'hilos': opts.intra_op_num_threads,
               'resultados': results}, open(out_json, 'w'), indent=2, ensure_ascii=False)


main()
