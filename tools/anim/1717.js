const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1717, Maximum Score From Removing Substrings. Every removal uses one a and one b, so the only choice is how many removals are of the dearer kind. Take all of those first, then the cheaper ones from what is left. Viewers play, pause, step or scrub, switch language, change speed and try random strings and two prices.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["ababcba", 2, 5] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["cdbcbbaaabab", 4, 5] },
    ex1: { name: ["Chỉ có một cặp", "Just one pair"], input: ["ab", 3, 3] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 12), () => "aabbabc"[r(0, 6)]).join(""), r(1, 9), r(1, 9)];
  },
  code: [
    ["P = cặp nhiều điểm hơn,     Q = cặp còn lại", "P = the pair worth more,     Q = the other pair"],
    ["lượt 1:     xóa hết mọi cặp P     (dùng ngăn xếp)", "pass 1:     remove every P     (with a stack)"],
    ["lượt 2:     xóa hết mọi cặp Q trong phần còn lại", "pass 2:     remove every Q from what remains"],
    ["trả về tổng điểm", "return the total score"],
  ],

  record([s, x, z]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, hi = x >= z ? "ab" : "ba", lo = hi === "ab" ? "ba" : "ab", ph = Math.max(x, z), pl = Math.min(x, z), pass = (I, w) => { const K = [], D = []; for (const i of I) { if (K.length && s[K[K.length - 1]] === w[0] && s[i] === w[1]) D.push([K.pop(), i]); else K.push(i); } return [K, D]; }; const id = Array.from({ length: n }, (_, i) => i), [K1, D1] = pass(id, hi), [K2, D2] = pass(K1, lo), answer = D1.length * ph + D2.length * pl, sm = n <= 13 && D1.length + D2.length <= 11; const nv = (() => { const K = []; let t = 0; for (const c of s) { const p = K[K.length - 1]; if (p === "a" && c === "b") { K.pop(); t += x; } else if (p === "b" && c === "a") { K.pop(); t += z; } else K.push(c); } return t; })(); const pt = (w) => (w === "ab" ? x : z);
    push(0, ["Xóa cụm ab và ba để lấy điểm", "Remove ab and ba for points"], [`Xóa một cụm <b>ab</b> được <b>${num(x)}</b> điểm, một cụm <b>ba</b> được <b>${num(z)}</b> điểm. Xóa xong hai bên nối lại. Nhiều nhất được mấy điểm?`, `Removing <b>ab</b> scores <b>${numE(x)}</b>, removing <b>ba</b> scores <b>${numE(z)}</b>. The two sides then join. What is the best total?`], { I: id });
    push(0, [`Nhiều nhất ${num(answer)} điểm`, `At most ${numE(answer)} point${es(answer)}`], [`${num(D1.length)} lần xóa ${hi} và ${num(D2.length)} lần xóa ${lo}.`, `${numE(D1.length)} × ${hi} and ${numE(D2.length)} × ${lo}.`], { I: K2 });
    push(1, ["Gặp cụm nào xóa cụm đó?", "Remove whatever comes first?"], nv < answer ? [`Vậy chỉ được <b>${num(nv)}</b>. Xóa vội một cụm rẻ sẽ <b>phá mất cụm đắt</b> dùng chung chữ với nó.`, `That gives only <b>${numE(nv)}</b>. A hasty cheap removal <b>breaks a dear one</b> sharing a letter.`] : ["Ở đây không thua, nhưng xóa vội một cụm rẻ có thể <b>phá mất cụm đắt</b> dùng chung chữ với nó.", "No loss here, but a hasty cheap removal may <b>break a dear one</b> sharing a letter."], { I: id });
    push(2, [`Ưu tiên cụm đắt hơn: ${hi}`, `The dearer pair first: ${hi}`], ["Mỗi lần xóa luôn tốn <b>một a và một b</b>, nên số lần xóa không phụ thuộc thứ tự. Chỉ cần nhiều lần đắt nhất có thể.", "Each removal costs <b>one a and one b</b>, so the number of removals does not depend on the order. Just make as many as possible the dear kind."], { I: id, lines: [0] });
    if (sm) { let gone = new Set(), t = 0; const run = (D, w, l) => D.forEach(([a, b]) => { t += pt(w); push(2, [`Xóa ${w}: + ${pt(w)}`, `Remove ${w}: + ${pt(w)}`], [`Hai chữ này đang đứng cạnh nhau. Tổng <b>${t}</b>.`, `These two are now side by side. Total <b>${t}</b>.`], { I: id.filter((i) => !gone.has(i)), cut: [a, b], t, w, lines: [l] }); gone.add(a); gone.add(b); }); run(D1, hi, 1); if (D2.length) run(D2, lo, 2); push(2, ["Không còn cụm nào", "No pair is left"], [K2.length ? `Còn lại “${K2.map((i) => s[i]).join("")}”.` : "Chuỗi đã trống.", K2.length ? `What remains: “${K2.map((i) => s[i]).join("")}”.` : "The string is empty."], { I: K2, t, lines: [3] }); } else push(2, ["Hai lượt quét", "Two sweeps"], ["Mỗi lượt giống bài ghép ngoặc.", "Each works like matching brackets."], { I: K2, lines: [1, 2] });
    end([`Nhiều nhất <b>${num(answer)}</b> điểm.`, `At most <b>${numE(answer)}</b> point${es(answer)}.`], ["Hai lượt quét: <b>O(n)</b>.", "Two sweeps: <b>O(n)</b>."], ["Tổng số lần làm là cố định? Chỉ cần <b>tối đa hóa số lần loại đắt</b>.", "The number of moves is fixed? Just <b>maximise the dear ones</b>."], { I: K2, lines: [3] });
    return { answer, steps, s: sm ? s : "", n, x, z, hi, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { s, n, x, z, hi, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { const u = Math.min(44, (W - 10) / n), I = st.I, m = I.length, y0 = y + 26; chips("p", [`ab: +${x}`, `ba: +${z}`], (v, i) => ((i ? "ba" : "ab") === (st.w || (st.part === 2 ? hi : "")) ? "g2#" : "g2"), { size: 14, h: 26 }); const y1 = y + 30; I.forEach((i, k) => { const X = W / 2 + (k - (m - 1) / 2) * u, c = s[i], cut = st.cut && st.cut.includes(i); g.box("s" + i, X, y1, u - 4, 38, { t: c, size: 19, bold: true, r: 6, c: c === "a" ? "g0" : c === "b" ? "g1" : "line", fill: cut ? "solid" : c === "a" || c === "b" ? "tint" : "pane", on: cut }); }); if (!m) note("em", ["(chuỗi trống)", "(empty string)"]); y = y1 + 32; if (st.t != null) chips("t", [[`điểm: ${st.t}`, `points: ${st.t}`]], () => "g3", { size: 14, h: 27 }); }
    if (st.done) ans([`${out} điểm`, outE]);
    g.text("floor", 0, y, "");
  },
};
