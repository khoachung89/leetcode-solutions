const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1630, Arithmetic Subarrays. The smallest and largest values must be the two ends, so the step size is forced. Then every value has to land on its own rung, with no rung used twice. No sorting needed. Viewers play, pause, step or scrub, switch language, change speed and try random arrays and ranges.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 9, 6, 12, 6, 4], [0, 1, 2, 2], [3, 4, 4, 5]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[4, 6, 5, 9, 3, 7], [0, 0, 2], [2, 3, 5]] },
    ex1: { name: ["Toàn số bằng nhau", "All equal"], input: [[7, 7, 7, 7], [0, 1], [3, 2]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(2, 8), A = arr(n, () => r(0, 7)), L = [], R = []; for (let q = r(1, 4); q--;) { const a = r(0, n - 2); L.push(a); R.push(r(a + 1, Math.min(n - 1, a + 4))); } return [A, L, R];
  },
  code: [
    ["với mỗi đoạn [l, r]:     k = số phần tử,     nhỏ, lớn = số nhỏ nhất, lớn nhất", "for each range [l, r]:     k = how many values,     low, high = smallest, largest"],
    ["    nhỏ = lớn → true", "    low = high → true"],
    ["    lớn − nhỏ không chia hết cho k − 1 → false", "    high − low not divisible by k − 1 → false"],
    ["    d = (lớn − nhỏ) / (k − 1)", "    d = (high − low) / (k − 1)"],
    ["    có số lệch nấc,     hoặc hai số trùng nấc → false", "    a value off the rungs,     or two on one rung → false"],
    ["    còn lại → true", "    otherwise → true"],
  ],

  record([A, L, R]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const Q = L.map((l, q) => { const e = R[q], S = A.slice(l, e + 1), k = S.length, a = Math.min(...S), b = Math.max(...S); if (a === b) return { l, r: e, k, a, b, ok: true, why: 0, d: 0, rg: S.slice(), bad: [] }; if ((b - a) % (k - 1)) return { l, r: e, k, a, b, ok: false, why: 1, rg: null, bad: [] }; const d = (b - a) / (k - 1), seen = new Set(), bad = []; let off = null, dup = null; S.forEach((v, i) => { if ((v - a) % d) { bad.push(l + i); off ??= v; } else if (seen.has(v)) { bad.push(l + i); dup ??= v; } else seen.add(v); }); return { l, r: e, k, a, b, d, off, dup, ok: !bad.length, why: bad.length ? 2 : 3, rg: Array.from({ length: Math.min(k, 12) }, (_, i) => a + i * d), hit: [...seen].slice(0, 12), bad }; }), answer = Q.map((q) => q.ok), n = A.length, m = L.length, sm = n <= 10 && m <= 5 && A.every((v) => v >= -99 && v <= 999), M = (v) => String(v).replace("-", "−"), sh = m <= 5 ? answer.join(", ") : "…", nk = R[0] - L[0] + 1;
    push(0, ["Xếp lại có cách đều nhau không?", "Can it be rearranged to even steps?"], [`Mỗi câu hỏi là một đoạn của mảng. <b>Sau khi sắp lại</b>, các số liền nhau có chênh nhau <b>cùng một lượng</b> không?`, `Each question is a stretch of the array. <b>After rearranging</b>, do neighbors all differ by the <b>same amount</b>?`], {});
    push(0, [`${num(m)} câu hỏi`, `${numE(m)} question${es(m)}`], [m <= 5 ? `Đáp án: ${sh}.` : `Có ${num(answer.filter(Boolean).length)} đoạn đúng.`, m <= 5 ? `Answers: ${sh}.` : `${numE(answer.filter(Boolean).length)} stretches work.`], { q: m });
    push(1, ["Sắp xếp từng đoạn?", "Sort every stretch?"], ["Đúng, nhưng sắp lại từ đầu cho mỗi câu hỏi: <b>k log k</b>. Có thể khỏi cần sắp.", "Correct, but it sorts from scratch each time: <b>k log k</b>. We can avoid sorting."], {});
    push(2, ["Bước nhảy bị ép sẵn", "The step size is forced"], ["Số nhỏ nhất và lớn nhất phải là hai đầu, nên <b>d = (lớn − nhỏ) / (k − 1)</b>. Từ đó biết trước k <b>nấc</b>, mỗi số phải chiếm đúng một nấc.", "The smallest and largest must be the ends, so <b>d = (high − low) / (k − 1)</b>. That fixes k <b>rungs</b>, and each number must take its own."], { lines: [0] });
    if (sm) Q.forEach((q, i) => push(2, q.why === 1 ? [`Đoạn ${q.l} … ${q.r}: d không nguyên`, `Range ${q.l} … ${q.r}: d is not whole`] : q.why === 0 ? [`Đoạn ${q.l} … ${q.r}: bằng nhau cả`, `Range ${q.l} … ${q.r}: all equal`] : [`Đoạn ${q.l} … ${q.r}: d = ${q.d}, ${q.ok ? "đủ nấc" : "sai"}`, `Range ${q.l} … ${q.r}: d = ${q.d}, ${q.ok ? "all filled" : "fails"}`], q.why === 1 ? [`(${M(q.b)} − ${M(q.a)}) / ${q.k - 1} không chia hết: <b>false</b>.`, `(${M(q.b)} − ${M(q.a)}) / ${q.k - 1} does not divide evenly: <b>false</b>.`] : q.why === 0 ? ["Chênh nhau 0 cũng là cách đều: <b>true</b>.", "A step of 0 is still even: <b>true</b>."] : q.ok ? [`(${M(q.b)} − ${M(q.a)}) / ${q.k - 1} = ${q.d}. Mỗi nấc đúng một số: <b>true</b>.`, `(${M(q.b)} − ${M(q.a)}) / ${q.k - 1} = ${q.d}. One number per rung: <b>true</b>.`] : q.off != null ? [`Số ${M(q.off)} <b>không nằm trên nấc nào</b>: <b>false</b>.`, `${M(q.off)} is <b>not on any rung</b>: <b>false</b>.`] : [`Hai số ${M(q.dup)} <b>trùng một nấc</b>: <b>false</b>.`, `Two values ${M(q.dup)} share <b>one rung</b>: <b>false</b>.`], { l: q.l, r: q.r, rg: q.rg, hit: q.why === 0 ? q.rg : q.hit, bad: q.bad, ok: q.ok, q: i + 1, lines: q.why === 0 ? [0, 1] : q.why === 1 ? [0, 2] : [0, 3, q.ok ? 5 : 4] })); else push(2, ["Từng câu hỏi một", "Question by question"], ["Mỗi đoạn duyệt đúng một lượt.", "Each stretch is scanned once."], { lines: [0, 1, 2, 3, 4, 5] });
    end([m <= 5 ? `Đáp án: <b>${sh}</b>.` : `Đã trả lời ${num(m)} câu hỏi.`, m <= 5 ? `The answers: <b>${sh}</b>.` : `${numE(m)} questions answered.`], ["Mỗi đoạn một lượt, không sắp xếp: <b>O(n × m)</b>.", "One pass per range, no sorting: <b>O(n × m)</b>."], ["Hỏi có <b>cách đều</b> không? Hai đầu đã quyết định mọi nấc, chỉ cần xem có lấp đủ.", "Asked about <b>even spacing</b>? The two ends fix every rung; just check that all are filled."], { q: m, lines: [] });
    return { answer, steps, A: sm ? A : [], sm, sh, answer };
  },

  draw(st, g, { A, sm, sh, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá lớn để vẽ)", "(array too large to draw)"]); else { const S = (v) => String(v).replace("-", "−"); const c = cells("a", A.map(S), (v, i) => (st.l == null ? "" : i < st.l || i > st.r ? "-" : st.bad.includes(i) ? "red!" : "g0"), { max: 46, h: 38, size: 18 }); if (st.l != null) { if (st.rg) { note("rl", ["các nấc:", "the rungs:"], { size: 14 }); const u = Math.min(52, (W - 14) / st.rg.length), left = st.hit.slice(); y += 4; st.rg.forEach((v, i) => { const q = left.indexOf(v), ok = q >= 0; if (ok) left.splice(q, 1); g.box("r" + i, W / 2 + (i - (st.rg.length - 1) / 2) * u, y + 16, u - 6, 34, { t: S(v), size: 17, bold: ok, r: 7, c: ok ? "g2" : "line", fill: ok ? "tint" : "pane", dash: !ok }); }); y += 42; } else note("rl", ["không có nấc nào hợp lệ", "no valid rungs"], { size: 15, bold: true, c: "red" }); } if (st.q && !st.done) { y += 2; chips("an", answer.slice(0, st.q).map(String), (v) => (v === "true" ? "g2" : "red"), { size: 13.5, h: 26 }); } }
    if (st.done) ans(sh === "…" ? "✓" : sh);
    g.text("floor", 0, y, "");
  },
};
