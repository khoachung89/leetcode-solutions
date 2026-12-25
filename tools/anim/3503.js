const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3503, Longest Palindrome After Substring Concatenation I. Every answer looks like mirror, middle, mirror: a head from s, its reflection from t, and a palindrome between them lying in one string. Pick where the mirror starts, grow it, then add the best middle. Viewers play, pause, step or scrub, switch language, change speed and try random short strings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["eabccd", "zbac"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["b", "aaaa"] },
    ex1: { name: ["Phần giữa ở t", "The middle lies in t"], input: ["abx", "cdcba"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return ["", ""].map(() => arr(r(3, 6), () => "abc"[r(0, 2)]).join(""));
  },
  code: [
    ["đầuS[i] = chuỗi đối xứng dài nhất bắt đầu ở s[i]", "startS[i] = longest palindrome starting at s[i]"],
    ["cuốiT[j] = chuỗi đối xứng dài nhất kết thúc ở t[j]", "endT[j] = longest palindrome ending at t[j]"],
    ["tốt nhất = số lớn nhất trong đầuS và cuốiT          (chỉ dùng một chuỗi)", "best = largest in startS and endT          (one string alone)"],
    ["với mỗi cặp s[i] = t[j]:", "for each pair s[i] = t[j]:"],
    ["    k = số chữ soi gương được:   s[i], s[i + 1] …   với   t[j], t[j − 1] …", "    k = letters that mirror:   s[i], s[i + 1] …   against   t[j], t[j − 1] …"],
    ["    giữa = max(đầuS[i + k], cuốiT[j − k])", "    middle = max(startS[i + k], endT[j − k])"],
    ["    tốt nhất = max(tốt nhất, 2 · k + giữa)", "    best = max(best, 2 · k + middle)"],
  ],

  record([s, t]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, m = t.length, sm = n <= 8 && m <= 8, pal = (w) => { const L = w.length, a = Array(L + 1).fill(0), b = Array(L).fill(0); for (let c = 0; c < 2 * L - 1; c++) for (let l = c >> 1, h = l + (c & 1); l >= 0 && h < L && w[l] === w[h]; l--, h++) { a[l] = Math.max(a[l], h - l + 1); b[h] = Math.max(b[h], h - l + 1); } return [a, b]; }, sS = pal(s)[0], eT = pal(t)[1]; let best = 0, C = null; const cs = []; for (let i = 0; i < n; i++) if (sS[i] > best) { best = sS[i]; C = { sf: i, k: 0, p: best, ms: true, tl: -1 }; } const C1 = C, b1 = best; for (let j = 0; j < m; j++) if (eT[j] > best) { best = eT[j]; C = { sf: 0, k: 0, p: best, ms: false, tl: j }; } const C2 = C, b2 = best, k2 = (i, j) => { let k = 0; while (i + k < n && j - k >= 0 && s[i + k] === t[j - k]) k++; return k; };
    for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) if (s[i] === t[j] && !(i && j + 1 < m && s[i - 1] === t[j + 1])) { const k = k2(i, j), a = sS[i + k], b = j - k >= 0 ? eT[j - k] : 0, q = { sf: i, tl: j, k, p: Math.max(a, b), ms: a >= b }, v = 2 * k + q.p, o = best; if (v > best) { best = v; C = q; } if (cs.length < 40) cs.push({ q, v, o, b: best, C }); }
    const answer = best, st0 = (q) => { const A = s.slice(q.sf, q.sf + q.k); return A + (q.ms ? s.slice(q.sf + q.k, q.sf + q.k + q.p) : t.slice(q.tl - q.k - q.p + 1, q.tl - q.k + 1)) + [...A].reverse().join(""); }, W0 = st0(C), sh = W0.length > 14 ? W0.slice(0, 6) + "…" + W0.slice(-6) : W0; if (W0.length !== answer) throw new Error("length");
    push(0, ["Một đoạn của s nối một đoạn của t", "A piece of s, then a piece of t"], ["Mỗi đoạn phải liền nhau, và <b>có thể rỗng</b>. Muốn được chuỗi đối xứng dài nhất.", "Each piece is contiguous and <b>may be empty</b>. We want the longest palindrome."], {});
    push(0, [`Dài nhất: ${num(answer)}`, `The longest: ${numE(answer)}`], [`Ghép được <b>${sh}</b>.`, `We can build <b>${sh}</b>.`], { q: C });
    push(1, ["Thử mọi cặp đoạn?", "Try every pair of pieces?"], ["Với độ dài 30 thì vẫn chạy được: khoảng <b>200.000 cặp</b>. Nhưng dài hơn là hỏng ngay.", "At length 30 it still runs: about <b>200,000 pairs</b>. Any longer and it breaks down."], {});
    push(1, ["Chỉ ghép hai phần soi gương?", "Just join two mirrored parts?"], ["Chưa đủ. Ở giữa còn có thể <b>chèn một chuỗi đối xứng</b> nữa.", "Not enough. There may still be <b>a palindrome in between</b>."], {});
    push(2, ["Hình dạng: gương, giữa, gương", "The shape: mirror, middle, mirror"], ["Phần giữa nằm trọn trong <b>một chuỗi</b>: ngay sau gương ở s, hoặc ngay trước gương ở t.", "The middle lies in <b>one string</b>: right after the mirror in s, or right before it in t."], { q: C, lines: [5, 6] });
    push(2, [`Chỉ dùng s: ${num(b1)}`, `Using s alone: ${numE(b1)}`], ["Chuỗi đối xứng dài nhất nằm trong s.", "The longest palindrome inside s."], { q: C1, b: b1, lines: [0, 2] });
    push(2, b2 > b1 ? [`Chỉ dùng t: ${num(b2)}`, `Using t alone: ${numE(b2)}`] : ["Chỉ dùng t: không dài hơn", "Using t alone: no longer"], b2 > b1 ? ["Tốt hơn, ghi lại.", "Better, so record it."] : [`Vẫn giữ <b>${num(b2)}</b>.`, `Still <b>${numE(b2)}</b>.`], { q: C2, b: b2, lines: [1, 2] });
    if (sm) cs.slice(0, 9).forEach((c) => push(2, [`Bắt đầu từ chữ ${s[c.q.sf]}: gương dài ${num(c.q.k)}`, `Start at letter ${s[c.q.sf]}: mirror of ${numE(c.q.k)}`], [`2 · ${c.q.k} + giữa ${c.q.p} = <b>${num(c.v)}</b>${c.v > c.o ? ". Kỷ lục mới!" : `, không hơn ${num(c.o)}.`}`, `2 · ${c.q.k} + middle ${c.q.p} = <b>${numE(c.v)}</b>${c.v > c.o ? ". A new record!" : `, not above ${numE(c.o)}.`}`], { q: c.q, b: c.b, lines: [3, 4, 5, 6] })); if (sm && !cs.length) push(2, ["Không có chữ nào chung", "No letter in common"], ["Không soi gương được, nên chỉ dùng <b>một chuỗi</b>.", "No mirror is possible, so <b>one string alone</b> it is."], { q: C, b: best, lines: [3] }); if (sm && cs.length > 9) push(2, ["Thử hết các chỗ còn lại", "Try all remaining places"], [`Dài nhất vẫn tìm được là <b>${num(answer)}</b>.`, `The longest found is <b>${numE(answer)}</b>.`], { q: C, b: best, lines: [3, 4, 5, 6] });
    end([`Dài nhất: <b>${sh}</b>, ${num(answer)} chữ.`, `The longest: <b>${sh}</b>, ${numE(answer)} letter${es(answer)}.`], ["Lập bảng cho k thì mất <b>O(n · m + n² + m²)</b>.", "With a table for k this takes <b>O(n · m + n² + m²)</b>."], ["Hãy đoán <b>hình dạng của đáp án</b> trước khi viết code.", "Work out <b>the shape of the answer</b> before writing code."], { q: C, b: best, lines: [6] });
    return { answer, steps, s, t, sm };
  },

  draw(st, g, { s, t, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(strings too long to draw)"]); else { const q = st.q, S = [...s], T = [...t], mx = Math.max(s.length, t.length), ma = Math.min(42, (W - 20) / mx), sL = (i) => (!q ? "" : i >= q.sf && i < q.sf + q.k ? "g0!" : q.ms && i >= q.sf + q.k && i < q.sf + q.k + q.p ? "g3!" : "-"), tL = (j) => (!q ? "" : j <= q.tl && j > q.tl - q.k ? "g1!" : !q.ms && j <= q.tl - q.k && j > q.tl - q.k - q.p ? "g3!" : "-");
    note("sn", ["chuỗi s:", "string s:"], { size: 13 }); cells("s", S, (v, i) => sL(i), { idx: false, max: ma, h: 34 }); note("tn", ["chuỗi t:", "string t:"], { size: 13 }); cells("t", T, (v, j) => tL(j), { idx: false, max: ma, h: 34 }); note("rn", ["ghép lại:", "joined:"], { size: 13 });
    if (q) { const A = S.slice(q.sf, q.sf + q.k), B = q.ms ? S.slice(q.sf + q.k, q.sf + q.k + q.p) : T.slice(q.tl - q.k - q.p + 1, q.tl - q.k + 1), J = [...A, ...B, ...[...A].reverse()]; cells("j", J, (_, i) => (st.done ? "g2" : i < q.k ? "g0" : i < q.k + q.p ? "g3" : "g1"), { idx: false, max: 40, h: 36 }); } else y += 44; note("lg", ["xanh, cam: soi gương; tím: phần giữa", "blue, orange: mirror; purple: middle"], { size: 13 }); if (st.b != null && !st.done) chips("z", [[`tốt nhất: ${st.b}`, `best: ${st.b}`]], () => "g4"); }
    if (st.done) ans([`dài ${answer}`, `length ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
