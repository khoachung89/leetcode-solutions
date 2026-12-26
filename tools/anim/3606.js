const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3606, Coupon Code Validator. Keep a coupon only when its code, its business line and its active flag all pass. Then sort by the rank of the line first and by the code second. One lookup table gives both the rank and the check that the line is valid. Viewers play, pause, step or scrub, switch language, change speed and try random lists of 4 to 7 coupons.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["b7", "SAVE@5", "A1", "", "B_2", "x9", "Q5"], ["electronics", "grocery", "pharmacy", "grocery", "electronics", "toys", "grocery"], [true, true, true, true, true, true, false]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["SAVE20", "", "PHARMA5", "SAVE@20"], ["restaurant", "grocery", "pharmacy", "restaurant"], [true, true, true, true]] },
    ex1: { name: ["Không phiếu nào hợp lệ", "No valid coupon"], input: [["a", "X_1", "a b"], ["toys", "pharmacy", "grocery"], [true, false, true]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(4, 7), pick = (a) => a[r(0, a.length - 1)]; return [arr(n, () => pick(["A1", "b7", "B_2", "SALE", "sale", "_9", "50OFF", "Q5", "x9", "", "A-1", "a b", "OFF!"])), arr(n, () => pick(["electronics", "grocery", "pharmacy", "restaurant", "electronics", "grocery", "pharmacy", "restaurant", "toys"])), arr(n, () => Math.random() < 0.8)];
  },
  code: [
    "order = {\"electronics\": 0, \"grocery\": 1, \"pharmacy\": 2, \"restaurant\": 3}",
    "valid = []",
    "for c, line, active in zip(code, businessLine, isActive):",
    "    if active and line in order and re.fullmatch(r\"[A-Za-z0-9_]+\", c):",
    "        valid.append((order[line], c))",
    "valid.sort()",
    "return [c for _, c in valid]",
  ],

  record([C, B, V]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const LN = ["electronics", "grocery", "pharmacy", "restaurant"], n = C.length, abc = (a, b) => (a < b ? -1 : a > b ? 1 : 0), ok = C.map((c, i) => [c.length > 0 && [...c].every((h) => "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_".includes(h)), LN.includes(B[i]), V[i]]);
    const answer = LN.flatMap((l) => C.filter((c, i) => B[i] === l && ok[i][0] && ok[i][2]).sort(abc)), good = C.map((_, i) => i).filter((i) => ok[i].every(Boolean)), byCode = good.map((i) => C[i]).sort(abc), esc = (s) => s.replace(/&/g, "&amp;"), show = (L) => L.map(esc).join(", ");
    push(0, ["Phiếu nào dùng được, xếp thế nào?", "Which coupons are valid, in what order?"], ["Mã chỉ gồm chữ, số, dấu _ và không rỗng. Ngành phải là một trong <b>bốn ngành</b> cho phép. Phiếu phải đang bật. Xếp theo <b>ngành</b> trước, rồi theo <b>mã</b>.", "A code has only letters, digits or _ and is not empty. The line must be one of <b>four allowed</b>. The coupon must be on. Sort by <b>line</b> first, then by <b>code</b>."], { i: -1 });
    push(0, answer.length ? [`Có ${answer.length} phiếu hợp lệ`, `${answer.length} valid coupon${es(answer.length)}`] : ["Không phiếu nào hợp lệ", "No coupon is valid"], answer.length ? [`Theo thứ tự: <b>${show(answer)}</b>.`, `In order: <b>${show(answer)}</b>.`] : ["Trả về danh sách rỗng.", "Return an empty list."], { i: -1, out: answer });
    const bad = byCode.join("\n") !== answer.join("\n");
    push(1, ["Lọc xong rồi xếp theo mã?", "Filter, then sort by code?"], bad ? [`Được <b>${show(byCode)}</b>. Sai, vì ngành phải xét trước: đáp án là ${show(answer)}.`, `That gives <b>${show(byCode)}</b>. Wrong, because the line comes first: the answer is ${show(answer)}.`] : ["Lần này không lộ lỗi, nhưng khi các ngành khác nhau thì thứ tự sẽ sai vì ngành phải xét trước.", "No harm this time, but with several lines the order goes wrong, because the line comes first."], { i: -1, out: byCode, bad });
    push(1, ["Đổi mỗi ngành thành một hạng", "Turn each line into a rank"], ["Bảng tra: electronics 0, grocery 1, pharmacy 2, restaurant 3. Không có trong bảng là <b>ngành không hợp lệ</b>. Sắp xếp theo cặp <b>(hạng, mã)</b>.", "A table: electronics 0, grocery 1, pharmacy 2, restaurant 3. Not in the table means <b>not allowed</b>. Sort by the pair <b>(rank, code)</b>."], { i: -1, lines: [0, 1] });
    const run = [];
    C.forEach((c, i) => { const [a, b, v] = ok[i], fine = v && b && a, rk = LN.indexOf(B[i]); if (fine) run.push([rk, c, i]); const wv = [], we = []; if (!a) { wv.push(c === "" ? "mã rỗng" : "mã có ký tự lạ"); we.push(c === "" ? "the code is empty" : "the code has a forbidden character"); } if (!b) { wv.push("ngành không có trong bảng"); we.push("the line is not in the table"); } if (!v) { wv.push("phiếu đang tắt"); we.push("the coupon is off"); }
    push(2, fine ? [`Phiếu ${i + 1}: hợp lệ`, `Coupon ${i + 1}: valid`] : [`Phiếu ${i + 1}: loại`, `Coupon ${i + 1}: rejected`], fine ? [`Qua cả ba điều kiện. Giữ cặp <b>(${rk}, ${esc(c)})</b>.`, `It passes all three checks. Keep the pair <b>(${rk}, ${esc(c)})</b>.`] : [`Lý do: ${wv.join(", ")}.`, `Reason: ${we.join(", ")}.`], { i, kept: run.map((x) => `(${x[0]}, ${x[1]})`), lines: fine ? [2, 3, 4] : [2, 3] }); });
    run.sort((a, b) => a[0] - b[0] || abc(a[1], b[1]));
    if (run.map((x) => x[1]).join("\n") !== answer.join("\n")) throw new Error("recorded run differs from the group by group answer");
    push(2, run.length > 1 ? ["Xếp theo (hạng, mã)", "Sort by (rank, code)"] : ["Không cần xếp", "Nothing to sort"], run.length > 1 ? ["Hạng nhỏ đứng trước. Cùng hạng thì so mã, theo bảng ký tự: chữ số, chữ hoa, dấu _, rồi chữ thường.", "The smaller rank goes first. With equal ranks compare the codes in character order: digits, capitals, _, then small letters."] : [run.length ? "Chỉ có một phiếu hợp lệ." : "Không có phiếu nào được giữ lại.", run.length ? "There is only one valid coupon." : "No coupon was kept."], { i: n, kept: run.map((x) => `(${x[0]}, ${x[1]})`), sorted: true, lines: [5] });
    end(answer.length ? [`Kết quả: <b>${show(answer)}</b>.`, `The result: <b>${show(answer)}</b>.`] : ["Kết quả là danh sách <b>rỗng</b>.", "The result is an <b>empty</b> list."], ["Lọc một lượt, rồi sắp xếp: <b>O(n log n)</b> lần so sánh.", "One pass to filter, then a sort: <b>O(n log n)</b> comparisons."], ["Thứ tự riêng thì đổi thành <b>hạng</b> bằng bảng tra, rồi xếp theo <b>cặp khóa</b>. Bảng đó cũng kiểm tra luôn tính hợp lệ.", "For a custom order, turn values into a <b>rank</b> with a table and sort by a <b>pair of keys</b>. The same table checks validity."], { i: n, out: answer, lines: [6] });
    return { answer, steps, C, B, V, ok };
  },

  draw(st, g, { C, B, V, ok }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const cw = [82, 104, 50, 34], tot = cw.reduce((a, v) => a + v, 0), sc = Math.min(1.3, (W - 8) / tot), xs = cw.map((w, j) => W / 2 - tot * sc / 2 + (cw.slice(0, j).reduce((a, v) => a + v, 0) + w / 2) * sc), all = st.out && !st.bad;
    [["mã", "code"], ["ngành", "line"], ["bật", "on"]].forEach((t, j) => g.text("h" + j, xs[j], 14, t, { size: 13.5 }));
    y = 26;
    C.forEach((c, i) => { const cy = y + 14, seen = i <= st.i || st.out, fine = ok[i].every(Boolean); [c === "" ? ["(rỗng)", "(empty)"] : c, B[i], V[i] ? ["có", "yes"] : ["không", "no"]].forEach((t, j) => { const fail = seen && !ok[i][j]; g.box("c" + i + "_" + j, xs[j], cy, cw[j] * sc - 4, 27, { t, size: j === 1 ? 14 : 14.5, bold: j === 0, r: 6, ...look(fail ? (i === st.i ? "red#" : "red") : i === st.i ? "g1#" : seen ? (fine ? "g2" : "line-") : "g0") }); }); g.text("k" + i, xs[3], cy, seen ? (fine ? "✓" : "✗") : "", { size: 17, bold: true, c: fine ? "g2" : "red" }); y += 31; });
    y += 6;
    const list = st.out || st.kept || [];
    note("o", st.bad ? ["xếp theo mã, sai thứ tự", "sorted by code, wrong order"] : st.out ? ["kết quả", "result"] : st.sorted ? ["đã xếp (hạng, mã)", "sorted (rank, code)"] : st.i < 0 ? " " : ["đã giữ (hạng, mã)", "kept (rank, code)"], { size: 13.5, c: st.bad ? "red" : undefined });
    if (list.length) chips("z", list, () => (st.bad ? "red" : st.out || st.sorted ? "g2#" : "g2"), { size: 14.5, min: Math.max(...list.map((v) => v.length)) * 10.5 + 18 }); else note("em", st.i < 0 && !st.out ? " " : ["(trống)", "(none)"], { size: 14 });
    g.text("floor", 0, y, "");
  },
};
