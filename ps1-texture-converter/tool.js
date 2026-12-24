/* PS1 texture converter and VRAM planner. Runs in the browser; no image leaves the device. CC0. */
(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };

  /* ---------- 1. Texture converter ---------- */
  var src = null;            // HTMLImageElement or canvas with the source picture
  var result = null;         // {w, h, idx: Uint8Array|null, rgb: Uint8ClampedArray, pal: [[r,g,b]...]|null, bpp}
  var BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

  function to5(v) { return Math.min(31, Math.max(0, Math.round(v / 255 * 31))); }
  function from5(v) { return Math.round(v * 255 / 31); }

  function sourcePixels(w, h, fit) {
    var c = document.createElement("canvas");
    c.width = w; c.height = h;
    var g = c.getContext("2d");
    g.imageSmoothingEnabled = true;
    g.imageSmoothingQuality = "high";
    var sw = src.naturalWidth || src.width, sh = src.naturalHeight || src.height;
    if (fit === "crop") {
      var s = Math.max(w / sw, h / sh), cw = w / s, ch = h / s;
      g.drawImage(src, (sw - cw) / 2, (sh - ch) / 2, cw, ch, 0, 0, w, h);
    } else {
      g.drawImage(src, 0, 0, sw, sh, 0, 0, w, h);
    }
    return g.getImageData(0, 0, w, h).data;
  }

  /* Median cut on 15-bit colours, so every palette entry can be stored by the PS1 as it is. */
  function medianCut(px, n) {
    var hist = new Map(), i, k;
    for (i = 0; i < px.length; i += 4) {
      if (px[i + 3] < 128) continue;
      k = (to5(px[i]) << 10) | (to5(px[i + 1]) << 5) | to5(px[i + 2]);
      hist.set(k, (hist.get(k) || 0) + 1);
    }
    var cols = [];
    hist.forEach(function (cnt, key) { cols.push([(key >> 10) & 31, (key >> 5) & 31, key & 31, cnt]); });
    if (cols.length === 0) cols.push([0, 0, 0, 1]);
    var boxes = [cols];
    while (boxes.length < n) {
      var best = -1, bestRange = 0, bestAxis = 0;
      for (i = 0; i < boxes.length; i++) {
        if (boxes[i].length < 2) continue;
        for (var a = 0; a < 3; a++) {
          var lo = 99, hi = -1;
          for (var j = 0; j < boxes[i].length; j++) { var v = boxes[i][j][a]; if (v < lo) lo = v; if (v > hi) hi = v; }
          if (hi - lo > bestRange) { bestRange = hi - lo; best = i; bestAxis = a; }
        }
      }
      if (best < 0) break;
      var box = boxes[best].sort(function (p, q) { return p[bestAxis] - q[bestAxis]; });
      var total = 0, half = 0, cut = 0;
      for (i = 0; i < box.length; i++) total += box[i][3];
      for (i = 0; i < box.length - 1; i++) { half += box[i][3]; if (half >= total / 2) break; }
      cut = Math.min(Math.max(1, i + 1), box.length - 1);
      boxes.splice(best, 1, box.slice(0, cut), box.slice(cut));
    }
    return boxes.map(function (b) {
      var r = 0, g = 0, bl = 0, t = 0;
      b.forEach(function (c) { r += c[0] * c[3]; g += c[1] * c[3]; bl += c[2] * c[3]; t += c[3]; });
      return [from5(Math.round(r / t)), from5(Math.round(g / t)), from5(Math.round(bl / t))];
    });
  }

  function nearest(pal, r, g, b) {
    var bi = 0, bd = 1e9;
    for (var i = 0; i < pal.length; i++) {
      var dr = pal[i][0] - r, dg = pal[i][1] - g, db = pal[i][2] - b;
      var d = dr * dr * 3 + dg * dg * 4 + db * db * 2;
      if (d < bd) { bd = d; bi = i; }
    }
    return bi;
  }

  function convert() {
    if (!src) return;
    var w = +$("tw").value, h = +$("th").value, mode = $("mode").value;
    var dither = $("dither").checked, liftBlack = $("black").checked, keepAlpha = $("alpha").checked;
    var px = sourcePixels(w, h, $("fit").value);
    var n = w * h, rgb = new Uint8ClampedArray(n * 4), idx = null, pal = null, i, x, y;
    /* Transparent texels: alpha below 128 becomes colour 0000h, which the PS1 does not draw. */
    var clear = new Uint8Array(n), nClear = 0;
    if (keepAlpha) for (i = 0; i < n; i++) if (px[i * 4 + 3] < 128) { clear[i] = 1; nClear++; }
    var reserve = nClear > 0 && mode !== "15";
    var spread = mode === "4" ? 28 : mode === "8" ? 10 : 8;
    if (mode === "15") {
      for (i = 0; i < n; i++) {
        x = i % w; y = (i / w) | 0;
        var t = dither ? (BAYER[(y & 3) * 4 + (x & 3)] / 16 - 0.5) * spread : 0;
        for (var c = 0; c < 3; c++) rgb[i * 4 + c] = from5(to5(px[i * 4 + c] + t));
        rgb[i * 4 + 3] = 255;
      }
    } else {
      var size = mode === "4" ? 16 : 256;
      pal = medianCut(px, reserve ? size - 1 : size);
      idx = new Uint8Array(n);
      for (i = 0; i < n; i++) {
        x = i % w; y = (i / w) | 0;
        var d = dither ? (BAYER[(y & 3) * 4 + (x & 3)] / 16 - 0.5) * spread : 0;
        idx[i] = nearest(pal, px[i * 4] + d, px[i * 4 + 1] + d, px[i * 4 + 2] + d) + (reserve ? 1 : 0);
      }
    }
    if (liftBlack) {
      /* Texture colour 0000h is not drawn by the PS1, so pure black becomes the darkest stored blue. */
      var fix = function (p) { if (p[0] === 0 && p[1] === 0 && p[2] === 0) { p[2] = from5(1); } };
      if (pal) pal.forEach(fix);
      else for (i = 0; i < n; i++) { var q = [rgb[i * 4], rgb[i * 4 + 1], rgb[i * 4 + 2]]; fix(q); rgb[i * 4 + 2] = q[2]; }
    }
    if (reserve) { pal.unshift([0, 0, 0]); for (i = 0; i < n; i++) if (clear[i]) idx[i] = 0; }
    if (pal) {
      for (i = 0; i < n; i++) { var p = pal[idx[i]]; rgb[i * 4] = p[0]; rgb[i * 4 + 1] = p[1]; rgb[i * 4 + 2] = p[2]; rgb[i * 4 + 3] = reserve && idx[i] === 0 ? 0 : 255; }
    } else if (nClear) {
      for (i = 0; i < n; i++) if (clear[i]) { rgb[i * 4] = rgb[i * 4 + 1] = rgb[i * 4 + 2] = 0; rgb[i * 4 + 3] = 0; }
    }
    result = { w: w, h: h, idx: idx, rgb: rgb, pal: pal, bpp: +mode === 15 ? 16 : +mode, clear: nClear, reserve: reserve };
    draw();
  }

  function draw() {
    var r = result, cv = $("out");
    cv.width = r.w; cv.height = r.h;
    cv.getContext("2d").putImageData(new ImageData(r.rgb, r.w, r.h), 0, 0);
    var used = new Set();
    for (var i = 0; i < r.w * r.h; i++) if (r.rgb[i * 4 + 3]) used.add((r.rgb[i * 4] << 16) | (r.rgb[i * 4 + 1] << 8) | r.rgb[i * 4 + 2]);
    var texBytes = r.w * r.h * r.bpp / 8;
    var clutBytes = r.bpp === 4 ? 32 : r.bpp === 8 ? 512 : 0;
    var hw = r.w * r.bpp / 16;
    var area = hw * r.h + clutBytes / 2;
    var lines = [
      ["Size", r.w + " x " + r.h + " texels"],
      ["Colour mode", r.bpp === 16 ? "15-bit direct, no palette" : r.bpp + "-bit, palette of " + (r.bpp === 4 ? 16 : 256) + " colours"],
      ["Colours in the result", String(used.size) + (r.clear ? ", plus " + r.clear + " transparent texels (colour 0000h" + (r.reserve ? ", palette entry 0" : "") + ")" : "")],
      ["Texture data", fmtBytes(texBytes)],
      ["Palette (CLUT)", clutBytes ? fmtBytes(clutBytes) + " (" + (r.bpp === 4 ? "16" : "256") + " x 1 halfwords)" : "none"],
      ["Space in VRAM", hw + " x " + r.h + " halfwords" + (clutBytes ? " plus the palette" : "")],
      ["Share of the 1 MB VRAM", (area / (1024 * 512) * 100).toFixed(2) + " %"]
    ];
    $("stats").innerHTML = lines.map(function (l) { return "<tr><th scope=\"row\">" + l[0] + "</th><td>" + l[1] + "</td></tr>"; }).join("");
    var sw = $("swatches");
    sw.innerHTML = "";
    if (r.pal) {
      r.pal.forEach(function (p) {
        var s = document.createElement("span");
        s.style.background = "rgb(" + p.join(",") + ")";
        s.title = "rgb(" + p.join(", ") + ")";
        sw.appendChild(s);
      });
    }
    var usedIdx = 0;
    if (r.pal) { var seen = new Uint8Array(r.pal.length); for (var k = 0; k < r.w * r.h; k++) seen[r.idx[k]] = 1; seen.forEach(function (v) { usedIdx += v; }); }
    $("palnote").textContent = r.pal ? "The palette made for this image has " + r.pal.length + " entries" + (r.pal.length < (r.bpp === 4 ? 16 : 256) ? " (the PNG fills it up to " + (r.bpp === 4 ? 16 : 256) + " with black)" : "") + "; the texture uses " + usedIdx + " of them. Each is a 15-bit value the PS1 can store" + (r.reserve ? "; the first is the transparent colour 0000h" : "") + ":" : "";
    $("dl").disabled = false;
    addRowFromResult(false);
  }

  function fmtBytes(b) { return b >= 1024 ? (b / 1024).toFixed(b % 1024 ? 1 : 0) + " KB (" + b.toLocaleString("en-US") + " bytes)" : b + " bytes"; }

  /* ---------- PNG writer: indexed PNG for palette modes, so the file really holds 16 or 256 colours ---------- */
  var CRC = (function () { var t = new Uint32Array(256); for (var n = 0; n < 256; n++) { var c = n; for (var k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
  function crc(buf) { var c = 0xffffffff; for (var i = 0; i < buf.length; i++) c = CRC[(c ^ buf[i]) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; }
  function chunk(type, data) {
    var out = new Uint8Array(12 + data.length), dv = new DataView(out.buffer);
    dv.setUint32(0, data.length);
    for (var i = 0; i < 4; i++) out[4 + i] = type.charCodeAt(i);
    out.set(data, 8);
    dv.setUint32(8 + data.length, crc(out.subarray(4, 8 + data.length)));
    return out;
  }
  async function zlib(raw) {
    var s = new Blob([raw]).stream().pipeThrough(new CompressionStream("deflate"));
    return new Uint8Array(await new Response(s).arrayBuffer());
  }
  async function pngIndexed(r) {
    var bits = r.bpp === 4 ? 4 : 8, rowLen = Math.ceil(r.w * bits / 8);
    var raw = new Uint8Array((rowLen + 1) * r.h);
    for (var y = 0; y < r.h; y++) {
      raw[y * (rowLen + 1)] = 0;
      for (var x = 0; x < r.w; x++) {
        var v = r.idx[y * r.w + x], o = y * (rowLen + 1) + 1;
        if (bits === 8) raw[o + x] = v;
        else raw[o + (x >> 1)] |= x & 1 ? v : v << 4;
      }
    }
    var ihdr = new Uint8Array(13), dv = new DataView(ihdr.buffer);
    dv.setUint32(0, r.w); dv.setUint32(4, r.h); ihdr[8] = bits; ihdr[9] = 3;
    /* The palette is padded to the full 16 or 256 entries, the size the PS1 stores. */
    var plte = new Uint8Array((bits === 4 ? 16 : 256) * 3);
    r.pal.forEach(function (p, i) { plte.set(p, i * 3); });
    var parts = [new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10]), chunk("IHDR", ihdr), chunk("PLTE", plte)];
    if (r.reserve) parts.push(chunk("tRNS", new Uint8Array([0])));
    parts.push(chunk("IDAT", await zlib(raw)), chunk("IEND", new Uint8Array(0)));
    return new Blob(parts, { type: "image/png" });
  }
  async function download() {
    if (!result) return;
    var name = "texture_" + result.w + "x" + result.h + "_" + (result.bpp === 16 ? "15bit" : result.bpp + "bit") + ".png";
    var blob;
    if (result.pal && window.CompressionStream) blob = await pngIndexed(result);
    else blob = await new Promise(function (res) { $("out").toBlob(res, "image/png"); });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
  }

  function loadFile(f) {
    if (!f) return;
    if (f.type && !/^image\//.test(f.type)) { $("srcname").textContent = f.name + " is not an image"; return; }
    var img = new Image();
    img.onload = function () { src = img; $("srcname").textContent = f.name + ", " + img.naturalWidth + " x " + img.naturalHeight + " px"; convert(); };
    img.onerror = function () { $("srcname").textContent = "this browser cannot open " + f.name + "; try a PNG or JPG"; };
    img.src = URL.createObjectURL(f);
  }
  function loadSample() {
    var img = new Image();
    img.onload = function () { src = img; $("srcname").textContent = "sample brick texture, 256 x 256 px (CC0)"; convert(); };
    img.src = "sample-brick-256.png";
  }

  /* ---------- 2. VRAM planner ---------- */
  var rows = [];
  function addRow(count, w, h, bpp) {
    rows.push({ count: count, w: w, h: h, bpp: bpp });
    renderRows(); plan();
  }
  function addRowFromResult(force) {
    if (!force) return;
    addRow(1, result.w, result.h, result.bpp);
    $("addmsg").textContent = "Added one " + result.w + " x " + result.h + " " + (result.bpp === 16 ? "15-bit" : result.bpp + "-bit") + " texture as row " + rows.length + " of the plan below.";
  }
  function opt(vals, cur, label) {
    return vals.map(function (v) { return "<option value=\"" + v + "\"" + (v === cur ? " selected" : "") + ">" + (label ? label(v) : v) + "</option>"; }).join("");
  }
  function renderRows() {
    var sizes = [8, 16, 32, 64, 128, 256];
    $("rows").innerHTML = rows.map(function (r, i) {
      return "<tr><td><label class=\"vh\" for=\"c" + i + "\">Count</label><input id=\"c" + i + "\" type=\"number\" min=\"0\" max=\"999\" value=\"" + r.count + "\" data-i=\"" + i + "\" data-k=\"count\"></td>" +
        "<td><label class=\"vh\" for=\"w" + i + "\">Width</label><select id=\"w" + i + "\" data-i=\"" + i + "\" data-k=\"w\">" + opt(sizes, r.w) + "</select></td>" +
        "<td><label class=\"vh\" for=\"h" + i + "\">Height</label><select id=\"h" + i + "\" data-i=\"" + i + "\" data-k=\"h\">" + opt(sizes, r.h) + "</select></td>" +
        "<td><label class=\"vh\" for=\"b" + i + "\">Colours</label><select id=\"b" + i + "\" data-i=\"" + i + "\" data-k=\"bpp\">" + opt([4, 8, 16], r.bpp, function (v) { return v === 16 ? "15-bit" : v + "-bit"; }) + "</select></td>" +
        "<td><button type=\"button\" data-del=\"" + i + "\" aria-label=\"Remove row " + (i + 1) + "\">&times;</button></td></tr>";
    }).join("");
  }
  function plan() {
    var fw = +$("fbw").value, fh = +$("fbh").value, depth = +$("fbd").value, nb = +$("fbn").value;
    var fbHw = Math.ceil(fw * (depth === 24 ? 1.5 : 1));
    var used = []; // occupied rectangles in halfwords: {x,y,w,h,kind}
    var msgs = [];
    if (depth === 24) msgs.push("In 24-bit mode the PS1 can only show pictures copied into VRAM, such as video frames; it cannot draw polygons into it, so a 3D game uses 15-bit buffers.");
    if (fh * nb > 512) msgs.push("Two " + fw + " x " + fh + " buffers need " + fh * nb + " lines; the 1 MB VRAM has 512. Use one buffer or a lower height.");
    for (var b = 0; b < nb && (b + 1) * fh <= 512; b++) used.push({ x: 0, y: b * fh, w: fbHw, h: fh, kind: "fb" });
    var list = [];
    rows.forEach(function (r) { for (var k = 0; k < r.count; k++) list.push(r); });
    list.sort(function (a, b) { return b.h - a.h || (b.w * b.bpp) - (a.w * a.bpp); });
    var placed = 0, failed = 0, placedPal = [];
    var occ = new Uint8Array(1024 * 512);
    used.forEach(function (u) { mark(occ, u); });
    list.forEach(function (t) {
      var w = t.w * t.bpp / 16, h = t.h, spot = findSpot(occ, w, h);
      if (spot) { var u = { x: spot[0], y: spot[1], w: w, h: h, kind: "tex" + t.bpp }; mark(occ, u); used.push(u); placed++; if (t.bpp < 16) placedPal.push(t); }
      else failed++;
    });
    /* palettes: one per paletted texture, 16 or 256 halfwords wide, 1 line high, X on a multiple of 16 */
    var clutFail = 0;
    placedPal.forEach(function (t) {
      var w = t.bpp === 4 ? 16 : 256, s = findClut(occ, w);
      if (s) { var u = { x: s[0], y: s[1], w: w, h: 1, kind: "clut" }; mark(occ, u); used.push(u); } else clutFail++;
    });
    var free = 0; for (var i = 0; i < occ.length; i++) if (!occ[i]) free++;
    var total = list.length;
    $("planres").innerHTML =
      "<tr><th scope=\"row\">Frame buffers</th><td>" + Math.min(nb, Math.floor(512 / fh)) + " x " + fw + " x " + fh + " at " + (depth === 24 ? "24" : "15") + "-bit = " + fmtBytes(fbHw * fh * 2 * Math.min(nb, Math.floor(512 / fh))) + "</td></tr>" +
      "<tr><th scope=\"row\">Textures placed</th><td>" + placed + " of " + total + (failed ? " (" + failed + " do not fit)" : "") + "</td></tr>" +
      "<tr><th scope=\"row\">Palettes placed</th><td>" + (placedPal.length - clutFail) + " of " + placedPal.length + " needed by the placed textures" + (clutFail ? " (" + clutFail + " do not fit)" : "") + "</td></tr>" +
      "<tr><th scope=\"row\">Free VRAM left</th><td>" + fmtBytes(free * 2) + " (" + (free / (1024 * 512) * 100).toFixed(1) + " %)</td></tr>";
    $("planmsg").textContent = msgs.join(" ") + (failed ? " Some textures do not fit: lower their size or colour depth." : "") + (clutFail ? " Some palettes do not fit." : "");
    drawMap(used, fbHw);
  }
  function mark(occ, u) { for (var y = u.y; y < u.y + u.h; y++) occ.fill(1, y * 1024 + u.x, y * 1024 + u.x + u.w); }
  function freeRect(occ, x, y, w, h) {
    if (x + w > 1024 || y + h > 512) return false;
    for (var yy = y; yy < y + h; yy++) for (var xx = x; xx < x + w; xx++) if (occ[yy * 1024 + xx]) return false;
    return true;
  }
  /* A texture must sit inside one texture page: pages start on X multiples of 64 halfwords and Y 0 or 256,
     and a page is 256 texels wide (64 halfwords at 4-bit, 128 at 8-bit, 256 at 15-bit). Keeping small
     textures inside one 64-halfword column and wide ones on a 64 boundary satisfies that. */
  function findSpot(occ, w, h) {
    var step = 4;
    for (var band = 0; band < 2; band++) {
      for (var y = band * 256; y + h <= band * 256 + 256; y += step) {
        for (var x = 0; x + w <= 1024; x += w >= 64 ? 64 : step) {
          if (w < 64 && Math.floor(x / 64) !== Math.floor((x + w - 1) / 64)) continue;
          if (freeRect(occ, x, y, w, h)) return [x, y];
        }
      }
    }
    return null;
  }
  function findClut(occ, w) {
    for (var y = 511; y >= 0; y--) for (var x = 0; x + w <= 1024; x += 16) if (freeRect(occ, x, y, w, 1)) return [x, y];
    return null;
  }
  function drawMap(used, fbHw) {
    var cv = $("map"), g = cv.getContext("2d");
    var dark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    g.fillStyle = dark ? "#22262d" : "#eef1f5"; g.fillRect(0, 0, 1024, 512);
    var col = { fb: "#6b7a90", tex4: "#2f8f5b", tex8: "#c58a1a", tex16: "#b5473a", clut: "#7a3fb5" };
    used.forEach(function (u) { g.fillStyle = col[u.kind]; g.fillRect(u.x, u.kind === "clut" ? Math.max(0, u.y - 2) : u.y, u.w, u.kind === "clut" ? 3 : u.h); g.strokeStyle = dark ? "#14171c" : "#ffffff"; g.lineWidth = 1; if (u.kind !== "clut") g.strokeRect(u.x + 0.5, u.y + 0.5, u.w - 1, u.h - 1); });
    g.strokeStyle = dark ? "#5b6472" : "#9aa3b2"; g.setLineDash([4, 4]); g.lineWidth = 1;
    for (var x = 64; x < 1024; x += 64) { g.beginPath(); g.moveTo(x + 0.5, 0); g.lineTo(x + 0.5, 512); g.stroke(); }
    g.beginPath(); g.moveTo(0, 256.5); g.lineTo(1024, 256.5); g.stroke(); g.setLineDash([]);
  }

  function init() {
    ["tw", "th", "mode", "fit"].forEach(function (id) { $(id).addEventListener("change", convert); });
    ["dither", "black", "alpha"].forEach(function (id) { $(id).addEventListener("change", convert); });
    $("file").addEventListener("change", function (e) { loadFile(e.target.files[0]); });
    $("sample").addEventListener("click", loadSample);
    $("dl").addEventListener("click", download);
    $("addres").addEventListener("click", function () { if (result) addRowFromResult(true); });
    $("addrow").addEventListener("click", function () { addRow(1, 64, 64, 4); });
    ["fbw", "fbh", "fbd", "fbn"].forEach(function (id) { $(id).addEventListener("change", plan); });
    $("rows").addEventListener("change", function (e) {
      var i = e.target.getAttribute("data-i"), k = e.target.getAttribute("data-k");
      if (i === null) return;
      var v = Math.max(0, Math.min(999, parseInt(e.target.value, 10) || 0));
      rows[+i][k] = v; plan();
    });
    $("rows").addEventListener("click", function (e) {
      var d = e.target.getAttribute("data-del");
      if (d !== null) { rows.splice(+d, 1); renderRows(); plan(); }
    });
    var drop = $("drop");
    drop.addEventListener("dragover", function (e) { e.preventDefault(); });
    drop.addEventListener("drop", function (e) { e.preventDefault(); loadFile(e.dataTransfer.files[0]); });
    rows = [{ count: 20, w: 64, h: 64, bpp: 4 }, { count: 6, w: 128, h: 128, bpp: 8 }, { count: 2, w: 256, h: 256, bpp: 4 }];
    renderRows(); plan(); loadSample();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
