const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2042, Check if Numbers Are Ascending in a Sentence. Skip the words and compare each number with the one just before it. A sequence is strictly increasing exactly when every neighbour pair is, so one remembered value is enough. Viewers play, pause, step or scrub, switch language, change speed and try random sentences with 3 to 5 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["3 cats 9 dogs 12 fish and 40 birds"] },
    ex1: { name: ["Hai số bằng nhau", "Two equal numbers"], input: ["2 up 3 then 3 again"] },
    ex2: { name: ["Tụt xuống giữa chừng", "A drop midway"], input: ["at 7 51 pm low 50 then 60"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const P = ["cats", "and", "red", "box", "then", "at", "go"], o = []; let v = 0; const m = r(3, 5), b = r(0, 2) ? -1 : r(1, m - 1); for (let i = 0; i < m; i++) { v = i === b ? Math.max(1, v - r(0, 6)) : v + r(1, 14); o.push(String(v)); if (r(0, 3) || i === 0) o.push(P[r(0, 6)]); } return [o.join(" ")];
  },
  code: [
    ["trước = −1", "prev = −1"],
    ["với token trong câu:", "for token in the sentence:"],
    ["    nếu token là số:", "    if token is a number:"],
    ["        nếu số ≤ trước: trả về sai", "        if number ≤ prev: return false"],
    ["        trước = số", "        prev = number"],
    ["trả về đúng", "return true"],
  ],

  record([s]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const T = s.split(" "), isN = T.map((t) => /^\d/.test(t)), at = T.map((_, i) => i).filter((i) => isN[i]), N = at.map((i) => +T[i]); let answer = true, p = -1; const S = [];
    at.forEach((i, j) => { if (!answer) return; const v = +T[i]; if (v <= p) answer = false; S.push({ i, v, p, pi: j ? at[j - 1] : -1, ok: v > p }); p = v; });
    const u = [...new Set(N)].sort((a, b) => a - b).join(); if ((u === N.join()) !== answer) throw new Error("recorded run differs from sorting");
    const bad = S.findIndex((q) => !q.ok), str = N.findIndex((_, j) => j && !(String(N[j]) > String(N[j - 1]))), none = { i: -1, pi: -1, upto: -1 }, B = bad < 0 ? null : [N[bad - 1], N[bad]];
    push(0, ["Các số trong câu có tăng dần không?", "Do the numbers in the sentence go up?"], ["Chỉ xét các <b>số</b>, đọc từ trái sang. Mỗi số phải <b>lớn hơn hẳn</b> số trước nó.", "Only the <b>numbers</b> matter, read from the left. Each must be <b>strictly greater</b> than the one before."], none);
    push(0, answer ? ["Đáp án: đúng", "The answer: true"] : ["Đáp án: sai", "The answer: false"], answer ? [`${N.join(" &lt; ").replaceAll("&lt;", "<")}.`, `${N.join(" < ")}.`] : [`${B[1]} đứng sau ${B[0]} mà <b>không lớn hơn</b>.`, `${B[1]} comes after ${B[0]} and is <b>not greater</b>.`], { ...none, show: 1 });
    push(1, ["So hai cụm chữ số như so chữ?", "Compare the digits as text?"], str > 0 && (bad < 0 || str < bad) ? [`So như chữ thì "${N[str]}" đứng <b>trước</b> "${N[str - 1]}", vì "${String(N[str])[0]}" nhỏ hơn "${String(N[str - 1])[0]}". Vậy là báo sai nhầm.`, `As text, "${N[str]}" comes <b>before</b> "${N[str - 1]}", because "${String(N[str])[0]}" is less than "${String(N[str - 1])[0]}". That wrongly reports a drop.`] : ["Ở đây chưa sao, nhưng so như chữ thì \"12\" đứng trước \"9\". Phải <b>đổi ra số</b> rồi mới so.", "It does no harm here, but as text \"12\" comes before \"9\". <b>Convert to numbers</b> before comparing."], { ...none, pair: str > 0 && (bad < 0 || str < bad) ? [at[str - 1], at[str]] : null });
    push(1, ["Chỉ cần nhớ một số: số vừa gặp", "Remember one number: the last one met"], ["Mọi cặp <b>đứng cạnh nhau</b> đều tăng thì cả dãy tăng. Các từ chữ thì bỏ qua.", "If every <b>neighbouring</b> pair goes up, the whole sequence does. Skip the words."], none);
    push(2, ["Số trước = −1", "prev = −1"], ["Mọi số trong câu đều dương, nên số đầu tiên <b>luôn qua</b>.", "Every number in the sentence is positive, so the first one <b>always passes</b>."], { ...none, g: 1, p: -1, lines: [0] });
    S.forEach((q, j) => { const sk = T.slice(j ? at[j - 1] + 1 : 0, q.i), w = sk.length ? [`Bỏ qua ${sk.map((x) => `"${x}"`).join(", ")}. `, `Skip ${sk.map((x) => `"${x}"`).join(", ")}. `] : ["", ""], ps = q.p < 0 ? "−1" : q.p; push(2, q.ok ? [`${q.v} > ${ps}: tiếp tục`, `${q.v} > ${ps}: go on`] : [q.v === q.p ? `${q.v} = ${ps}: không tăng, dừng` : `${q.v} < ${ps}: tụt xuống, dừng`, q.v === q.p ? `${q.v} = ${ps}: no increase, stop` : `${q.v} < ${ps}: a drop, stop`], q.ok ? [`${w[0]}Từ giờ số trước là <b>${q.v}</b>.`, `${w[1]}From now on prev is <b>${q.v}</b>.`] : [`${w[0]}Một cặp hỏng là đủ để trả về <b>sai</b>.`, `${w[1]}One bad pair is enough to return <b>false</b>.`], { i: q.i, pi: q.pi, upto: q.i, g: 1, p: q.p, v: q.v, ok: q.ok, lines: q.ok ? [1, 2, 3, 4] : [1, 2, 3] }); });
    end(answer ? ["Cặp nào cũng tăng: <b>đúng</b>.", "Every pair goes up: <b>true</b>."] : [`${B[1]} không lớn hơn ${B[0]}: <b>sai</b>.`, `${B[1]} is not greater than ${B[0]}: <b>false</b>.`], ["Đọc câu một lần: <b>O(n)</b> thời gian; ngoài phần tách từ chỉ nhớ một số.", "The sentence is read once: <b>O(n)</b> time; apart from the split, one number is kept."], ["Kiểm tra dãy tăng chỉ cần so mỗi phần tử với <b>phần tử ngay trước</b>. Nhớ xem đề cho phép <b>bằng nhau</b> hay không.", "To check an increasing sequence, compare each element with the <b>one just before</b>. Mind whether <b>equal</b> values are allowed."], { i: -1, pi: -1, show: 1, lines: answer ? [5] : [3] });
    return { answer, steps, T, isN, bp: bad < 0 ? [] : [at[bad - 1], at[bad]] };
  },

  draw(st, g, { T, isN, bp, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    chips("t", T, (v, i) => (!isN[i] ? "line-" : st.show ? (bp.includes(i) ? "red#" : bp.length && i > bp[1] ? "soft" : "g2") : st.pair && st.pair.includes(i) ? "red" : i === st.i ? (st.ok ? "g1#" : "red#") : i === st.pi ? "g0#" : i < st.upto ? "g2" : "g0"), { min: 38, size: 16, h: 32 });
    if (st.pair) { const [a, b] = st.pair; y += 6; [[["so như chữ", "as text"], `"${T[b]}" < "${T[a]}"`, "red"], [["so như số", "as numbers"], `${T[b]} > ${T[a]}`, "g2"]].forEach(([w, t, c], i) => { g.text("pl" + i, W / 2 - 12, y + 18, w, { size: 14, a: "end" }); g.box("pb" + i, W / 2 + 60, y + 18, 124, 30, { t, size: 16, bold: true, ...look(c) }); y += 38; }); }
    if (st.g && !st.done) { y += 22; const ps = st.p < 0 ? "−1" : String(st.p), my = y + 22; g.text("lp", W / 2 - 74, y - 10, ["số trước", "prev"], { size: 13 }); g.box("bp", W / 2 - 74, my, 64, 40, { t: ps, size: 20, bold: true, ...look("g0#") }); if (st.i >= 0) { g.text("lv", W / 2 + 74, y - 10, ["số đang đọc", "this number"], { size: 13 }); g.box("bv", W / 2 + 74, my, 64, 40, { t: String(st.v), size: 20, bold: true, ...look(st.ok ? "g1#" : "red#") }); g.text("sg", W / 2, my, st.ok ? "<" : st.v === st.p ? "=" : ">", { size: 26, bold: true, c: st.ok ? "g2" : "red" }); } y += 50; }
    if (st.done) ans(answer ? ["đúng", "true"] : ["sai", "false"]);
    g.text("floor", 0, y, "");
  },
};
