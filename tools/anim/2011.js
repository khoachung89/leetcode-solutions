const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2011, Final Value of Variable After Performing Operations. Prefix and postfix differ only in the value the expression returns, which nobody reads here. The middle character alone says whether to add or subtract one. Viewers play, pause, step or scrub, switch language, change speed and try random lists of 4 to 8 operations.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["--X", "X++", "X++", "X++", "X--", "++X"]] },
    ex1: { name: ["Cộng trừ triệt tiêu nhau", "Everything cancels out"], input: [["X++", "++X", "--X", "X--"]] },
    ex2: { name: ["Chỉ toàn trừ", "Only subtracting"], input: [["--X", "X--", "--X"]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const P = ["--X", "X--", "++X", "X++"]; return [arr(r(4, 8), () => P[r(0, 3)])];
  },
  code: [
    ["X = 0", "X = 0"],
    ["với op trong operations:", "for op in operations:"],
    ["    nếu op[1] == \"+\": X += 1", "    if op[1] == \"+\": X += 1"],
    ["    không thì X −= 1", "    else X −= 1"],
    ["trả về X", "return X"],
  ],

  record([P]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = P.length, V = [0]; P.forEach((p) => V.push(V.at(-1) + (p[1] === "+" ? 1 : -1))); const answer = V.at(-1), plus = P.filter((p) => p === "++X" || p === "X++").length; if (2 * plus - n !== answer) throw new Error("recorded run differs from counting");
    const s = (x) => String(x).replace("-", "−"), pre = P.reduce((a, p) => a + (p === "++X" ? 1 : p === "--X" ? -1 : 0), 0), none = { i: -1, x: 0 };
    push(0, ["Bắt đầu từ 0, làm lần lượt từng thao tác", "Start from 0 and apply each operation"], ["Có bốn kiểu: <b>++X</b>, <b>X++</b> cộng 1; <b>--X</b>, <b>X--</b> trừ 1. Hỏi giá trị cuối cùng của X.", "There are four kinds: <b>++X</b> and <b>X++</b> add 1; <b>--X</b> and <b>X--</b> subtract 1. What is X at the end?"], none);
    push(0, [`Đáp án: ${s(answer)}`, `The answer: ${s(answer)}`], [`${plus} lần cộng, ${n - plus} lần trừ: ${plus} − ${n - plus} = <b>${s(answer)}</b>.`, `${plus} addition${es(plus)} and ${n - plus} subtraction${es(n - plus)}: ${plus} − ${n - plus} = <b>${s(answer)}</b>.`], { ...none, x: answer, show: 1 });
    push(1, ["X++ có khác ++X không?", "Does X++ differ from ++X?"], pre !== answer ? [`Nếu tưởng X++ và X-- "chưa làm gì ngay" rồi bỏ qua, sẽ ra <b>${s(pre)}</b>, sai. X vẫn đổi đủ 1.`, `Skipping X++ and X-- because they "do nothing yet" gives <b>${s(pre)}</b>, which is wrong. X still changes by 1.`] : ["Bỏ qua X++ và X-- thì ở đây tình cờ vẫn đúng, nhưng <b>sai về lý</b>: X vẫn đổi đủ 1.", "Skipping X++ and X-- happens to work here, but the reasoning is <b>wrong</b>: X still changes by 1."], { ...none, post: 1 });
    push(1, ["Chỉ cần nhìn ký tự ở giữa", "Just look at the middle character"], ["Trước hay sau chỉ khác ở giá trị <b>trả về</b>, mà ở đây không ai đọc. Cả bốn kiểu đều có dấu ở <b>vị trí 1</b>.", "Before or after only changes the value <b>returned</b>, and nobody reads it here. All four have their sign at <b>position 1</b>."], { ...none, mid: 1 });
    push(2, ["X = 0", "X = 0"], ["Chưa làm thao tác nào.", "No operation applied yet."], { ...none, g: 1, lines: [0] });
    P.forEach((p, i) => { const up = p[1] === "+"; push(2, [`${p}: X từ ${s(V[i])} thành ${s(V[i + 1])}`, `${p}: X goes from ${s(V[i])} to ${s(V[i + 1])}`], up ? ["Ký tự giữa là <b>+</b>: cộng 1.", "The middle character is <b>+</b>: add 1."] : ["Ký tự giữa là <b>−</b>: trừ 1.", "The middle character is <b>−</b>: subtract 1."], { i, x: V[i + 1], from: V[i], g: 1, up, lines: up ? [1, 2] : [1, 3] }); });
    end([`X = <b>${s(answer)}</b>.`, `X = <b>${s(answer)}</b>.`], ["Mỗi thao tác nhìn một ký tự: <b>O(n)</b> thời gian, O(1) bộ nhớ.", "One character per operation: <b>O(n)</b> time, O(1) memory."], ["Trước khi viết nhiều nhánh if, hãy tìm <b>đặc điểm chung</b> của các trường hợp: ở đây là một ký tự duy nhất.", "Before writing many branches, look for what the cases <b>have in common</b>: here it is one single character."], { i: -1, x: answer, g: 1, lines: [4] });
    return { answer, steps, P, n, lo: Math.min(...V) - 1, hi: Math.max(...V) + 1 };
  },

  draw(st, g, { P, n, lo, hi, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    chips("p", P, (v, i) => { const up = v[1] === "+", c = up ? "g2" : "red"; return i === st.i ? c + "#" : st.post ? (v[0] === "X" ? "g1!" : "soft") : st.show || st.done || i < st.i ? c : "g0"; }, { min: 58, size: 17, h: 32 });
    if (st.post) note("po", ["cam: những thao tác bị bỏ qua nhầm", "orange: the operations wrongly skipped"], { size: 13 });
    if (st.mid) { y += 6; const w = 40; ["++X", "X++", "--X", "X--"].forEach((op, i) => { const cx = W / 2 + (i % 2 ? 1 : -1) * 78, cy = y + 20 + Math.floor(i / 2) * 50; op.split("").forEach((ch, j) => g.box("q" + i + "_" + j, cx + (j - 1) * (w + 3), cy, w, 36, { t: ch === "-" ? "−" : ch, size: 20, bold: true, r: 6, ...look(j === 1 ? (ch === "+" ? "g2#" : "red#") : "line") })); }); y += 98; note("md", ["ô giữa luôn là dấu", "the middle box is always the sign"], { size: 13 }); }
    if (st.g) { y += 8; const V = []; for (let v = lo; v <= hi; v++) V.push(v); note("nl", ["giá trị của X", "the value of X"], { size: 13 }); if (st.i >= 0) y += 20; const R = cells("n", V.map((v) => String(v).replace("-", "−")), (v, i) => (V[i] === st.x ? (st.i >= 0 ? (st.up ? "g2#" : "red#") : st.done ? "g2#" : "g0#") : st.i >= 0 && V[i] === st.from ? "g0" : "line"), { max: 44, h: 36, idx: false }); if (st.i >= 0) { const a = R.X(st.from - lo), b = R.X(st.x - lo); g.line("ar", a, R.y - 21, b, R.y - 21, { bend: st.up ? 14 : -14, arrow: true, c: st.up ? "g2" : "red", w: 3 }); } y += 4; }
    if (st.done) ans(String(answer).replace("-", "−"));
    g.text("floor", 0, y, "");
  },
};
