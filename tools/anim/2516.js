const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2516, Take K of Each Character From Left and Right. Taking from both ends leaves one middle stretch. So look for the longest stretch you can keep while enough of each letter stays outside, and slide a window to find it. Viewers play, pause, step or scrub, switch language, change speed and try random strings of a, b, c.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["bacbaacabc", 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["aabaaaacaabc", 2] },
    ex1: { name: ["Không bao giờ đủ", "Never enough"], input: ["aaabbb", 1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 11), () => "abc"[r(0, 2)]).join(""), r(0, 9) < 8 ? r(1, 2) : r(0, 3)];
  },
  code: [
    ["tổng = số chữ a, b, c trong cả chuỗi", "total = how many a, b, c in the whole string"],
    ["có tổng nào < k:   trả về −1", "some total < k:   return −1"],
    ["giới hạn = tổng − k          (được giữ lại nhiều nhất bấy nhiêu)", "limit = total − k          (at most this many may stay)"],
    ["với mỗi phải:   trong[s[phải]] += 1", "for each right:   inside[s[right]] += 1"],
    ["    chừng nào trong[s[phải]] > giới hạn:   trong[s[trái]] −= 1,     trái += 1", "    while inside[s[right]] > limit:   inside[s[left]] −= 1,     left += 1"],
    ["    dài nhất = max(dài nhất,   phải − trái + 1)", "    best = max(best,   right − left + 1)"],
    ["trả về n − dài nhất", "return n − best"],
  ],

  record([s, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, id = (c) => "abc".indexOf(c), tot = [0, 0, 0]; for (const c of s) tot[id(c)]++; const lim = tot.map((t) => t - k), bad = lim.findIndex((v) => v < 0), sm = n <= 13, T = [], ins = [0, 0, 0]; let l = 0, best = 0, bw = null, answer = -1; if (bad < 0) { for (let i = 0; i < n; i++) { const c = id(s[i]); ins[c]++; const l0 = l; while (ins[c] > lim[c]) { ins[id(s[l])]--; l++; } const up = i - l + 1 > best; if (up) { best = i - l + 1; bw = [l, i]; } T.push({ i, l, l0, ins: [...ins], up, best }); } answer = n - best; }
    let one = -1; { const q = [0, 0, 0]; for (let i = 0; i < n && one < 0; i++) { if (q.every((v) => v >= k)) one = i; q[id(s[i])]++; } if (one < 0 && q.every((v) => v >= k)) one = n; }
    const L = "abc";
    push(0, [`Lấy đủ ${num(k)} chữ mỗi loại`, `Collect ${numE(k)} of each letter`], ["Mỗi phút lấy một chữ ở <b>đầu trái hoặc đầu phải</b>. Cần ít phút nhất.", "Each minute takes one letter from the <b>left or right end</b>. Use the fewest minutes."], {});
    push(0, answer < 0 ? ["Không thể đủ", "Impossible"] : [`Ít nhất ${num(answer)} phút`, `At least ${numE(answer)} minute${es(answer)}`], answer < 0 ? [`Cả chuỗi chỉ có ${num(tot[bad])} chữ <b>${L[bad]}</b>, nên trả về −1.`, `The whole string has only ${numE(tot[bad])} letter${es(tot[bad])} <b>${L[bad]}</b>, so return −1.`] : [`Lấy ${bw ? num(bw[0]) : num(n)} chữ bên trái, ${bw ? num(n - 1 - bw[1]) : 0} chữ bên phải.`, `Take ${bw ? numE(bw[0]) : numE(n)} from the left and ${bw ? numE(n - 1 - bw[1]) : 0} from the right.`], { w: bw, tk: answer >= 0, bg: bad });
    push(1, ["Cứ lấy từ một bên?", "Take from one side only?"], one > answer && answer >= 0 ? [`Chỉ lấy bên trái mất <b>${num(one)}</b> phút. Còn thử mọi cặp trái, phải thì có <b>O(n²)</b> cặp.`, `The left side alone needs <b>${numE(one)}</b> minutes. Trying every left, right pair is <b>O(n²)</b>.`] : ["Nên lấy bao nhiêu mỗi bên? Thử mọi cặp trái, phải thì có <b>O(n²)</b> cặp.", "How many from each side? Trying every left, right pair is <b>O(n²)</b>."], { one: one >= 0 ? one : n });
    push(2, ["Nhìn vào phần để lại", "Look at what stays"], ["Phần không lấy luôn là <b>một đoạn liền ở giữa</b>. Lấy ít nhất tức là để lại đoạn <b>dài nhất</b>.", "What you leave is always <b>one middle stretch</b>. Taking least means leaving the <b>longest</b>."], { w: bw, md: true, lines: [0] });
    push(2, bad < 0 ? ["Được giữ lại bao nhiêu?", "How many may stay?"] : ["Tổng đã không đủ", "The total is too small"], bad < 0 ? [`Tổng trừ ${num(k)}: nhiều nhất <b>${lim.map((v, i) => `${num(v)} chữ ${L[i]}`).join(", ")}</b>.`, `Total minus ${numE(k)}: at most <b>${lim.map((v, i) => `${numE(v)} ${L[i]}`).join(", ")}</b>.`] : [`Cần ${num(k)} chữ ${L[bad]} mà chỉ có ${num(tot[bad])}.`, `You need ${numE(k)} ${L[bad]} but there ${tot[bad] === 1 ? "is" : "are"} only ${numE(tot[bad])}.`], { ins: bad < 0 ? [0, 0, 0] : null, bg: bad, lines: bad < 0 ? [0, 2] : [0, 1] });
    if (sm) T.forEach((t) => { const c = s[t.i], sh = t.l - t.l0, len = t.i - t.l + 1; push(2, sh ? [`Thêm ${c}: quá giới hạn, bỏ ${sh} chữ trái`, `Add ${c}: over the limit, drop ${sh}`] : [`Thêm ${c}: vẫn trong giới hạn`, `Add ${c}: within the limit`], [`Giữ được đoạn dài ${len}. Dài nhất: <b>${t.best}</b>.`, `This stretch has length ${len}. Longest: <b>${t.best}</b>.`], { w: [t.l, t.i], l0: t.l0, ins: t.ins, on: t.i, up: t.up, lines: sh ? [3, 4, 5] : [3, 5] }); }); else if (bad < 0) push(2, ["Trượt cửa sổ", "Slide the window"], ["Vượt giới hạn thì bỏ bớt bên trái.", "Over the limit: drop from the left."], { lines: [3, 4, 5] });
    end(answer < 0 ? ["Không bao giờ đủ: <b>−1</b>.", "Never enough: <b>−1</b>."] : [`${num(n)} − ${num(best)} = <b>${num(answer)}</b> phút.`, `${numE(n)} − ${numE(best)} = <b>${numE(answer)}</b> minute${es(answer)}.`], ["Mỗi chữ vào, ra cửa sổ một lần: <b>O(n)</b>.", "Each letter enters and leaves once: <b>O(n)</b>."], ["Lấy từ hai đầu? Hãy tìm <b>đoạn giữa</b> để lại.", "Taking from both ends? Search for the <b>middle</b> that stays."], { w: bw, tk: answer >= 0, bg: bad, lines: [answer < 0 ? 1 : 6] });
    return { answer, steps, s, n, sm, lim, tot, answer, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { s, n, sm, lim, tot, answer, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { const w = st.w, kd = { a: "g0", b: "g3", c: "g4" }, inn = (i) => w && i >= w[0] && i <= w[1], C = cells("s", [...s], (c, i) => { if (st.bg >= 0) return c === "abc"[st.bg] ? "red" : ""; if (st.one != null) return i < st.one ? "red" : ""; if (st.tk) return inn(i) ? "" : "g1!"; if (st.md) return inn(i) ? "g2!" : "-"; if (st.on != null) return inn(i) ? kd[c] + (i === st.on ? "!" : "") : i >= st.l0 && i < w[0] ? "red-" : "-"; return kd[c]; }, { max: 40 }), h = C.c / 2 - 3; if (st.tk) { if (!w) g.line("L", C.X(0) - h, y + 3, C.X(n - 1) + h, y + 3, { c: "g1", w: 3 }); else { if (w[0] > 0) g.line("L", C.X(0) - h, y + 3, C.X(w[0] - 1) + h, y + 3, { c: "g1", w: 3 }); if (w[1] < n - 1) g.line("R", C.X(w[1] + 1) - h, y + 3, C.X(n - 1) + h, y + 3, { c: "g1", w: 3 }); } } else if (w && w[1] >= w[0]) g.line("M", C.X(w[0]) - h, y + 3, C.X(w[1]) + h, y + 3, { c: "g2", w: st.up ? 4 : 2.4 }); y += 12; if (st.ins) { note("n", ["đang giữ lại / nhiều nhất", "kept now / at most"], { size: 12.5 }); chips("z", [...st.ins.map((v, i) => `${"abc"[i]}: ${v} / ${lim[i]}`)], (_, i) => (st.ins[i] === lim[i] ? kd["abc"[i]] + "!" : kd["abc"[i]]), { size: 13 }); } else if (st.bg < 0 || st.bg == null) { if (st.tk) note("n2", ["cam: các chữ lấy đi", "orange: letters taken"], { size: 12.5 }); if (st.md) note("n3", ["xanh lá: đoạn để lại", "green: the stretch that stays"], { size: 12.5 }); } }
    if (st.done) ans(answer < 0 ? "−1" : [`${out} phút`, `${outE} minute${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
