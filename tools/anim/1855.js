const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1855, Maximum Distance Between a Pair of Values. Both arrays only go down, so when i moves right its condition gets easier and j never has to go back. Two pointers walking the same way are enough. Viewers play, pause, step or scrub, switch language, change speed and try random two falling arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[30, 22, 9, 8, 3], [40, 20, 15, 9, 9, 2]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[55, 30, 5, 4, 2], [100, 20, 10, 10, 5]] },
    ex1: { name: ["Không có cặp nào", "No valid pair"], input: [[10, 9], [1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 7), () => r(1, 15)).sort((a, b) => b - a), arr(r(1, 7), () => r(1, 15)).sort((a, b) => b - a)];
  },
  code: [
    ["i = 0,     j = 0,     xa nhất = 0", "i = 0,     j = 0,     best = 0"],
    ["khi i và j còn trong mảng:", "while i and j are inside:"],
    ["    A[i] > B[j]:     i + 1          (B về sau chỉ nhỏ hơn, bỏ i này)", "    A[i] > B[j]:     i + 1          (B only gets smaller, so drop this i)"],
    ["    còn không:     xa nhất = max(xa nhất, j − i),     j + 1", "    otherwise:     best = max(best, j − i),     j + 1"],
    ["trả về xa nhất", "return best"],
  ],

  record([A, B]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, m = B.length; let i = 0, j = 0, answer = 0, bp = null; const T = [], sm = n <= 9 && m <= 9 && Math.max(A[0], B[0]) <= 999; while (i < n && j < m) { if (A[i] > B[j]) { if (T.length < 20) T.push({ i, j, ok: false, best: answer }); i++; } else { const up = j - i > answer; if (up) { answer = j - i; bp = [i, j]; } if (T.length < 20) T.push({ i, j, ok: true, up, best: answer }); j++; } } const s = (v) => String(v).replace("-", "−");
    push(0, ["Cặp hợp lệ xa nhau nhất", "The valid pair farthest apart"], ["Hai mảng chỉ giảm hoặc giữ nguyên. Cặp (i, j) hợp lệ khi <b>i ≤ j</b> và <b>A[i] ≤ B[j]</b>. Tìm j − i lớn nhất.", "Both arrays only fall or stay level. A pair (i, j) is valid when <b>i ≤ j</b> and <b>A[i] ≤ B[j]</b>. Find the largest j − i."], {});
    push(0, [`Xa nhất: ${num(answer)}`, `The farthest: ${numE(answer)}`], bp ? [`Cặp (${num(bp[0])}, ${num(bp[1])}): ${num(A[bp[0]])} ≤ ${num(B[bp[1]])}.`, `The pair (${numE(bp[0])}, ${numE(bp[1])}): ${numE(A[bp[0]])} ≤ ${numE(B[bp[1]])}.`] : ["Không có cặp nào có khoảng cách lớn hơn 0.", "No pair has a distance above 0."], { bp });
    push(1, ["Thử mọi cặp?", "Try every pair?"], [`Ở đây ${num(n * m)} cặp, nhưng với 10⁵ số mỗi mảng là <b>10 tỉ</b> cặp. Lại chưa dùng tới việc hai mảng giảm dần.`, `Here that is ${numE(n * m)}, but with 10⁵ numbers each it is <b>10 billion</b>. And it ignores that both arrays fall.`], {});
    push(2, ["j không bao giờ phải lùi", "j never has to go back"], ["i sang phải thì A[i] nhỏ đi, điều kiện <b>dễ thoả hơn</b>. Nên j đã đi tới đâu thì tiếp tục từ đó.", "As i moves right, A[i] gets smaller and the condition <b>gets easier</b>. So j simply continues from where it is."], { i: 0, j: 0, lines: [0] });
    if (sm) T.forEach((t) => push(2, t.ok ? [`${A[t.i]} ≤ ${B[t.j]}: khoảng cách ${s(t.j - t.i)}`, `${A[t.i]} ≤ ${B[t.j]}: distance ${s(t.j - t.i)}`] : [`${A[t.i]} > ${B[t.j]}: tăng i`, `${A[t.i]} > ${B[t.j]}: move i`], t.ok ? [t.j < t.i ? "j còn đứng trước i nên chưa tính. Tăng j." : t.up ? "<b>Xa hơn trước</b>. Tăng j để thử kéo dài." : `Không hơn ${t.best}. Tăng j.`, t.j < t.i ? "j is still before i, so it doesn’t count. Move j." : t.up ? "<b>Farther than before</b>. Move j to stretch it." : `Not above ${t.best}. Move j.`] : [`Mọi số sau ${B[t.j]} trong B còn nhỏ hơn, nên i = ${t.i} <b>hết hi vọng</b>.`, `Everything after ${B[t.j]} in B is smaller still, so i = ${t.i} <b>has no hope</b>.`], { i: t.i, j: t.j, ok: t.ok, best: t.best, up: t.up, lines: t.ok ? [1, 3] : [1, 2] })); else push(2, ["Hai con trỏ cùng đi tới", "Both pointers move forward"], ["Mỗi bước tăng i hoặc j.", "Each step moves i or j."], { lines: [1, 2, 3] });
    end([`Khoảng cách xa nhất là <b>${num(answer)}</b>.`, `The largest distance is <b>${numE(answer)}</b>.`], ["Mỗi bước tăng một con trỏ: <b>O(n + m)</b>.", "Each step advances one pointer: <b>O(n + m)</b>."], ["Điều kiện chỉ <b>dễ dần</b> theo i? Con trỏ kia không cần quay lại.", "A condition that only <b>gets easier</b> with i? The other pointer never goes back."], { bp, lines: [4] });
    return { answer, steps, A: sm ? A : [], B: sm ? B : [], n, m, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, B, n, m, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá dài để vẽ)", "(arrays too long to draw)"]); else { const k = Math.max(n, m), u = Math.min(42, (W - 44) / k), x0 = (W - 30 - u * k) / 2 + 30, X = (i) => x0 + (i + 0.5) * u, y1 = y + 40, y2 = y1 + 84, bp = st.bp; for (let i = 0; i < k; i++) g.text("n" + i, X(i), y1 - 28, String(i), { size: 13, c: "soft" }); g.text("la", x0 - 16, y1, "A", { size: 16, bold: true, c: "g0" }); g.text("lb", x0 - 16, y2, "B", { size: 16, bold: true, c: "g3" }); A.forEach((v, i) => { const s = st.i === i || (bp && bp[0] === i), gone = st.i != null && i < st.i; g.box("a" + i, X(i), y1, u - 5, 34, { t: String(v), size: v > 99 ? 13 : 16, bold: !gone, r: 6, c: s ? (bp || st.ok ? "g2" : st.ok === false ? "red" : "g0") : gone ? "line" : "g0", fill: s ? "tint" : "pane", on: s }); }); B.forEach((v, j) => { const s = st.j === j || (bp && bp[1] === j), gone = st.j != null && j < st.j; g.box("b" + j, X(j), y2, u - 5, 34, { t: String(v), size: v > 99 ? 13 : 16, bold: !gone, r: 6, c: s ? (bp || st.ok ? "g2" : st.ok === false ? "red" : "g3") : gone ? "line" : "g3", fill: s ? "tint" : "pane", on: s }); }); const p = bp || (st.i != null ? [st.i, st.j] : null); if (p) g.line("p", X(p[0]), y1 + 18, X(p[1]), y2 - 18, { c: bp || st.ok ? "g2" : st.ok === false ? "red" : "soft", w: 3 }); y = y2 + 30; if (st.best != null) chips("c", [[`xa nhất: ${st.best}`, `best: ${st.best}`]], () => (st.up ? "g2#" : "g2"), { size: 14, h: 28 }); }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
