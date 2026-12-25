const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4022, K-th Digit in Infinite String. Skip whole groups of equal-length numbers, land on a number as if nothing were reversed, then mirror it inside its block of ten when that block runs backwards. Viewers play, pause, step or scrub, switch language, change speed and try random positions.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [225] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [15] },
    ex1: { name: ["Vị trí khổng lồ", "A huge position"], input: [1000000000000000] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(0, 2) ? r(1, 400) : r(1, 1000000000000000)];
  },
  code: [
    ["d = 1;   số_lượng = 9;   đầu = 1", "d = 1;   count = 9;   first = 1"],
    ["khi k > d · số_lượng:", "while k > d · count:"],
    ["    k −= d · số_lượng;   d += 1;   số_lượng ×= 10;   đầu ×= 10", "    k −= d · count;   d += 1;   count ×= 10;   first ×= 10"],
    ["vt = k − 1;   số = đầu + ⌊vt / d⌋", "pos = k − 1;   num = first + ⌊pos / d⌋"],
    ["nếu ⌊số / 10⌋ lẻ:   lật chữ số cuối: 9 − (số mod 10)", "if ⌊num / 10⌋ is odd:   mirror the last digit: 9 − (num mod 10)"],
    ["return chữ số thứ (vt mod d) của số", "return digit (pos mod d) of num"],
  ],

  record([K]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    let k = K, d = 1, c = 9, f = 1; const skip = []; while (k > d * c) { skip.push({ d, c, k, left: k - d * c }); k -= d * c; d++; c *= 10; f *= 10; }
    const pos = k - 1, up = f + Math.floor(pos / d), B = Math.floor(up / 10), odd = B % 2 === 1, x = odd ? 10 * B + 9 - up % 10 : up, at = pos % d, answer = +String(x)[at], q = Math.floor(pos / d);
    push(0, ["Chuỗi số, cứ một khối mười lại viết ngược", "Numbers in a row, every other ten reversed"], ["1 đến 9 viết xuôi, rồi <b>19, 18, …, 10</b> viết ngược, 20 đến 29 xuôi, 39 đến 30 ngược, cứ thế.", "1 to 9 go up, then <b>19, 18, …, 10</b> go down, 20 to 29 up, 39 to 30 down, and so on."], { intro: true });
    push(0, [`Chữ số thứ ${num(K)} là gì?`, `What is digit number ${numE(K)}?`], [`Viết liền tất cả lại, đếm từ 1. Chữ số cần tìm là <b>${answer}</b>.`, `Write them all together and count from 1. The digit we want is <b>${answer}</b>.`], { intro: true });
    push(1, ["Viết chuỗi ra rồi đếm?", "Write it out and count?"], ["k có thể tới <b>một triệu tỉ</b> (10¹⁵). Không thể viết hết chuỗi.", "k can be <b>a quadrillion</b> (10¹⁵). The string cannot be written out."], { intro: true });
    push(1, ["Viết ngược có làm rối vị trí?", "Do reversed blocks spoil the positions?"], ["Không. Số có mấy chữ số chỉ đổi ở 10, 100, 1.000…, đều là <b>đầu một khối</b>. Trong một khối, số nào cũng dài bằng nhau.", "No. The length only changes at 10, 100, 1,000…, always <b>the start of a block</b>. Inside a block all numbers have equal length."], { intro: true });
    push(2, ["Chia thành nhóm cùng độ dài", "Group the numbers by length"], ["9 số có 1 chữ số, 90 số có 2 chữ số, 900 số có 3 chữ số… Bỏ qua <b>cả nhóm một lần</b>.", "9 numbers with 1 digit, 90 with 2, 900 with 3… Skip <b>a whole group at a time</b>."], { g: 0, lines: [0] });
    const S = skip.length > 5 ? [0, 1, skip.length - 1] : skip.map((_, i) => i);
    S.forEach((i) => { const s = skip[i]; push(2, [`Bỏ nhóm ${s.d} chữ số`, `Skip the ${s.d}-digit group`], [`Nhóm này có ${s.d} × ${num(s.c)} = ${num(s.d * s.c)} chữ số, k = ${num(s.k)} lớn hơn. Còn lại <b>${num(s.left)}</b>.`, `It holds ${s.d} × ${numE(s.c)} = ${numE(s.d * s.c)} digits, and k = ${numE(s.k)} is larger. <b>${numE(s.left)}</b> left.`], { g: i, cut: true, lines: [1, 2] }); });
    push(2, [`Dừng ở nhóm ${d} chữ số`, `Stop at the ${d}-digit group`], [`k còn <b>${num(k)}</b>, không quá ${num(d * c)}: chữ số cần tìm ở trong nhóm này.`, `k is now <b>${numE(k)}</b>, not more than ${numE(d * c)}: the digit is inside this group.`], { g: skip.length, lines: [1] });
    push(2, ["Coi như không có gì viết ngược", "Pretend nothing is reversed"], [`Bỏ qua ${num(q)} số nữa: ${num(f)} + ${num(q)} = <b>${num(up)}</b>, và cần chữ số thứ ${at + 1} của số ở đây.`, `Skip ${numE(q)} more: ${numE(f)} + ${numE(q)} = <b>${numE(up)}</b>, and we need digit ${at + 1} of the number here.`], { blk: true, lines: [3] });
    push(2, odd ? ["Khối này viết ngược: soi gương", "This block is reversed: mirror it"] : ["Khối này viết xuôi: giữ nguyên", "This block goes up: keep it"], odd ? [`Khối ${num(B)} lẻ. Chữ số cuối ${up % 10} thành 9 − ${up % 10} = <b>${x % 10}</b>, nên số thật là <b>${num(x)}</b>.`, `Block ${numE(B)} is odd. The last digit ${up % 10} becomes 9 − ${up % 10} = <b>${x % 10}</b>, so the real number is <b>${numE(x)}</b>.`] : [`Khối ${num(B)} chẵn, nên số ở đó đúng là <b>${num(x)}</b>.`, `Block ${numE(B)} is even, so the number there really is <b>${numE(x)}</b>.`], { blk: true, real: true, lines: [4] });
    push(2, [`Lấy chữ số thứ ${at + 1}`, `Take digit ${at + 1}`], [`Trong ${num(x)}, chữ số thứ ${at + 1} là <b>${answer}</b>.`, `In ${numE(x)}, digit ${at + 1} is <b>${answer}</b>.`], { blk: true, real: true, dig: true, lines: [5] });
    end([`Chữ số cần tìm là <b>${answer}</b>.`, `The digit is <b>${answer}</b>.`], ["Nhiều nhất khoảng <b>14</b> nhóm phải bỏ qua, kể cả khi k = 10¹⁵.", "At most about <b>14</b> groups to skip, even for k = 10¹⁵."], ["Đổi thứ tự bên trong một khối <b>không làm khối dời chỗ</b>: tìm đúng khối trước, sửa vị trí trong khối sau.", "Reordering inside a block <b>does not move the block</b>: find the block first, then fix the place inside it."], { blk: true, real: true, dig: true, lines: [5] });
    return { answer, steps, K, d, up, x, B, odd, at };
  },

  draw(st, g, { K, d, up, x, B, odd, at, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    chips("k", [`k = ${K}`], () => "g0");
    if (st.intro) { [[1, 9, 0], [10, 19, 1], [20, 29, 0]].forEach(([a, b, o], r) => { const L = Array.from({ length: b - a + 1 }, (_, i) => (o ? b - i : a + i)); cells("r" + r, L, () => (o ? "g1" : "g2"), { idx: false, max: 34, h: 32, size: 15 }); note("rn" + r, o ? ["← viết ngược", "← reversed"] : ["viết xuôi →", "going up →"], { size: 13 }); }); }
    if (st.g !== undefined) { const lo = Math.max(0, st.g - 3), R = Array.from({ length: 5 }, (_, i) => { const e = lo + i + 1; const z = (v) => (e < 8 ? v + "0".repeat(e - 1) : `${v} × 10^${e - 1}`); return [e, z(9), z(9 * e)]; }); table("g", R, (v, i) => (lo + i < st.g ? "-" : lo + i === st.g ? (st.cut ? "red!" : "g2!") : ""), { top: [["độ dài", "length"], ["bao nhiêu số", "numbers"], ["bao nhiêu chữ số", "digits"]], max: 118, h: 30, size: 14 }); }
    if (st.blk) { const b0 = 10 * B, L = Array.from({ length: 10 }, (_, i) => (odd && st.real ? b0 + 9 - i : b0 + i)).filter((v) => v > 0), sh = (v) => (d < 4 ? v : "…" + v % 10), i0 = up - (B ? b0 : 1);
      note("bn", [`khối ${B}: các số ${B ? b0 : 1} đến ${b0 + 9}`, `block ${B}: numbers ${B ? b0 : 1} to ${b0 + 9}`]); for (let i = 0; i < L.length; i += 5) { cells("b" + i, L.slice(i, i + 5).map(sh), (v, j) => (i + j === i0 ? (st.real ? "g2!" : "g0!") : ""), { idx: false, max: 56, h: 34 }); y -= 3; } y += 6;
      if (st.real) note("on", odd ? ["khối lẻ: viết ngược", "odd block: reversed"] : ["khối chẵn: viết xuôi", "even block: going up"], { c: odd ? "g1" : "g2", bold: true });
      if (st.dig) cells("d", [...String(x)], (v, i) => (i === at ? "g1!" : ""), { idx: false, max: 40 }); }
    if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
