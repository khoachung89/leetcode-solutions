const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3960, Frequency Balance Subarray. Fix the left end and stretch right; besides counting each value, count how many values share each count, and the balance test becomes one comparison. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 2, 1, 2, 3, 3, 3]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[5, 5, 5, 5]] },
    ex1: { name: ["Toàn số khác nhau", "All different"], input: [[1, 2, 3, 4]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 9), () => r(1, 4))];
  },
  code: [
    ["với mỗi đầu trái i:   lần[] = {},  nhóm[] = {},  khác = 0,  cao = 0", "for each left end i:   count[] = {},  group[] = {},  kinds = 0,  top = 0"],
    ["    với j = i … n − 1:   thêm nums[j]:", "    for j = i … n − 1:   add nums[j]:"],
    ["        cập nhật lần[nums[j]], nhóm[], khác, cao", "        update count[nums[j]], group[], kinds, top"],
    ["        cân bằng nếu khác = 1, hoặc cao chẵn và", "        balanced if kinds = 1, or top is even and"],
    ["            nhóm[cao] + nhóm[cao/2] = khác  (cả hai > 0)", "            group[top] + group[top/2] = kinds  (both > 0)"],
    ["        nếu cân bằng:   tốt = max(tốt, j − i + 1)", "        if balanced:   best = max(best, j − i + 1)"],
    ["return tốt", "return best"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, V = [...new Set(A)], from = []; let best = 0, bi = 0; for (let i = 0; i < n; i++) { const c = {}, g = {}; let d = 0, top = 0, b = 0; const st = []; for (let j = i; j < n; j++) { const v = A[j], o = c[v] || 0; if (!o) d++; else g[o]--; c[v] = o + 1; g[o + 1] = (g[o + 1] || 0) + 1; top = Math.max(top, o + 1); const ok = d === 1 || (top % 2 === 0 && g[top] > 0 && g[top / 2] > 0 && g[top] + g[top / 2] === d); if (ok) b = j - i + 1; if (n < 12) st.push({ j, c: { ...c }, g: { ...g }, d, top, ok, b }); } from.push({ i, b, st }); if (b > best) { best = b; bi = i; } }
    const answer = best, L = from[bi], W1 = [bi, bi + best - 1], cc = {}; A.slice(W1[0], W1[1] + 1).forEach((v) => (cc[v] = (cc[v] || 0) + 1)); const say = Object.entries(cc), all = {}; A.forEach((v) => (all[v] = (all[v] || 0) + 1));
    push(0, ["Đoạn cân bằng", "A balanced run"], ["Hoặc đoạn chỉ có <b>một giá trị</b>, hoặc mỗi giá trị xuất hiện đúng <b>f lần hay 2f lần</b>, và cả hai mức đều phải có.", "Either the run has <b>a single value</b>, or each value appears exactly <b>f or 2f times</b>, with both levels present."], {});
    push(0, ["Tìm đoạn dài nhất", "Find the longest one"], [`Dài nhất là <b>${answer}</b>: ${say.slice(0, 6).map(([v, k]) => `số ${v} có ${k} lần`).join(", ")}.`, `The longest has length <b>${answer}</b>: ${say.slice(0, 6).map(([v, k]) => `${v} appears ${k} time${es(k)}`).join(", ")}.`], { w: W1, good: true });
    push(1, ["Mỗi giá trị đúng f lần là đủ?", "Is everyone at f enough?"], ["Không. Ví dụ [1, 2]: hai giá trị cùng 1 lần, <b>không có ai 2 lần</b>, nên không cân bằng.", "No. In [1, 2] both values appear once and <b>nobody appears twice</b>, so it is not balanced."], {});
    push(1, ["Đếm lại cho từng đoạn?", "Recount for every run?"], ["1.000 số có nửa triệu đoạn, đếm lại từng đoạn: <b>gần một tỉ</b> bước.", "1,000 numbers make half a million runs; recounting each takes <b>close to a billion</b> steps."], {});
    push(2, ["Kéo dài thì chỉ một con số đổi", "Stretching changes one count"], ["Giữ đầu trái, thêm một số bên phải: <b>chỉ số lần của số đó tăng 1</b>.", "Keep the left end and add one number on the right: <b>only its own count grows by 1</b>."], { i: bi, k: -1, lines: [0, 1] });
    push(2, ["Đếm thêm: bao nhiêu giá trị cùng số lần", "Also count: how many share a count"], ["Nhóm[c] là số giá trị xuất hiện đúng c lần. Cân bằng khi <b>nhóm cao nhất và nhóm bằng nửa nó</b> gom hết mọi giá trị.", "group[c] is how many values appear exactly c times. Balanced means <b>the top group and the one at half</b> cover every value."], { i: bi, k: -1, lines: [2, 3, 4] });
    L.st.slice(0, 9).forEach((s, k) => { const ok = s.ok, gs = Object.entries(s.g).filter(([, v]) => v); push(2, [`Thêm số ${num(A[s.j])}: ${ok ? "cân bằng" : "chưa cân bằng"}`, `Add ${numE(A[s.j])}: ${ok ? "balanced" : "not balanced"}`], ok ? (s.d === 1 ? [`Chỉ có một giá trị. Dài <b>${s.j - bi + 1}</b>.`, `Only one value. Length <b>${s.j - bi + 1}</b>.`] : [`${s.g[s.top]} giá trị có ${s.top} lần, ${s.g[s.top / 2]} giá trị có ${s.top / 2} lần: đủ cả ${s.d}. Dài <b>${s.j - bi + 1}</b>.`, `${s.g[s.top]} at ${s.top} times and ${s.g[s.top / 2]} at ${s.top / 2}: all ${s.d} covered. Length <b>${s.j - bi + 1}</b>.`]) : s.top % 2 ? [`Cao nhất là ${s.top} lần, <b>số lẻ</b>, không chia đôi được.`, `The top count is ${s.top}, <b>odd</b>, so it has no half.`] : [`Cao nhất là ${s.top} lần. Nhóm ${s.top} và nhóm ${s.top / 2} <b>không gom đủ</b> ${s.d} giá trị.`, `The top count is ${s.top}. Groups ${s.top} and ${s.top / 2} <b>do not cover</b> all ${s.d} values${s.g[s.top / 2] ? "" : " with both present"}.`], { i: bi, k, w: [bi, s.j], good: ok, lines: ok ? [2, 3, 4, 5] : [2, 3, 4] }); });
    if (n > 1) push(2, ["Làm vậy với mọi đầu trái", "Do this for every left end"], [`Dài nhất từ mỗi đầu trái: ${from.slice(0, 10).map((f) => f.b).join(", ")}. Lớn nhất là <b>${answer}</b>.`, `Longest from each left end: ${from.slice(0, 10).map((f) => f.b).join(", ")}. The largest is <b>${answer}</b>.`], { tab: true, lines: [0, 5] });
    end([`Đoạn cân bằng dài nhất có <b>${answer}</b> số.`, `The longest balanced run has <b>${answer}</b> number${es(answer)}.`], ["Nửa triệu đoạn, mỗi đoạn <b>vài phép tính</b>.", "Half a million runs, <b>a few operations</b> each."], ["Khi điều kiện nói về số lần xuất hiện, hãy đếm cả <b>số lần của số lần</b>.", "When a condition is about counts, keep <b>the counts of the counts</b> too."], { w: W1, good: true, lines: [6] });
    return { answer, steps, A, V, from, n };
  },

  draw(st, g, { A, V, from, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const inW = (i) => st.w && i >= st.w[0] && i <= st.w[1]; cells("a", A, (v, i) => (inW(i) ? "g" + (V.indexOf(v) % 5) + (st.k >= 0 && i === st.w[1] ? "!" : "") : st.w ? "-" : ""), { max: 48 });
    if (st.i !== undefined) { const s = st.k >= 0 ? from[st.i].st[st.k] : null, c = s ? s.c : {}, g = s ? s.g : {}; note("cn", ["mỗi giá trị xuất hiện mấy lần", "how often each value appears"], { size: 13 }); chips("c", V.map((v) => `${v}: ${c[v] || 0}`), (v, i) => (c[V[i]] ? "g" + (i % 5) : "-"), { size: 15 }); const mx = Math.max(4, ...from[st.i].st.map((q) => q.top)), K = Array.from({ length: Math.min(mx, 6) }, (_, i) => i + 1); note("gn", ["bao nhiêu giá trị có đúng c lần", "how many values appear exactly c times"], { size: 13 }); table("g", [K.map((q) => (s ? g[q] || 0 : ""))], (v, i, j) => { const q = j + 1; if (!s) return "-"; if (s.d > 1 && (q === s.top || q * 2 === s.top)) return s.ok ? "g2!" : "red!"; if (s.d === 1 && q === s.top) return "g2!"; return v ? "red" : ""; }, { top: K.map((q) => [`${q} lần`, `${q}×`]), max: 46, h: 34 }); }
    if (st.tab) { note("tn", ["dài nhất khi bắt đầu từ mỗi vị trí", "longest when starting at each place"], { size: 13 }); cells("t", from.map((f) => f.b), (v) => (v === answer ? "g2!" : ""), { idx: false, max: 48, h: 34 }); }
    if (st.k >= 0 && st.good) chips("l", [[`dài ${st.w[1] - st.w[0] + 1}`, `length ${st.w[1] - st.w[0] + 1}`]], () => "g2");
    if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
