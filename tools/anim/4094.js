const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4094, Count Frequency Staircase Subarrays I. A subarray is a staircase when its first new value occurs once, the second twice, the third three times. Fix the left end, stretch the right end, and only one step of the staircase changes each time. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, 8, 8, 2, 2, 2]] },
    ex1: { name: ["Đan xen", "Mixed order"], input: [[2, 3, 4, 4, 3, 4]] },
    ex2: { name: ["Quá tay", "One too many"], input: [[6, 9, 9, 9, 6]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const a = [], v = [1, 2, 3, 4].sort(() => Math.random() - .5); while (a.length < 4) for (let k = 0; k < 3; k++) for (let q = 0; q < k + 1; q++) a.push(r(0, 9) ? v[k] : v[r(0, 3)]); return [a.slice(0, r(4, 6))];
  },
  code: [
    ["với mỗi đầu trái:", "for each left end:"],
    ["    đếm = {}, hạng = {}, đúng = 0", "    count = {}, rank = {}, good = 0"],
    ["    kéo đầu phải thêm một số v:", "    stretch the right end by one number v:"],
    ["        v mới gặp: hạng[v] = số giá trị đã gặp + 1", "        v is new: rank[v] = distinct values so far + 1"],
    ["        nếu đếm[v] = hạng[v]: đúng −= 1", "        if count[v] = rank[v]: good −= 1"],
    ["        đếm[v] += 1; nếu đếm[v] = hạng[v]: đúng += 1", "        count[v] += 1; if count[v] = rank[v]: good += 1"],
    ["        nếu đúng = số giá trị khác nhau: kết quả += 1", "        if good = number of distinct values: result += 1"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, runs = []; let answer = 0; for (let l = 0; l < n; l++) { const C = {}, R = []; let good = 0, hit = 0; const w = []; for (let r = l; r < n; r++) { const v = A[r], fresh = !(v in C); if (fresh) { C[v] = 0; R.push(v); } const k = R.length > 40 ? R.lastIndexOf(v) + 1 : R.indexOf(v) + 1; if (C[v] === k) good--; C[v]++; if (C[v] === k) good++; const ok = good === R.length; if (ok) hit++; if (n < 12) w.push({ l, r, fresh, k, ok, good, S: R.map((x) => [x, C[x]]) }); } answer += hit; if (n < 12) runs.push({ l, w, hit, tot: answer }); }
    const ex = runs.flatMap((q) => q.w).filter((w) => w.ok).sort((a, b) => (b.r - b.l) - (a.r - a.l))[0], no = runs.flatMap((q) => q.w).find((w) => !w.ok), all = n * (n + 1) / 2;
    push(0, ["Bậc thang tần suất", "A staircase of counts"], ["Xét các giá trị theo thứ tự <b>gặp lần đầu</b>: giá trị thứ nhất có mặt đúng 1 lần, thứ hai đúng 2 lần, thứ ba đúng 3 lần…", "Take the values in order of <b>first appearance</b>: the first occurs exactly once, the second exactly twice, the third exactly three times…"], ex ? { w: ex } : {});
    push(0, ["Có bao nhiêu đoạn như vậy?", "How many such subarrays?"], [`<b>${num(answer)}</b> trong số ${num(all)} đoạn liền nhau.`, `<b>${numE(answer)}</b> of the ${numE(all)} subarrays.`], ex ? { w: ex } : {});
    push(1, ["Đếm lại từ đầu cho mỗi đoạn?", "Recount every subarray from scratch?"], ["1.500 số có hơn một triệu đoạn, mỗi đoạn đếm lại cả nghìn số: hơn <b>3 tỉ</b> bước.", "1,500 numbers have over a million subarrays, each recounting up to a thousand numbers: over <b>3 billion</b> steps."], no ? { w: no } : {});
    push(2, ["Kéo đầu phải thêm một số", "Stretch the right end by one"], ["Giữ yên đầu trái. Thêm một số thì chỉ <b>một cột</b> cao lên, và <b>thứ hạng</b> các giá trị không đổi. Vậy chỉ cần xem lại đúng cột đó.", "Keep the left end. One more number raises only <b>one column</b>, and the <b>ranks</b> never change. So only that column needs checking."], { lines: [0, 1] });
    if (runs.length) { const star = ex ? runs[ex.l] : runs[0]; let sum = 0; for (const q of [star, ...runs.filter((x) => x !== star)]) { if (q === star) { let h = 0; q.w.forEach((w) => { const v = A[w.r]; if (w.ok) h++; push(2, [`Đoạn ${w.l}…${w.r}: ${w.ok ? "là bậc thang" : "chưa phải"}`, `Subarray ${w.l}…${w.r}: ${w.ok ? "a staircase" : "not one"}`], [`Thêm ${v}, ${w.fresh ? `giá trị mới, hạng <b>${w.k}</b>` : `hạng ${w.k}`}: có ${w.S[w.k - 1][1]}/${w.k}. Số cột đúng: ${w.good}/${w.S.length}.`, `Add ${v}, ${w.fresh ? `a new value of rank <b>${w.k}</b>` : `rank ${w.k}`}: ${w.S[w.k - 1][1]}/${w.k}. Columns right: ${w.good}/${w.S.length}.`], { w, h, lines: [2, ...(w.fresh ? [3] : []), 5, 6] }); }); } else push(2, [`Đầu trái ${q.l}: ${q.hit} đoạn`, `Left end ${q.l}: ${q.hit} subarray${es(q.hit)}`], [`Làm y như vậy từ vị trí ${q.l}: ${q.w.filter((w) => w.ok).map((w) => `${w.l}…${w.r}`).join(", ") || "không có"}.`, `The same from position ${q.l}: ${q.w.filter((w) => w.ok).map((w) => `${w.l}…${w.r}`).join(", ") || "none"}.`], { w: q.w.filter((w) => w.ok).at(-1) || q.w[0], h: q.hit, lines: [0, 6] }); } }
    end([`Cộng mọi đầu trái: ${runs.map((q) => q.hit).join(" + ")}${runs.length ? " = " : ""}<b>${num(answer)}</b>.`, `Over all left ends: ${runs.map((q) => q.hit).join(" + ")}${runs.length ? " = " : ""}<b>${numE(answer)}</b>.`], ["Mỗi cặp đầu trái, đầu phải chỉ tốn vài phép: khoảng <b>1,1 triệu</b> cặp cho 1.500 số.", "Each pair of ends costs a few steps: about <b>1.1 million</b> pairs for 1,500 numbers."], ["Đừng kiểm tra lại cả đoạn. Hãy giữ <b>số điều kiện đang đúng</b>, và chỉ sửa chỗ vừa thay đổi.", "Do not recheck the whole window. Keep <b>how many conditions hold</b> and fix only what changed."], ex ? { w: ex, lines: [6] } : { lines: [6] });
    return { answer, steps, A };
  },

  draw(st, g, { A, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const w = st.w, kinds = [...new Set(A)], hue = (v) => "g" + kinds.indexOf(v) % 5;
    cells("a", A, (v, i) => (w ? (i < w.l || i > w.r ? "-" : hue(v) + (i === w.r && st.part === 2 ? "!" : "")) : hue(v)));
    if (w) { note("cn", ["mỗi cột: số lần có mặt / phải có", "each column: count / needed"]); const u = 22, m = w.S.length, top = Math.max(3, ...w.S.map((s, k) => Math.max(s[1], k + 1))), base = y + top * u + 4, cw = Math.min(64, (W - 10) / m); w.S.forEach(([v, c], k) => { const x = W / 2 + (k - (m - 1) / 2) * cw; for (let q = 0; q < Math.max(c, k + 1); q++) g.box("k" + v + "_" + q, x, base - (q + .5) * u, 36, u - 4, { t: q < c ? v : "", size: 14, bold: true, r: 4, ...look(q < c ? (q > k ? "red!" : hue(v)) : "~") }); g.text("n" + v, x, base + 11, `${c}/${k + 1}`, { size: 14, bold: true, c: c === k + 1 ? "g2" : "red" }); }); y = base + 24; chips("o", [w.ok ? ["là bậc thang", "a staircase"] : ["không phải bậc thang", "not a staircase"], ...(st.h !== undefined ? [[`đầu trái ${w.l}: ${st.h} đoạn`, `left end ${w.l}: ${st.h}`]] : [])], (v, i) => (i ? "" : w.ok ? "g2" : "red")); }
    if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
