const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3858, Minimum Bitwise OR From Grid. Avoiding a high bit beats everything the lower bits can add, so go from the highest bit down and forbid it whenever every row still has a usable number. Viewers play, pause, step or scrub, switch language, change speed and try random grids.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[9, 6, 12], [10, 4, 13], [3, 14, 6]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 5], [2, 4]]] },
    ex1: { name: ["Một hàng", "One row"], input: [[[7, 9, 8]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(1, 4), n = r(1, 3); return [Array.from({ length: m }, () => arr(n, () => r(1, 15)))];
  },
  code: [
    ["cấm = 0,   kết_quả = 0", "banned = 0,   result = 0"],
    ["với mỗi bit từ cao xuống thấp:", "for each bit from high to low:"],
    ["    thử = cấm + bit này", "    trial = banned + this bit"],
    ["    nếu hàng nào cũng còn số v có  v AND thử = 0:", "    if every row still has a v with  v AND trial = 0:"],
    ["        cấm = thử                       (tránh được bit này)", "        banned = trial                 (this bit is avoided)"],
    ["    không thì:  kết_quả += bit này       (bắt buộc phải có)", "    otherwise:  result += this bit    (it is unavoidable)"],
    ["return kết_quả", "return result"],
  ],

  record([G]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const top = Math.max(...G.flat()), B = Math.max(3, top.toString(2).length), bin = (v) => v.toString(2).padStart(B, "0"), log = []; let ban = 0, answer = 0; for (let b = B - 1; b >= 0; b--) { const t = ban | (1 << b), row = G.findIndex((q) => !q.some((v) => !(v & t))); if (row < 0) ban = t; else answer |= 1 << b; log.push({ b, ok: row < 0, row, t, ban, ans: answer }); }
    const pick = G.map((q) => q.findIndex((v) => !(v & ban))), pv = G.map((q, i) => q[pick[i]]), or = pv.slice(0, 8).join(" OR "), kinds = (l) => log.filter((x) => x.b >= l).map((x) => [x.b, x.ok]);
    push(0, ["Mỗi hàng chọn một số", "Pick one number per row"], ["Lấy <b>OR</b> của các số đã chọn: bit nào có trong ít nhất một số thì có trong kết quả. Muốn kết quả nhỏ nhất.", "Take the <b>OR</b> of the picks: a bit is in the result if any pick has it. We want the smallest result."], { t: 0, kd: [] });
    push(0, [`Nhỏ nhất là ${answer}`, `The smallest is ${answer}`], G.length > 1 ? [`${or} = <b>${answer}</b>.`, `${or} = <b>${answer}</b>.`] : [`Chọn <b>${answer}</b>.`, `Pick <b>${answer}</b>.`], { t: 0, pk: true, kd: [] });
    push(1, ["Lấy số nhỏ nhất mỗi hàng?", "Take each row's smallest?"], (() => { const mn = G.map((q) => Math.min(...q)), o = mn.reduce((a, b) => a | b, 0); return o > answer ? [`${mn.slice(0, 6).join(" OR ")} = <b>${o}</b>, chưa phải nhỏ nhất.`, `${mn.slice(0, 6).join(" OR ")} = <b>${o}</b>, not the smallest.`] : ["Có thể sai: 1 và 2 cho OR bằng 3, còn <b>2 và 2 chỉ là 2</b>.", "It can fail: 1 and 2 give 3, while <b>2 and 2 give just 2</b>."]; })(), { t: 0, kd: [] });
    push(1, ["Thử mọi cách chọn?", "Try every choice?"], ["Số cách là nᵐ, <b>quá nhiều</b> khi có nhiều hàng.", "There are nᵐ choices, <b>far too many</b> with many rows."], { t: 0, kd: [] });
    push(2, ["Bit cao quan trọng nhất", "High bits matter most"], ["Tránh được một bit cao thì lợi hơn <b>mọi bit thấp cộng lại</b>. Vậy xét từ bit cao xuống.", "Avoiding one high bit gains more than <b>all lower bits together</b>. So go from high to low."], { t: 0, kd: [], lines: [0, 1] });
    log.slice(0, 10).forEach((l) => push(2, l.ok ? [`Bit ${1 << l.b}: cấm được`, `Bit ${1 << l.b}: can be banned`] : [`Bit ${1 << l.b}: không tránh được`, `Bit ${1 << l.b}: unavoidable`], l.ok ? ["Hàng nào cũng <b>còn số dùng được</b>. Từ giờ cấm luôn bit này.", "Every row <b>still has a usable number</b>. Ban this bit for good."] : [`Hàng ${l.row + 1} sẽ không còn số nào. Đành nhận bit này: kết quả = <b>${l.ans}</b>.`, `Row ${l.row + 1} would have nothing left. Accept the bit: result = <b>${l.ans}</b>.`], { t: l.t, kd: kinds(l.b), now: l.b, bad: l.ok ? null : l.row, r: l.ans, lines: l.ok ? [2, 3, 4] : [2, 3, 5] }));
    end([G.length > 1 ? `${or} = <b>${answer}</b>.` : `Đáp án là <b>${answer}</b>.`, G.length > 1 ? `${or} = <b>${answer}</b>.` : `The answer is <b>${answer}</b>.`], ["17 bit, mỗi bit <b>quét lưới một lần</b>.", "17 bits, each <b>one scan of the grid</b>."], ["Tối ưu một số nhị phân? <b>Quyết từng bit từ cao xuống</b>, mỗi lần hỏi: còn khả thi không?", "Optimizing a binary number? <b>Decide bit by bit from the top</b>, asking each time: is it still possible?"], { t: ban, kd: kinds(0), pk: true, r: answer, lines: [6] });
    return { answer, steps, G, B, pick, T: G.map((q) => q.map((v) => `${v}: ${bin(v)}`)) };
  },

  draw(st, g, { G, B, pick, T, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    note("tn", ["mỗi ô: số và các bit của nó", "each cell: a number and its bits"], { size: 13 });
    table("t", T, (v, i, j) => { const x = G[i][j], out = x & st.t; if (st.pk && pick[i] === j) return "g2!"; if (st.now != null) return out ? (i === st.bad ? "red" : "-") : "g0"; return out ? "-" : ""; }, { max: 104, h: 36, size: B > 5 ? 12.5 : 15 });
    if (st.kd.length || st.now != null) { const K = new Map(st.kd); note("bn", ["các bit: đỏ là bị cấm, cam là bắt buộc", "bits: red is banned, orange unavoidable"], { size: 13 }); chips("b", Array.from({ length: B }, (_, i) => String(1 << (B - 1 - i))), (v, i) => { const b = B - 1 - i, k = K.get(b); return (k === undefined ? "" : k ? "red" : "g1") + (b === st.now ? "!" : ""); }); }
    if (st.r != null) chips("r", [[`kết quả = ${st.r}`, `result = ${st.r}`]], () => "g1"); if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
