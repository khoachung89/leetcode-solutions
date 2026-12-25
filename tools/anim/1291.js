const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1291, Sequential Digits. Such a number is just a piece of the string 123456789, and there are only 36 pieces. Make them all, shorter first, and keep those inside the range; they come out already sorted. Viewers play, pause, step or scrub, switch language, change speed and try random ranges of numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [58, 400] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [1000, 13000] },
    ex1: { name: ["Không có số nào", "No such number"], input: [10, 11] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const a = r(10, 2000); return [a, a + r(0, r(0, 1) ? 300 : 6000)];
  },
  code: [
    ["chuỗi = \"123456789\"", "string = \"123456789\""],
    ["độ dài L từ số chữ số của low tới số chữ số của high          (ngắn hơn là nhỏ hơn):", "length L from the digits of low to the digits of high          (shorter means smaller):"],
    ["    cắt từng đoạn dài L, từ trái sang phải", "    cut every piece of length L, from left to right"],
    ["        nằm trong [low, high]     →     thêm vào kết quả", "        inside [low, high]     →     add to the result"],
    ["trả về kết quả          (đã tăng dần sẵn)", "return the result          (already increasing)"],
  ],

  record([lo, hi]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const D = "123456789", T = [], answer = []; for (let L = String(lo).length; L <= String(hi).length; L++) for (let s = 0; s + L <= 9; s++) { const v = +D.slice(s, s + L), ok = v >= lo && v <= hi; if (ok) answer.push(v); T.push({ s, L, v, ok, R: [...answer] }); } const sp = hi - lo + 1; let U = T; if (T.length > 14) { const ix = T.map((t, i) => i), g = ix.filter((i) => T[i].ok), k = new Set([0, ...g.slice(0, 8)]); const f = ix.find((i) => i > (g[g.length - 1] || 0) && !T[i].ok); if (f != null) k.add(f); U = [...k].sort((a, b) => a - b).map((i) => T[i]); }
    push(0, ["Các chữ số tăng đều 1", "Digits going up by 1"], [`Tìm mọi số từ <b>${num(lo)}</b> tới <b>${num(hi)}</b> mà mỗi chữ số hơn chữ số trước <b>đúng 1</b>, như 4567.`, `Find every number from <b>${numE(lo)}</b> to <b>${numE(hi)}</b> in which each digit is <b>exactly 1</b> more than the one before, like 4567.`], {});
    push(0, [`Có ${num(answer.length)} số`, `${numE(answer.length)} number${es(answer.length)}`], answer.length ? [answer.slice(0, 9).join(", ") + (answer.length > 9 ? "…" : "."), answer.slice(0, 9).join(", ") + (answer.length > 9 ? "…" : ".")] : ["Không số nào nằm trong khoảng.", "None lies in the range."], { R: answer });
    push(1, ["Kiểm tra từng số trong khoảng?", "Check every number in the range?"], [`Ở đây phải thử ${num(sp)} số. Khoảng có thể dài gần <b>1 tỉ</b>, mà số đạt thì cực kỳ hiếm.`, `Here that is ${numE(sp)} number${es(sp)}. The range may span nearly <b>1 billion</b>, while matches are extremely rare.`], {});
    push(2, ["Mỗi số như vậy là một đoạn của 123456789", "Each is a piece of 123456789"], ["Biết <b>độ dài</b> và <b>chữ số đầu</b> là biết cả số. Tất cả chỉ có <b>36</b> đoạn, nên cứ tạo ra hết rồi chọn.", "The <b>length</b> and the <b>first digit</b> fix the whole number. There are only <b>36</b> pieces, so make them all and choose."], { lines: [0] });
    U.forEach((t) => push(2, t.ok ? [`${num(t.v)}: lấy`, `${numE(t.v)}: keep`] : [`${num(t.v)}: ${t.v < lo ? "nhỏ quá" : "lớn quá"}`, `${numE(t.v)}: too ${t.v < lo ? "small" : "large"}`], t.ok ? [`Đoạn dài ${t.L}, nằm trong khoảng.`, `Length ${t.L}, inside the range.`] : [t.v < lo ? `Chưa tới ${num(lo)}.` : `Vượt quá ${num(hi)}.`, t.v < lo ? `Below ${numE(lo)}.` : `Above ${numE(hi)}.`], { s: t.s, L: t.L, ok: t.ok, R: t.R, lines: t.ok ? [1, 2, 3] : [1, 2] }));
    end([answer.length ? `${answer.length < 10 ? `<b>${answer.map((v) => num(v)).join("; ")}</b>` : `${num(answer.length)} số`}.` : "Danh sách rỗng.", answer.length ? `${answer.length < 10 ? `<b>${answer.map((v) => numE(v)).join("; ")}</b>` : `${numE(answer.length)} numbers`}.` : "An empty list."], ["Tối đa 36 đoạn: <b>O(1)</b>.", "At most 36 pieces: <b>O(1)</b>."], ["Đáp án ít và có quy luật? <b>Tạo ra đáp án</b> thay vì lọc cả khoảng.", "Few answers with a pattern? <b>Generate them</b> instead of filtering the range."], { R: answer, lines: [4] });
    return { answer, steps, lo, hi, lov: num(lo), loe: numE(lo), hiv: num(hi), hie: numE(hi), cn: num(answer.length), ce: numE(answer.length), answer };
  },

  draw(st, g, { lov, loe, hiv, hie, cn, ce, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const u = Math.min(42, (W - 16) / 9), x0 = W / 2 - 4.5 * u, yy = y + 24; for (let i = 0; i < 9; i++) { const w = st.s != null && i >= st.s && i < st.s + st.L; g.box("d" + i, x0 + (i + 0.5) * u, yy, u - 5, 34, { t: String(i + 1), size: 18, bold: true, r: 7, c: w ? (st.ok ? "g2" : "red") : "g0", fill: w ? "tint" : "pane" }); } if (st.s != null) g.box("w", x0 + (st.s + st.L / 2) * u, yy, st.L * u, 44, { t: "", r: 9, c: st.ok ? "g2" : "red", fill: "none", on: true, layer: 2 }); y = yy + 32; chips("r", [g.t([`từ ${lov} tới ${hiv}`, `${loe} to ${hie}`])], () => "g3", { size: 14, h: 26 }); if (st.R && st.R.length) chips("a", st.R.length > 16 ? st.R.slice(0, 15).map(String).concat(["…"]) : st.R.map(String), (v, i) => (st.ok && i === st.R.length - 1 ? "g2!" : "g2"), { size: 14, h: 27 });
    if (st.done) ans([`${cn} số`, `${ce} found`]);
    g.text("floor", 0, y, "");
  },
};
