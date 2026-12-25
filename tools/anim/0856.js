const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 856, Score of Parentheses. Points are only born in an innermost pair (). Every pair around it doubles them, so a core sitting d pairs deep is worth 2 to the power d, and the score is the sum. Viewers play, pause, step or scrub, switch language, change speed and try random balanced brackets, up to seven pairs.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["(()(()))()"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["(())"] },
    ex1: { name: ["Đứng cạnh nhau", "Side by side"], input: ["()()()"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    let s = "", o = 0, c = 0; const n = r(1, 7); while (c < n) { if (o < n && (o === c || r(0, 1))) { s += "("; o++; } else { s += ")"; c++; } } return [s];
  },
  code: [
    ["điểm = 0, sâu = 0", "score = 0, depth = 0"],
    ["với mỗi ký tự:", "for each character:"],
    ["    \"(\": sâu += 1", "    \"(\": depth += 1"],
    ["    \")\": sâu −= 1", "    \")\": depth −= 1"],
    ["        ngay trước là \"(\":     điểm += 2^sâu", "        just before it is \"(\":     score += 2^depth"],
    ["trả về điểm", "return score"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, st = [], F = []; let d = 0, answer = 0, mx = 0; const C = []; for (let i = 0; i < n; i++) { if (s[i] === "(") { st.push(i); d++; mx = Math.max(mx, d); } else { const a = st.pop(); d--; F.push([a, i, d]); if (s[i - 1] === "(") { answer += 2 ** d; C.push({ i, d, v: 2 ** d, sum: answer }); } } } const k = C.length, pr = n / 2, sm = n <= 16 && mx <= 6, sz = Math.min(...C.map((c) => c.d));
    push(0, ["Điểm của một dãy ngoặc", "The score of brackets"], ["<b>()</b> được 1 điểm. Hai khối <b>đứng cạnh nhau thì cộng</b>. Bọc một khối trong một cặp ngoặc thì <b>điểm nhân đôi</b>. Cả dãy được bao nhiêu?", "<b>()</b> scores 1. Blocks <b>side by side add up</b>. Wrapping a block in a pair <b>doubles its score</b>. What does the whole string score?"], { z: 0 });
    push(0, [`Được ${num(answer)} điểm`, `The score is ${numE(answer)}`], ["Mỗi khung là một cặp ngoặc bọc phần bên trong.", "Each frame is one pair around what is inside."], { z: 0 });
    push(1, ["Đếm số cặp ngoặc?", "Count the pairs?"], pr !== answer ? [`Có ${num(pr)} cặp, và ${num(k)} cặp <b>()</b> trong cùng, nhưng điểm là ${num(answer)}. Cặp bọc ngoài không <b>cộng</b> mà <b>nhân đôi</b>. Tính theo từng lớp bọc thì phải quét lại nhiều lần.`, `There are ${numE(pr)} pairs and ${numE(k)} innermost <b>()</b>, but the score is ${numE(answer)}. An outer pair does not <b>add</b>, it <b>doubles</b>. Working layer by layer scans the string again and again.`] : ["Ở đây trùng nhau, nhưng cặp bọc ngoài <b>không cộng</b> mà <b>nhân đôi</b>, nên thường thì sai. Tính theo từng lớp bọc thì phải quét lại nhiều lần.", "They match here, but an outer pair <b>doubles</b> instead of adding, so it is usually wrong. Working layer by layer scans the string again and again."], { z: 0 });
    push(2, ["Chỉ có () trong cùng sinh ra điểm", "Only the innermost () makes points"], ["Vì 2 × (A + B) = 2A + 2B, mỗi cặp <b>()</b> trong cùng được nhân đôi <b>một lần cho mỗi cặp bọc nó</b>. Bị bọc bởi d cặp thì đáng <b>2<sup>d</sup></b>.", "Since 2 × (A + B) = 2A + 2B, each innermost <b>()</b> is doubled <b>once per pair around it</b>. With d pairs around, it is worth <b>2<sup>d</sup></b>."], { z: 0, lines: [0] });
    if (sm) C.forEach((c, i) => push(2, [`Bị bọc bởi ${c.d} cặp: +${c.v}`, `${c.d} pair${es(c.d)} around it: +${c.v}`], [`Gặp <b>)</b> ngay sau <b>(</b>, lúc này độ sâu là ${c.d}. 2<sup>${c.d}</sup> = ${c.v}, tổng thành <b>${c.sum}</b>.`, `A <b>)</b> right after a <b>(</b>, with depth ${c.d}. 2<sup>${c.d}</sup> = ${c.v}, the total is <b>${c.sum}</b>.`], { z: i + 1, cur: i, at: c.i, lines: [1, 3, 4] })); else push(2, ["Đi một lượt từ trái sang phải", "One pass from left to right"], [`Có ${num(k)} cặp trong cùng, cặp nông nhất bị bọc ${num(sz)} lần.`, `There ${k === 1 ? "is" : "are"} ${numE(k)} innermost pair${es(k)}, the shallowest with ${numE(sz)} around it.`], { z: 0, lines: [1, 2, 3, 4] });
    end([k <= 8 ? `${C.map((c) => num(c.v)).join(" + ")}${k > 1 ? ` = <b>${num(answer)}</b>` : ""}.` : `Tổng: <b>${num(answer)}</b>.`, k <= 8 ? `${C.map((c) => numE(c.v)).join(" + ")}${k > 1 ? ` = <b>${numE(answer)}</b>` : ""}.` : `Total: <b>${numE(answer)}</b>.`], ["Một lượt, chỉ nhớ một số đếm độ sâu: <b>O(n)</b>, không cần ngăn xếp.", "One pass with a single depth counter: <b>O(n)</b>, no stack."], ["Luật lồng nhau hãy thử <b>khai triển ra</b>: có khi chỉ còn là một tổng đơn giản.", "Try to <b>expand</b> nested rules: what is left may be a plain sum."], { z: k });
    return { answer, steps, s: sm ? s : "", F: sm ? F : [], C, mx, sm, answer };
  },

  draw(st, g, { s, F, C, mx, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(dãy quá dài để vẽ)", "(string too long to draw)"]); else { const n = s.length, u = Math.min(34, (W - 16) / n), x0 = W / 2 - (n * u) / 2, X = (i) => x0 + (i + 0.5) * u, H = 32 + (mx - 1) * 20, cy = y + 6 + H / 2, core = new Map(C.map((c, k) => [c.i, k])); F.forEach(([a, b, d]) => { const k = core.get(b), on = k != null && k < st.z, hot = st.cur != null && a < st.at && b >= st.at; g.box("f" + a, (X(a) + X(b)) / 2, cy, (b - a + 1) * u - 3, H - d * 20, { r: 8, c: k != null ? (st.cur === k ? "g1" : on ? "g2" : "g0") : hot ? "g3" : "soft", fill: k != null ? "tint" : "none", on: st.cur === k && k != null || (hot && k == null), layer: 0 }); }); [...s].forEach((c, i) => g.text("c" + i, X(i), cy, c, { size: 19, bold: true })); const y2 = cy + H / 2 + 20; let d = 0; [...s].forEach((c, i) => { const v = c === "(" ? ++d : --d; g.text("d" + i, X(i), y2, String(v), { size: 12.5, c: st.at === i ? "g1" : "soft", bold: st.at === i }); }); g.text("dl", W / 2, y2 + 18, ["độ sâu sau mỗi ký tự", "depth after each character"], { size: 12, c: "soft" }); y = y2 + 36; chips("v", C.map((c, k) => (k < st.z ? (c.d ? `2${"⁰¹²³⁴⁵⁶"[c.d]} = ${c.v}` : "1") : "?")), (v, k) => (st.cur === k ? "g1!" : k < st.z ? "g2" : ""), { size: 14, h: 28 }); note("sm", [`tổng: ${st.z ? C[st.z - 1].sum : 0}`, `total: ${st.z ? C[st.z - 1].sum : 0}`], { size: 14, bold: true }); }
    if (st.done) ans([`${answer} điểm`, `score ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
