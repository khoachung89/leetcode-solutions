const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3340, Check Balanced String. Keep one number: add the digits at even positions, subtract those at odd positions. The string is balanced exactly when it ends at zero. Viewers play, pause, step or scrub, switch language, change speed and try random strings of 4 to 8 digits.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["571340"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["1234"] },
    ex1: { name: ["Độ dài lẻ", "Odd length"], input: ["24123"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const D = arr(r(4, 8), () => r(0, 6)); if (r(0, 1)) { const d = D.reduce((a, v, i) => a + (i % 2 ? -v : v), 0), i = d > 0 ? 1 : 0; D[i] = Math.min(9, D[i] + Math.abs(d)); } return [D.join("")];
  },
  code: [
    "diff = 0",
    "for i, ch in enumerate(num):",
    "    d = int(ch)",
    "    diff += d if i % 2 == 0 else -d",
    "return diff == 0",
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const D = [...s].map(Number), n = D.length, sum = (A) => A.reduce((a, v) => a + v, 0), E = D.filter((_, i) => i % 2 === 0), O = D.filter((_, i) => i % 2), e = sum(E), o = sum(O), h = n >> 1, h1 = sum(D.slice(0, h)), h2 = sum(D.slice(n - h)); let diff = 0, mx = 4; const S = D.map((d, i) => { diff += i % 2 ? -d : d; mx = Math.max(mx, Math.abs(diff)); return diff; }); const answer = diff === 0; if (answer !== (e === o)) throw new Error("the sums differ");
    push(0, ["Vị trí chẵn và vị trí lẻ có bằng nhau?", "Do even and odd positions match?"], ["Chuỗi <b>cân bằng</b> khi tổng chữ số ở các vị trí chẵn (0, 2, 4…) bằng tổng ở các vị trí lẻ (1, 3, 5…).", "A string is <b>balanced</b> when the digits at even positions (0, 2, 4…) add up to the same as those at odd positions (1, 3, 5…)."], { all: 1 });
    push(0, answer ? ["Cân bằng: true", "Balanced: true"] : ["Không cân bằng: false", "Not balanced: false"], [`Chẵn: ${E.join(" + ")} = <b>${e}</b>. Lẻ: ${O.join(" + ")} = <b>${o}</b>.`, `Even: ${E.join(" + ")} = <b>${e}</b>. Odd: ${O.join(" + ")} = <b>${o}</b>.`], { all: 1 });
    push(1, [`So nửa đầu với nửa sau? ${h1} và ${h2}`, `First half against second half? ${h1} and ${h2}`], [(h1 === h2) === answer ? "Ở đây tình cờ cho cùng kết luận, nhưng đó là <b>câu hỏi khác</b>: đề chia theo vị trí chẵn, lẻ." : `Hiểu vậy sẽ ra ${h1 === h2}, <b>sai</b>. Đề chia theo vị trí chẵn, lẻ, xen kẽ nhau.`, (h1 === h2) === answer ? "Here it happens to agree, but it is <b>another question</b>: the split is by even and odd positions." : `That reading gives ${h1 === h2}, which is <b>wrong</b>. The split is by even and odd positions, alternating.`], { half: h });
    push(1, ["Một hiệu số thay cho hai tổng", "One difference instead of two sums"], ["Vị trí chẵn thì <b>cộng</b>, vị trí lẻ thì <b>trừ</b>. Hai tổng bằng nhau đúng khi hiệu cuối cùng là <b>0</b>.", "<b>Add</b> at even positions, <b>subtract</b> at odd ones. The two sums are equal exactly when the final difference is <b>0</b>."], { all: 1, sg: 1 });
    push(2, ["Bắt đầu từ 0", "Start at 0"], ["Điểm đánh dấu đứng ở vạch 0.", "The marker stands on the 0 mark."], { i: -1, d: 0, lines: [0] });
    S.forEach((v, i) => push(2, [`Ô ${i} ${i % 2 ? "lẻ: trừ" : "chẵn: cộng"} ${D[i]}, hiệu ${num(v)}`, `Position ${i} is ${i % 2 ? "odd: subtract" : "even: add"} ${D[i]}, now ${num(v)}`], v === 0 ? ["Đang ở đúng <b>vạch 0</b>.", "Right on the <b>0 mark</b>."] : v > 0 ? [`Phía chẵn đang hơn <b>${v}</b>.`, `The even side is ahead by <b>${v}</b>.`] : [`Phía lẻ đang hơn <b>${-v}</b>.`, `The odd side is ahead by <b>${-v}</b>.`], { i, d: v, was: i ? S[i - 1] : 0, lines: [1, 2, 3] }));
    end(answer ? ["Hiệu bằng 0: <b>true</b>.", "The difference is 0: <b>true</b>."] : [`Hiệu là ${num(diff)}, khác 0: <b>false</b>.`, `The difference is ${num(diff)}, not 0: <b>false</b>.`], ["Đi qua chuỗi một lần: <b>O(n)</b> thời gian, <b>O(1)</b> bộ nhớ.", "One pass over the string: <b>O(n)</b> time, <b>O(1)</b> memory."], ["So hai tổng thì chỉ cần giữ <b>một hiệu số</b>. Tổng đan dấu cũng là dấu hiệu chia hết cho 11.", "To compare two sums, keep <b>one difference</b>. The alternating sum is also the test for divisibility by 11."], { i: n, d: diff, fin: 1, lines: [4] });
    return { answer, steps, D, mx };
  },

  draw(st, g, { D, mx, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const n = D.length, sg = st.half === undefined; y += 6;
    const R = cells("a", D, (v, i) => (st.half !== undefined ? (i < st.half ? "g3#" : i >= n - st.half ? "g4#" : "line") : st.all ? (i % 2 ? "g1#" : "g0#") : i > st.i ? "line" : (i % 2 ? "g1" : "g0") + (i === st.i ? "#" : "")), { max: 48 });
    if (sg && (st.sg || !st.all)) { D.forEach((v, i) => g.text("s" + i, R.X(i), y + 6, i % 2 ? "−" : "+", { size: 20, bold: true, c: i % 2 ? "g1" : "g0", dim: !st.all && i > st.i })); y += 24; }
    chips("l", sg ? [["vị trí chẵn", "even positions"], ["vị trí lẻ", "odd positions"]] : [["nửa đầu", "first half"], ["nửa sau", "second half"]], (v, i) => (sg ? (i ? "g1" : "g0") : i ? "g4" : "g3"), { size: 13.5, h: 26 });
    if (st.d !== undefined) { const ww = Math.min(W - 44, 520), X = (v) => W / 2 + v / mx * ww / 2, yy = y + 34, c = st.d === 0 ? "g2" : st.d > 0 ? "g0" : "g1", step = Math.max(1, Math.ceil(mx / 6)); g.line("ax", X(-mx), yy, X(mx), yy, { c: "line", w: 2 }); for (let v = -Math.floor(mx / step) * step; v <= mx; v += step) { g.line("k" + v, X(v), yy - 5, X(v), yy + 5, { c: v ? "line" : "g2", w: v ? 2 : 4 }); g.text("kt" + v, X(v), yy + 18, String(v).replace("-", "−"), { size: 12.5, bold: v === 0, c: v === 0 ? "g2" : undefined }); } g.box("mk", X(st.d), yy - 20, 36, 26, { t: String(st.d).replace("-", "−"), size: 15, bold: true, c, fill: "solid", r: 7 }); y += 66; }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
