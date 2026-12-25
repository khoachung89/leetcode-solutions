const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3271, Hash Divided String. Cut the word into equal pieces, add the letter numbers inside each piece, and wrap the sum around the alphabet to get one new letter. Viewers play, pause, step or scrub, switch language, change speed and try random short words.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["codingfun", 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["abcd", 2] },
    ex1: { name: ["Mỗi khúc một chữ", "One letter per piece"], input: ["zebra", 1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const k = r(1, 4), n = k * r(k > 2 ? 2 : 3, k > 2 ? 3 : 4); return [arr(n, () => String.fromCharCode(97 + r(0, 25))).join(""), k];
  },
  code: [
    ["kết quả = rỗng", "result = empty"],
    ["với mỗi khúc k chữ của s:", "for each piece of k letters of s:"],
    ["    tổng = cộng số thứ tự các chữ          (a = 0, b = 1, …, z = 25)", "    total = sum of the letter numbers          (a = 0, b = 1, …, z = 25)"],
    ["    thêm vào kết quả chữ có số   tổng mod 26", "    append the letter numbered   total mod 26"],
    ["trả về kết quả", "return result"],
  ],

  record([s, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = s.length / k, v = (c) => c.charCodeAt(0) - 97, sm = s.length <= 12, T = []; let answer = ""; for (let q = 0; q < m; q++) { const p = s.slice(q * k, q * k + k); let t = 0; for (const c of p) t += v(c); answer += String.fromCharCode(97 + t % 26); if (sm) T.push({ q, p, t }); } const sh = (w) => (w.length > 14 ? w.slice(0, 13) + "…" : w);
    push(0, [`Mỗi khúc ${num(k)} chữ biến thành một chữ`, `Every ${numE(k)} letter${es(k)} become${k === 1 ? "s" : ""} one`], ["Cộng số thứ tự của các chữ trong khúc (a = 0, …, z = 25), rồi <b>chia lấy dư cho 26</b>.", "Add the letters' numbers (a = 0, …, z = 25), then <b>take the remainder by 26</b>."], {});
    push(0, [`Kết quả là “${sh(answer)}”`, `The result is “${sh(answer)}”`], [`${num(s.length)} chữ thành ${num(m)} chữ.`, `${numE(s.length)} letter${es(s.length)} turn into ${numE(m)}.`], { r: m });
    push(1, ["Quên trừ đi chữ a?", "Forgetting to subtract a?"], ["Mã máy của a là 97, không phải 0. Cộng thẳng mã máy sẽ <b>ra chữ sai</b>.", "The machine code of a is 97, not 0. Adding raw codes <b>gives the wrong letter</b>."], {});
    push(2, ["Cứ làm đúng như đề", "Just do what it says"], ["Mỗi chữ thuộc đúng <b>một khúc</b>, đọc một lần là đủ.", "Every letter belongs to exactly <b>one piece</b>, so reading it once is enough."], { r: 0, al: true, lines: [0] });
    T.forEach((t) => { const L = answer[t.q]; push(2, [`Khúc “${t.p}”: tổng ${num(t.t)}`, `Piece “${t.p}”: total ${numE(t.t)}`], [`${[...t.p].map(v).join(" + ")} = <b>${num(t.t)}</b>.`, `${[...t.p].map(v).join(" + ")} = <b>${numE(t.t)}</b>.`], { q: t.q, r: t.q, al: true, hl: [...t.p].map(v), lines: [1, 2] }); push(2, [`${num(t.t)} mod 26 = ${num(t.t % 26)}: chữ ${L}`, `${numE(t.t)} mod 26 = ${numE(t.t % 26)}: letter ${L}`], [t.t >= 26 ? "Quá 25 thì <b>vòng lại từ a</b>." : "Chưa tới 26 nên giữ nguyên.", t.t >= 26 ? "Past 25 it <b>wraps around to a</b>." : "It is below 26, so it stays."], { q: t.q, r: t.q + 1, al: true, to: t.t % 26, lines: [3] }); }); if (!sm) push(2, ["Lần lượt từng khúc", "Piece by piece"], ["Cộng rồi lấy dư.", "Add, then take the remainder."], { lines: [1, 2, 3] });
    end([`Kết quả: <b>${sh(answer)}</b>.`, `The result: <b>${sh(answer)}</b>.`], ["Mỗi chữ đọc một lần: <b>O(n)</b>.", "Each letter is read once: <b>O(n)</b>."], ["Bài mô phỏng? Cẩn thận <b>đổi chữ sang số</b> và nhớ lấy dư.", "A simulation? Mind <b>turning letters into numbers</b> and the remainder."], { r: m, lines: [4] });
    return { answer, steps, s, k, sm };
  },

  draw(st, g, { s, k, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { const co = ["g0", "g1", "g3", "g4"], X = cells("s", [...s], (_, i) => { const q = Math.floor(i / k); return co[q % 4] + (q === st.q ? "!" : st.q != null ? "-" : ""); }, { idx: false, max: 42, h: 36 }); [...s].forEach((c, i) => g.text("v" + i, X.X(i), y + 5, c.charCodeAt(0) - 97, { size: 13 })); y += 18;
    if (st.r != null) { for (let q = 0; q < s.length / k; q++) { const x = (X.X(q * k) + X.X(q * k + k - 1)) / 2; g.line("a" + q, x, y, x, y + 14, { c: q < st.r ? "g2" : "line", w: 2.5, arrow: true }); g.box("r" + q, x, y + 34, 32, 32, { t: q < st.r ? answer[q] : "", size: 18, bold: true, r: 6, ...look(q >= st.r ? "-" : q === st.q ? "g2#" : "g2") }); } y += 58; }
    if (st.al) { note("n", ["bảng chữ cái, từ 0 tới 25:", "the alphabet, 0 to 25:"], { size: 13 }); const u = Math.min(36, (W - 8) / 13), y0 = y; for (let i = 0; i < 26; i++) { const x = W / 2 + (i % 13 - 6) * u, yy = y0 + 19 + Math.floor(i / 13) * 40; g.box("c" + i, x, yy, u - 3, 36, { t: "", r: 5, ...look(st.to === i ? "g2!" : st.hl && st.hl.includes(i) ? "g1!" : "") }); g.text("l" + i, x, yy - 7, String.fromCharCode(97 + i), { size: 14, bold: true }); g.text("i" + i, x, yy + 9, i, { size: 11.5 }); } y = y0 + 80; } }
    if (st.done) ans(answer.length > 14 ? ["xong", "done"] : [answer, answer]);
    g.text("floor", 0, y, "");
  },
};
