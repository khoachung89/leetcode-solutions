const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2980, Check if Bitwise OR Has Trailing Zeros. The last bit of an OR is 0 only when every chosen number ends in 0, so ask whether the array holds at least two even numbers. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 3 to 6 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[6, 5, 12, 3]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 4, 8, 16]] },
    ex1: { name: ["Chỉ một số chẵn", "Only one even number"], input: [[7, 1, 6]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 6), () => r(1, 15))];
  },
  code: [
    "evens = 0",
    "for x in nums:",
    "    if x % 2 == 0:",
    "        evens += 1",
    "return evens >= 2",
  ],

  record([A]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, B = Math.max(3, ...A.map((v) => v.toString(2).length)), all = A.reduce((a, v) => a | v, 0), E = A.map((_, i) => i).filter((i) => A[i] % 2 === 0); let plain = false; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (!((A[i] | A[j]) & 1)) plain = true;
    const pr = E.slice(0, 2), orv = plain ? A[pr[0]] | A[pr[1]] : 0;
    push(0, ["OR lại mà bit cuối vẫn là 0?", "An OR that still ends in 0?"], ["Chọn <b>ít nhất hai số</b> rồi OR theo bit. Có cách nào để kết quả <b>tận cùng là bit 0</b> không?", "Pick <b>at least two numbers</b> and OR them. Can the result <b>end in a 0 bit</b>?"], { i: -1 });
    push(0, plain ? ["Đáp án: true", "The answer: true"] : ["Đáp án: false", "The answer: false"], plain ? [`Chọn ${A[pr[0]]} và ${A[pr[1]]}: OR được <b>${orv}</b>, viết nhị phân là ${orv.toString(2)}.`, `Pick ${A[pr[0]]} and ${A[pr[1]]}: their OR is <b>${orv}</b>, or ${orv.toString(2)} in binary.`] : ["Chọn cách nào thì bit cuối cũng là 1.", "Whatever we pick, the last bit is 1."], { i: -1 });
    push(1, ["OR hết cả mảng rồi xem?", "OR the whole array and look?"], all & 1 ? [plain ? `Ra ${all}, bit cuối là 1. Nhưng kết luận “không có” là <b>sai</b>: đâu cần chọn hết.` : `Ra ${all}, bit cuối là 1. Nhưng <b>chưa kết luận được</b>: có thể chọn ít số hơn.`, plain ? `It gives ${all}, ending in 1. Yet “impossible” is <b>wrong</b>: we need not pick them all.` : `It gives ${all}, ending in 1. But that <b>proves nothing yet</b>: we may pick fewer.`] : [`Ra ${all}, bit cuối là 0. Lần này đúng, nhưng thêm một số lẻ là <b>hỏng ngay</b>.`, `It gives ${all}, ending in 0. Right this time, but one odd number would <b>spoil it</b>.`], { i: -1, or: all, sel: A.map((_, i) => i) });
    push(1, ["Chỉ cần nhìn cột bit cuối", "Only the last column matters"], [`Có tới 2ⁿ cách chọn, không cần thử. <b>Một số 1</b> trong cột là OR ra 1, nên mọi số được chọn phải <b>tận cùng bằng 0</b>, tức là số chẵn.`, `There are 2ⁿ ways to pick; no need to try them. <b>A single 1</b> in the column makes the OR 1, so every pick must <b>end in 0</b>: an even number.`], { i: -1, col: true });
    push(2, ["Đếm số chẵn, từ 0", "Count even numbers, from 0"], ["Cần <b>ít nhất hai</b>.", "We need <b>at least two</b>."], { i: -1, col: true, e: 0, k: 0, lines: [0] });
    let e = 0; A.forEach((x, i) => { const ev = x % 2 === 0; if (ev) e++; push(2, ev ? [`${x} chẵn: đếm ${e}`, `${x} is even: count ${e}`] : [`${x} lẻ: bỏ qua`, `${x} is odd: skip it`], ev ? [`Bit cuối là 0.${e === 2 ? " <b>Đủ hai số rồi.</b>" : ""}`, `Its last bit is 0.${e === 2 ? " <b>That makes two.</b>" : ""}`] : ["Bit cuối là 1, chọn vào là hỏng.", "Its last bit is 1; picking it would spoil the OR."], { i, k: i + 1, col: true, e, lines: ev ? [1, 2, 3] : [1, 2] }); });
    const answer = e >= 2; if (answer !== plain) throw new Error("wrong answer");
    const fin = answer ? { or: orv, sel: pr } : {};
    push(2, answer ? [`Thử lại: ${A[pr[0]]} | ${A[pr[1]]} = ${orv}`, `Check: ${A[pr[0]]} | ${A[pr[1]]} = ${orv}`] : [`Chỉ có ${e} số chẵn`, `Only ${e} even number${es(e)}`], answer ? ["Hai số 0 OR với nhau vẫn là <b>0</b>.", "Two 0s OR together to <b>0</b>."] : ["Chọn hai số thì chắc chắn dính một số lẻ.", "Any two numbers must include an odd one."], { i: -1, k: n, col: true, e, ...fin, lines: [4] });
    end(answer ? [`<b>true</b>: có ${e} số chẵn.`, `<b>true</b>: there are ${e} even numbers.`] : [`<b>false</b>: chỉ có ${e} số chẵn.`, `<b>false</b>: only ${e} even number${es(e)}.`], ["Đếm một lượt: <b>O(n)</b> thời gian, <b>O(1)</b> bộ nhớ.", "One pass of counting: <b>O(n)</b> time, <b>O(1)</b> memory."], ["Gặp AND, OR, XOR: xét <b>từng bit riêng</b>. OR ra 0 chỉ khi <b>tất cả</b> đều là 0.", "With AND, OR, XOR, look at <b>one bit at a time</b>. An OR is 0 only when <b>all</b> are 0."], { i: -1, k: n, col: true, ...fin, lines: [4] });
    return { answer, steps, A, n, B };
  },

  draw(st, g, { A, n, B, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const bin = (v) => [...v.toString(2).padStart(B, "0")], has = st.or !== undefined, R = A.map(bin), sel = st.sel || [], sd = A.map(String), H = n > 5 ? 28 : 32;
    if (has) { R.push(bin(st.or)); sd.push("OR"); }
    table("b", R, (v, i, j) => { const last = j === B - 1; if (i === n) return last ? (v === "0" ? "g2#" : "red#") : "g3"; if (last && st.col) { if (i === st.i) return v === "0" ? "g2#" : "red#"; if (st.k === undefined || i < st.k) return v === "0" ? "g2" : "red"; return "g1"; } return i === st.i ? "g1" : sel.includes(i) ? "g3" : v === "1" ? "g0" : "line"; }, { side: sd, sw: 40, max: 46, h: H });
    if (st.col) note("k", ["cột cuối: 0 là chẵn, 1 là lẻ", "last column: 0 is even, 1 is odd"], { size: 13.5 });
    if (st.e !== undefined) note("e", [`số chẵn: ${st.e}`, `even numbers: ${st.e}`], { size: 16, bold: true, c: "g2" });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
