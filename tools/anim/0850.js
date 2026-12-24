const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 850, Rectangle Area II. A vertical line sweeps over overlapping rectangles, a column of counters shows which pieces of the line are covered, and each strip between two events is added to the area once. Viewers play, pause, step or scrub, switch language, change speed and try random rectangles.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 2, 4, 5], [3, 3, 7, 6], [5, 0, 8, 5], [7, 3, 10, 6]]] },
    leet: { name: ["Ví dụ của LeetCode", "LeetCode example"], input: [[[0, 0, 2, 2], [1, 0, 2, 3], [1, 0, 3, 1]]] },
    huge: { name: ["Tọa độ 10⁹", "Coordinates of 10⁹"], input: [[[0, 0, 1000000000, 1000000000]]] },
  },
  random() {
    const R = (k) => Math.floor(Math.random() * k), out = [], n = 3 + R(2);
    while (out.length < n) {
      const x = R(6), y = R(5), r = [x, y, Math.min(8, x + 2 + R(3)), Math.min(6, y + 1 + R(4))];
      if (!out.some((o) => o[0] === r[0] && o[3] === r[3])) out.push(r);
    }
    return [out];
  },
  code: [
    "ys = sorted({y for _, y1, _, y2 in rectangles for y in (y1, y2)})",
    "index = {y: i for i, y in enumerate(ys)}",
    "events = sorted(e for x1, y1, x2, y2 in rectangles",
    "                for e in ((x1, 1, y1, y2), (x2, -1, y1, y2)))",
    "cover = [0] * len(ys); covered = area = 0",
    "prev_x = events[0][0]",
    "for x, delta, y1, y2 in events:",
    "    area = (area + covered * (x - prev_x)) % MOD",
    "    prev_x = x",
    "    for i in range(index[y1], index[y2]):",
    "        cover[i] += delta",
    "    covered = sum(ys[i + 1] - ys[i] for i in range(len(ys) - 1)",
    "                  if cover[i] > 0)",
    "return area",
  ],

  record([rects]) {
    const MOD = 1000000007n, n = rects.length, steps = [], uniq = (a) => [...new Set(a)].sort((p, q) => p - q);
    const xs = uniq(rects.flatMap((r) => [r[0], r[2]])), ys = uniq(rects.flatMap((r) => [r[1], r[3]])), name = (i) => i < 26 ? String.fromCharCode(65 + i) : "#" + i;
    const num = (v) => v === 1e9 ? "10⁹" : String(v), segs = ys.length - 1, span = [xs.at(-1) - xs[0], ys.at(-1) - ys[0]];
    const at = xs.map((x) => rects.flatMap((r, i) => [...r[2] === x ? [[i, -1]] : [], ...r[0] === x ? [[i, 1]] : []]).sort((a, b) => a[1] - b[1]));

    // Independent area: count every cell of the compressed grid once.
    let truth = 0n, sum = 0n;
    const heat = [];
    for (let a = 0; a + 1 < xs.length; a++) for (let b = 0; b < segs; b++) {
      const c = rects.filter((r) => r[0] <= xs[a] && r[2] >= xs[a + 1] && r[1] <= ys[b] && r[3] >= ys[b + 1]).length;
      if (c) truth += BigInt(xs[a + 1] - xs[a]) * BigInt(ys[b + 1] - ys[b]);
      if (c > 1) heat.push([a, b, c]);
    }
    for (const [x1, y1, x2, y2] of rects) sum += BigInt(x2 - x1) * BigInt(y2 - y1);
    const big = truth >= MOD || span[0] >= 1e6, show = (v) => v === 10n ** 18n ? "10¹⁸" : String(v);

    // The sweep.
    const cover = Array(segs).fill(0), strips = [], open = new Set(), run = [];
    let covered = 0, area = 0n;
    const pieces = () => { const out = []; cover.forEach((c, i) => { if (!c) return; if (out.length && out.at(-1)[1] === ys[i]) out.at(-1)[1] = ys[i + 1]; else out.push([ys[i], ys[i + 1]]); }); return out; };
    xs.forEach((x, k) => {
      if (k) {
        const dx = x - xs[k - 1], add = BigInt(covered) * BigInt(dx), was = area;
        area = (area + add) % MOD;
        strips.push({ from: xs[k - 1], to: x, bits: pieces(), h: covered, w: dx, add: String(add) });
        const wrap = was + add >= MOD;
        run.push({ title: [`Quét tới x = ${num(x)}`, `Sweep to x = ${num(x)}`], text: covered ? [`Từ x = ${num(xs[k - 1])} đến ${num(x)}, phần bị phủ cao <b>${num(covered)}</b> suốt cả dải, dải rộng ${num(dx)}. Thêm ${num(covered)} × ${num(dx)} = <b>${show(add)}</b>.${wrap ? " Số quá lớn nên lấy phần dư khi chia cho 10⁹ + 7." : ""}`, `From x = ${num(xs[k - 1])} to ${num(x)}, the covered height is <b>${num(covered)}</b> all along a strip ${num(dx)} wide. Add ${num(covered)} × ${num(dx)} = <b>${show(add)}</b>.${wrap ? " The number is too big, so keep the remainder after dividing by 10⁹ + 7." : ""}`] : ["Khoảng này không có hình nào, nên không thêm gì.", "No rectangle lives in this gap, so nothing is added."],
          sweep: x, cover: [...cover], strips: strips.length, now: k - 1, open: [...open], ev: k - 1, lines: [6, 7, 8], calc: [{ c: "g0", t: `area = ${wrap ? "(" : ""}${was} + ${num(covered)} × ${num(dx)}${wrap ? ") mod (10⁹ + 7)" : ""} = <strong>${area}</strong>` }] });
      }
      const before = [...cover];
      for (const [i, d] of at[k]) { if (d > 0) open.add(i); else open.delete(i); for (let j = ys.indexOf(rects[i][1]); j < ys.indexOf(rects[i][3]); j++) cover[j] += d; }
      covered = cover.reduce((s, c, i) => s + (c ? ys[i + 1] - ys[i] : 0), 0);
      const plus = at[k].filter((e) => e[1] > 0).map((e) => name(e[0])).join(", "), minus = at[k].filter((e) => e[1] < 0).map((e) => name(e[0])).join(", "), s = (w) => w.includes(",") ? "" : "s";
      const vi = [minus && `${minus} kết thúc: <b>trừ 1</b> ở các đoạn ${minus.includes(",") ? "của chúng" : "của nó"}`, plus && `${plus} bắt đầu: <b>cộng 1</b> ở các đoạn ${plus.includes(",") ? "của chúng" : "của nó"}`].filter(Boolean).join(". "), en = [minus && `${minus} end${s(minus)}: <b>subtract 1</b> on ${s(minus) ? "its" : "their"} pieces`, plus && `${plus} start${s(plus)}: <b>add 1</b> on ${s(plus) ? "its" : "their"} pieces`].filter(Boolean).join(". ");
      const len = ys.map((y, i) => i < segs && cover[i] ? ys[i + 1] - y : 0).filter(Boolean);
      run.push({ title: [`x = ${num(x)}: ${[minus && "đóng " + minus, plus && "mở " + plus].filter(Boolean).join(", ")}`, `x = ${num(x)}: ${[minus && "close " + minus, plus && "open " + plus].filter(Boolean).join(", ")}`], text: [`${vi}. ${covered ? `Cộng độ dài các đoạn có số dương: covered = <b>${num(covered)}</b>.` : "Không còn đoạn nào bị phủ."}`, `${en}. ${covered ? `Add up the pieces with a positive count: covered = <b>${num(covered)}</b>.` : "No piece is covered any more."}`],
        sweep: x, cover: [...cover], strips: strips.length, open: [...open], ev: k, flip: cover.map((c, i) => c !== before[i]), lines: [9, 10, 11, 12], calc: [{ c: "g2", t: `covered = ${len.length > 1 ? len.map(num).join(" + ") + " = " : ""}<strong>${num(covered)}</strong>` }, { c: "g0", t: `area = <strong>${area}</strong>` }] });
    });
    if (area !== truth % MOD) throw new Error("the sweep differs from counting cells");

    const zero = Array(segs).fill(0), push = (part, title, text, extra = {}) => steps.push({ part, title, text, sweep: null, cover: zero, strips: 0, open: [], ev: -1, quiet: true, ...extra });
    const many = n === 1 ? ["1 hình chữ nhật", "1 rectangle"] : [`${n} hình chữ nhật`, `${n} rectangles`];

    /* 1. the problem */
    push(0, n > 1 ? ["Nhiều hình chữ nhật chồng nhau", "Rectangles that may overlap"] : ["Diện tích vùng bị phủ", "The covered area"], [`Có ${many[0]}. Mỗi hình cho bởi góc dưới trái và góc trên phải.${n > 1 ? " Chúng có thể <b>chồng lên nhau</b>." : ""}`, `There ${n > 1 ? "are" : "is"} ${many[1]}, given by the bottom left and the top right corner.${n > 1 ? " They may <b>overlap</b>." : ""}`]);
    push(0, ["Mỗi chỗ chỉ tính một lần", "Count every place once"], [`Hỏi diện tích phần được phủ, chỗ bị phủ nhiều lớp cũng chỉ tính <b>một lần</b>. Ở đây là <b>${show(truth)}</b>${truth >= MOD ? `, và đề yêu cầu lấy dư cho 10⁹ + 7: <b>${truth % MOD}</b>` : ""}.`, `Find the covered area. A place under several layers still counts <b>once</b>. Here it is <b>${show(truth)}</b>${truth >= MOD ? `, and the task wants the remainder modulo 10⁹ + 7: <b>${truth % MOD}</b>` : ""}.`], { all: true });

    /* 2. the trap */
    push(1, ["Cộng hết các diện tích?", "Just add all the areas?"], sum > truth ? [`Cộng lại được ${show(sum)}, nhưng đáp án là ${show(truth)}. Các vùng đỏ bị phủ nhiều lớp nên bị <b>tính thừa ${show(sum - truth)}</b>.`, `The sum is ${show(sum)}, but the answer is ${show(truth)}. The red parts lie under several layers and are <b>overcounted by ${show(sum - truth)}</b>.`] : ["Ở ví dụ này không hình nào chồng nhau nên cộng vẫn đúng. Nhưng chỉ cần <b>hai hình đè lên nhau</b> là phần chung bị tính hai lần.", "Nothing overlaps in this example, so the sum is right. But as soon as <b>two rectangles overlap</b>, the shared part is counted twice."], { heat: true });
    push(1, ["Đếm từng ô vuông nhỏ?", "Count every unit square?"], [`Đánh dấu từng ô 1 × 1 thì không bị trùng.${big ? "" : ` Ở đây chỉ phải xét ${span[0]} × ${span[1]} = ${span[0] * span[1]} ô.`} Nhưng tọa độ có thể tới 10⁹, tức là tới <b>10¹⁸ ô</b>: không thể đếm nổi.`, `Marking each 1 × 1 square avoids double counting.${big ? "" : ` Here that is only ${span[0]} × ${span[1]} = ${span[0] * span[1]} squares.`} But coordinates go up to 10⁹, so up to <b>10¹⁸ squares</b>: impossible to count.`], { all: true, grid: !big });

    /* 3. the solution */
    const wide = strips.map((s, i) => [s.h ? s.w * s.bits.length + s.h / 1e10 : -1, i]).sort((a, b) => b[0] - a[0])[0]?.[1] ?? 0, band = strips[wide];
    push(2, ["Chìa khóa: cắt thành các dải đứng", "The key: cut into vertical strips"], band ? [`Mặt cắt chỉ thay đổi ở nơi có hình <b>bắt đầu hoặc kết thúc</b>. Giữa x = ${num(band.from)} và ${num(band.to)} không có gì đổi, nên cả dải chỉ là <b>chiều cao bị phủ × chiều rộng</b>.`, `The cross-section changes only where a rectangle <b>starts or ends</b>. Between x = ${num(band.from)} and ${num(band.to)} nothing changes, so the strip is simply <b>covered height × width</b>.`] : ["Mặt cắt chỉ thay đổi ở nơi có hình bắt đầu hoặc kết thúc.", "The cross-section changes only where a rectangle starts or ends."], { band: wide, cuts: true });
    push(2, ["Cắt trục y thành các đoạn", "Cut the y axis into pieces"], [`Các mép trên và dưới chia trục y thành ${segs} đoạn. Mỗi đoạn có một ô <b>cover</b>: bao nhiêu hình đang phủ nó. Tọa độ lớn đến mấy cũng chỉ có tối đa 2n − 1 đoạn.`, `The top and bottom edges split the y axis into ${segs} piece${segs === 1 ? "" : "s"}. Each has a <b>cover</b> counter: how many rectangles lie over it. However big the coordinates, there are at most 2n − 1 pieces.`], { rows: true, quiet: false, lines: [0, 1, 4] });
    push(2, ["Danh sách sự kiện theo x", "Events in order of x"], ["Mỗi hình có hai sự kiện: <b>+ khi bắt đầu</b> và <b>− khi kết thúc</b>. Chúng được ghi dưới trục x. Đường quét chỉ cần dừng ở những chỗ này.", "Each rectangle makes two events: <b>+ where it starts</b> and <b>− where it ends</b>. They are written under the x axis. The sweep line needs to stop only there."], { quiet: false, events: true, lines: [2, 3, 5] });
    for (const r of run) push(2, r.title, r.text, { ...r, quiet: false });

    /* 4. the result */
    const end = { strips: strips.length, ev: xs.length };
    push(3, [`Diện tích: ${area}`, `Area: ${area}`], truth >= MOD ? [`Diện tích thật là ${show(truth)}, đề yêu cầu phần dư khi chia cho 10⁹ + 7: <b>${area}</b>.`, `The true area is ${show(truth)}; the task asks for the remainder modulo 10⁹ + 7: <b>${area}</b>.`] : [`Cộng các dải: ${strips.filter((s) => s.add !== "0").map((s) => s.add).join(" + ") || "0"} = <b>${area}</b>. Không chỗ nào bị tính hai lần. Đề yêu cầu lấy dư cho 10⁹ + 7 khi số lớn.`, `Add the strips: ${strips.filter((s) => s.add !== "0").map((s) => s.add).join(" + ") || "0"} = <b>${area}</b>. No place was counted twice. For big numbers the task wants it modulo 10⁹ + 7.`], { ...end, lines: [13] });
    push(3, ["Chi phí", "Cost"], ["Có 2n sự kiện, mỗi sự kiện cập nhật và cộng lại O(n) đoạn: thời gian <b>O(n²)</b>, bộ nhớ O(n). Với 200 hình là khoảng 160.000 phép tính, dù tọa độ lớn đến 10⁹.", "There are 2n events, each updating and summing O(n) pieces: <b>O(n²)</b> time, O(n) memory. For 200 rectangles that is about 160,000 operations, even with coordinates of 10⁹."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Bài hình học có nhiều hình chồng nhau: <b>quét một đường</b>, chỉ dừng ở các sự kiện, và <b>nén tọa độ</b> để không phụ thuộc vào độ lớn của số.", "For many overlapping shapes: <b>sweep a line</b>, stop only at events, and <b>compress the coordinates</b> so that their size no longer matters."], end);
    return { answer: Number(area), steps, rects, xs, ys, strips, heat, at, name, num };
  },

  draw(st, g, { rects, xs, ys, strips, heat, at, name, num }) {
    const { W } = g, side = W >= 900, mid = W >= 640, sx = xs.at(-1) - xs[0], sy = ys.at(-1) - ys[0], fs = mid ? 16 : 14;
    const padL = mid ? 44 : 28, colW = mid ? 56 : 38, lenW = mid ? 54 : 30, gap = mid ? 34 : 16, logW = side ? 270 : 0, room = W - padL - colW - lenW - gap - logW - (side ? 50 : 6);
    const sc = Math.min(room / sx, (mid ? 270 : 192) / sy), pw = sx * sc, ph = sy * sc, total = padL + pw + gap + colW + lenW + (side ? 50 + logW : 0), left = (W - total) / 2 + padL, top = 30;
    const X = (x) => left + (x - xs[0]) * sc, Y = (y) => top + (ys.at(-1) - y) * sc;
    const area = (key, x1, y1, x2, y2, o) => g.box(key, (X(x1) + X(x2)) / 2, (Y(y1) + Y(y2)) / 2, X(x2) - X(x1), Y(y1) - Y(y2), { r: 0, ...o });

    // Counted strips under everything, then the outlines.
    const stripsUpTo = st.all ? strips.length : st.strips;
    strips.forEach((s, k) => {
      if (k >= stripsUpTo) return;
      const now = st.now === k;
      s.bits.forEach(([a, b], i) => area(`st${k}_${i}`, s.from, a, s.to, b, { c: now ? "red" : "g0", fill: "tint", edge: st.all ? 0 : 1, layer: 0 }));
      if (!st.all && s.h) g.text("sa" + k, (X(s.from) + X(s.to)) / 2, 14, s.add === "1000000000000000000" ? "+10¹⁸" : "+" + s.add, { size: fs, c: now ? "red" : "g0", bold: true });
    });
    if (st.band !== undefined && strips[st.band]) { const s = strips[st.band]; s.bits.forEach(([a, b], i) => area("bd" + i, s.from, a, s.to, b, { c: "red", fill: "tint", edge: 0, layer: 0 })); g.text("bdt", (X(s.from) + X(s.to)) / 2, 14, ["không đổi", "no change"], { c: "red", bold: true, size: 14 }); }
    if (st.heat) heat.forEach(([a, b, c]) => area(`h${a}_${b}`, xs[a], ys[b], xs[a + 1], ys[b + 1], { t: "×" + c, c: "red", fill: "tint", edge: 0, size: 14, bold: true }));
    if (st.grid) { for (let x = xs[0]; x <= xs.at(-1); x++) g.line("gx" + x, X(x), top, X(x), top + ph, { c: "soft", w: 1 }); for (let y = ys[0]; y <= ys.at(-1); y++) g.line("gy" + y, left, Y(y), left + pw, Y(y), { c: "soft", w: 1 }); }
    if (st.cuts) xs.forEach((x, k) => g.line("cx" + k, X(x), top - 4, X(x), top + ph, { c: "red", w: 2, dash: true, layer: 1 }));
    if (!st.quiet) ys.forEach((y, k) => g.line("cy" + k, left, Y(y), left + pw + gap, Y(y), { c: st.rows ? "red" : "line", w: st.rows ? 2 : 1.5, dash: true }));
    rects.forEach(([x1, y1, x2, y2], i) => {
      const on = st.open.includes(i);
      area("r" + i, x1, y1, x2, y2, { c: on ? "g1" : "ink", fill: "none", on, edge: 1.5 });
      if (!st.heat) g.text("n" + i, X(x1) + Math.min(14, (x2 - x1) * sc / 2), Y(y2) + Math.min(14, (y2 - y1) * sc / 2), name(i), { size: fs, c: on ? "g1" : "ink", bold: true });
    });

    // Axes: values, and the events under x.
    g.line("ax", left - 6, top + ph, left + pw + 6, top + ph, { c: "soft", w: 1.5 });
    ys.forEach((y, k) => g.text("y" + k, left - 10, Y(y), num(y), { a: "end", size: 14, c: st.rows ? "red" : "soft" }));
    const low = top + ph + 16, eh = mid ? 21 : 18;
    xs.forEach((x, k) => {
      const now = st.sweep === x, past = k <= st.ev;
      g.text("x" + k, X(x), low, num(x), { size: 14, c: now || st.cuts ? "red" : "soft", bold: now });
      if (st.part > 1 && !st.cuts && !st.rows) at[k].forEach(([i, d], j) => g.text(`e${k}_${j}`, X(x), low + (j + 1) * eh, (d > 0 ? "+" : "−") + name(i), { size: fs, c: now && past || st.events ? "red" : past ? "soft" : "ink", bold: true, dim: past && !now && .5 }));
    });
    g.text("xl", left - 18, low, "x", { a: "end", size: 14 });

    // The sweep line with its covered part, and the counters beside the picture.
    if (st.sweep !== null) {
      g.line("sw", X(st.sweep), top - 6, X(st.sweep), top + ph + 5, { c: "red", w: 3, layer: 2 });
      st.cover.forEach((c, i) => { if (c && st.now === undefined) g.line("sc" + i, X(st.sweep), Y(ys[i]) - 2, X(st.sweep), Y(ys[i + 1]) + 2, { c: "g2", w: 9, layer: 2 }); });
    }
    const cx = left + pw + gap + colW / 2, lx = left + pw + gap + colW + lenW / 2, off = st.quiet && .35;
    g.text("ch", cx, 14, "cover", { size: 14, c: "ink", dim: off });
    g.text("lh", lx + (mid ? 0 : 3), 14, ["dài", "len"], { size: 14, dim: off });
    st.cover.forEach((c, i) => {
      const h = Y(ys[i]) - Y(ys[i + 1]), y = (Y(ys[i]) + Y(ys[i + 1])) / 2, flip = st.flip?.[i];
      g.box("c" + i, cx, y, colW - 4, h - 3, { t: st.quiet ? "" : String(c), size: mid ? 18 : 15, c: flip ? "red" : c ? "g2" : "line", on: flip, fill: c ? "tint" : "pane", bold: c > 0, r: 4, dim: off });
      g.text("l" + i, lx + (mid ? 0 : 3), y, num(ys[i + 1] - ys[i]), { size: fs, c: c ? "g2" : "soft", bold: c > 0, dim: off });
    });

    // On a wide screen: the strips written out.
    if (side) {
      const tx = left + pw + gap + colW + lenW + 50, rh = Math.min(28, (ph + 40) / Math.max(1, strips.length));
      g.text("lt", tx, 14, ["Các dải: cao × rộng", "Strips: height × width"], { a: "start", size: 15, dim: st.strips ? 0 : off });
      strips.forEach((s, k) => { const now = st.now === k, in_ = k < st.strips; g.text("lr" + k, tx, top + 14 + k * rh, `x ${num(s.from)} → ${num(s.to)}:  ${in_ ? `${num(s.h)} × ${num(s.w)} = ${s.add === "1000000000000000000" ? "10¹⁸" : s.add}` : "?"}`, { a: "start", size: 16, c: now ? "red" : in_ ? "ink" : "soft", bold: now, dim: st.strips ? 0 : off }); });
    }
    g.text("floor", 0, low + Math.max(...at.map((a) => a.length)) * eh, "");
  },
};
