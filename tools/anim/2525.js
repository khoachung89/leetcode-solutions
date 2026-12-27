const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2525, Categorize Box According to Criteria. Work out two separate yes or no answers, bulky and heavy, and read the label from the pair. The volume can pass the 32-bit limit, so it needs a wide integer. Viewers play, pause, step or scrub, switch language, change speed and try random boxes.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [2000, 3000, 800, 120] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [1000, 35, 700, 300] },
    ex1: { name: ["Chỉ một cạnh rất dài", "One very long side"], input: [10000, 2, 5, 40] },
    ex2: { name: ["Không thuộc loại nào", "Neither one"], input: [200, 50, 800, 50] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const s = () => r(1, 9) * [10, 100, 1000, 1000, 10000][r(0, 4)]; return [s(), s(), s(), r(1, 9) * r(5, 50)];
  },
  code: [
    "bulky = (max(length, width, height) >= 10**4",
    "         or length * width * height >= 10**9)",
    "heavy = mass >= 100",
    "if bulky and heavy: return \"Both\"",
    "if bulky: return \"Bulky\"",
    "if heavy: return \"Heavy\"",
    "return \"Neither\"",
  ],

  record([L, D, H, M]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const V = L * D * H, long = Math.max(L, D, H), A1 = long >= 1e4, A2 = V >= 1e9, bulky = A1 || A2, heavy = M >= 100;
    const answer = bulky && heavy ? "Both" : bulky ? "Bulky" : heavy ? "Heavy" : "Neither";
    const plain = ["Neither", "Heavy", "Bulky", "Both"][([L, D, H].some((v) => v > 9999) || BigInt(L) * BigInt(D) * BigInt(H) > 999999999n ? 2 : 0) + (M > 99 ? 1 : 0)];
    if (answer !== plain) throw new Error("recorded run differs from the table lookup");
    const w = Number(BigInt.asIntN(32, BigInt(L) * BigInt(D) * BigInt(H))), over = w !== V, wb = A1 || w >= 1e9, wl = wb && heavy ? "Both" : wb ? "Bulky" : heavy ? "Heavy" : "Neither";
    const vi = { Both: "cả hai", Bulky: "cồng kềnh", Heavy: "nặng", Neither: "không loại nào" }, all = { a: 1, b: 1, c: 1, cell: 1 };
    push(0, ["Dán nhãn cho chiếc hộp", "Put a label on the box"], ["<b>Cồng kềnh</b>: có cạnh từ 10.000, hoặc thể tích từ 10⁹. <b>Nặng</b>: khối lượng từ 100.", "<b>Bulky</b>: a side of 10,000 or more, or a volume of 10⁹ or more. <b>Heavy</b>: a mass of 100 or more."], {});
    push(0, [`Hộp này: "${answer}"`, `This box: "${answer}"`], [bulky || heavy ? `Hộp ${bulky ? "" : "không "}cồng kềnh ${bulky && heavy ? "và" : "nhưng"} ${heavy ? "" : "không "}nặng.` : "Hộp không cồng kềnh, cũng không nặng.", bulky || heavy ? `It is ${bulky ? "" : "not "}bulky ${bulky && heavy ? "and" : "but"} ${heavy ? "" : "not "}heavy.` : "It is neither bulky nor heavy."], all);
    push(1, over ? [`Nhân bằng số 32 bit: thể tích thành ${num(w)}`, `Multiply in 32 bits: the volume becomes ${numE(w)}`] : ["Thể tích có thể vượt số 32 bit", "The volume can pass the 32-bit limit"], over ? [`Thể tích thật là ${num(V)}, quá giới hạn khoảng 2,1 tỉ nên bị <b>tràn số</b>. ` + (wl === answer ? "Lần này nhãn vẫn đúng, nhưng chỉ là may mắn." : `Nhãn thành "${wl}": <b>sai</b>.`), `The true volume is ${numE(V)}, over the limit of about 2.1 billion, so it <b>overflows</b>. ` + (wl === answer ? "The label is still right here, but only by luck." : `The label becomes "${wl}": <b>wrong</b>.`)] : ["Mỗi cạnh tới 10⁵ nên thể tích tới <b>10¹⁵</b>, còn số 32 bit chỉ tới khoảng 2,1 tỉ. Hãy dùng số 64 bit.", "Sides go up to 10⁵, so the volume goes up to <b>10¹⁵</b>, while 32 bits stop at about 2.1 billion. Use 64 bits."], { bad: over ? w : undefined });
    push(1, ["Hai câu hỏi độc lập", "Two independent questions"], ["Hộp có cồng kềnh không? Có nặng không? Trả lời riêng <b>hai câu</b>, rồi tra bảng bốn ô.", "Is it bulky? Is it heavy? Answer the <b>two questions</b> apart, then look up one of four cells."], { tab: true });
    push(2, [`Cạnh dài nhất ${num(long)}: ${A1 ? "đủ" : "chưa đủ"} 10.000`, `Longest side ${numE(long)}: ${A1 ? "reaches" : "below"} 10,000`], A1 ? ["Chỉ cần <b>một</b> cạnh như vậy là hộp đã cồng kềnh.", "<b>One</b> such side is enough to make the box bulky."] : ["Chưa kết luận được, còn phải xem thể tích.", "That does not settle it. The volume still has to be checked."], { a: 1, now: "a", lines: [0] });
    push(2, [`Thể tích ${num(V)}: ${A2 ? "đủ" : "chưa đủ"} 10⁹`, `Volume ${numE(V)}: ${A2 ? "reaches" : "below"} 10⁹`], [`${num(L)} · ${num(D)} · ${num(H)}. ` + (bulky ? (A1 ? "Cạnh dài đã đủ, nên hộp <b>cồng kềnh</b>." : "Các cạnh đều ngắn, nhưng hộp vẫn <b>cồng kềnh</b>.") : "Cả hai điều kiện đều không đạt: <b>không cồng kềnh</b>."), `${numE(L)} · ${numE(D)} · ${numE(H)}. ` + (bulky ? (A1 ? "The long side already made the box <b>bulky</b>." : "No side is long, yet the box is <b>bulky</b>.") : "Both conditions fail: <b>not bulky</b>.")], { a: 1, b: 1, now: "b", lines: [1] });
    push(2, [`Khối lượng ${num(M)}: ${heavy ? "nặng" : "không nặng"}`, `Mass ${numE(M)}: ${heavy ? "heavy" : "not heavy"}`], [`${num(M)} ${heavy ? "≥" : "<"} 100. Câu này không liên quan tới kích thước.`, `${numE(M)} ${heavy ? "≥" : "<"} 100. This has nothing to do with the size.`], { a: 1, b: 1, c: 1, now: "c", lines: [2] });
    push(2, [`Tra bảng: "${answer}"`, `Look it up: "${answer}"`], [`Hàng "${bulky ? "cồng kềnh" : "không cồng kềnh"}", cột "${heavy ? "nặng" : "không nặng"}": ${vi[answer]}.`, `Row "${bulky ? "bulky" : "not bulky"}", column "${heavy ? "heavy" : "not heavy"}".`], { ...all, lines: [bulky && heavy ? 3 : bulky ? 4 : heavy ? 5 : 6] });
    end([`Nhãn là <b>"${answer}"</b>.`, `The label is <b>"${answer}"</b>.`], ["Vài phép so sánh: <b>O(1)</b> thời gian và bộ nhớ.", "A few comparisons: <b>O(1)</b> time and memory."], ["Tính <b>từng cờ đúng/sai</b> trước rồi mới chọn nhãn. Nhân nhiều số lớn thì nghĩ ngay tới <b>tràn số</b>.", "Work out <b>each yes or no flag</b> first, then pick the label. When multiplying large numbers, watch for <b>overflow</b>."], all);
    return { answer, steps, L, D, H, M, V, long, A1, A2, bulky, heavy, num: num, numE: numE };
  },

  draw(st, g, { L, D, H, M, V, long, A1, A2, bulky, heavy, num: vn, numE: en, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const N = (v) => g.t([vn(v), en(v)]), tall = 42, wd = Math.min(W - 8, 460), x0 = W / 2 - wd / 2;
    note("sz", [`${vn(L)} × ${vn(D)} × ${vn(H)}, khối lượng ${vn(M)}`, `${en(L)} × ${en(D)} × ${en(H)}, mass ${en(M)}`], { size: 15.5, bold: true, c: "ink" }); y += 2;
    [["a", ["cạnh dài nhất", "longest side"], long, "≥ 10⁴", A1], ["b", ["thể tích", "volume"], V, "≥ 10⁹", A2], ["c", ["khối lượng", "mass"], M, "≥ 100", heavy]].forEach(([k, nm, v, lim, ok]) => { const seen = st[k], bad = k === "b" && st.bad !== undefined, c = bad ? "red" : st.now === k ? "g1" : seen && ok ? "g2" : seen ? "soft" : "line", yy = y + tall / 2; g.box("r" + k, W / 2, yy, wd, tall - 5, { t: "", c, fill: c === "line" ? "pane" : "tint", on: st.now === k, r: 7 }); g.text("n" + k, x0 + 10, yy, g.t(nm), { a: "start", size: 13 }); g.text("v" + k, x0 + wd - 92, yy, bad ? N(st.bad) : seen ? N(v) : "?", { a: "end", size: 14, bold: true, c: bad ? "red" : "ink" }); g.text("l" + k, x0 + wd - 82, yy, lim, { a: "start", size: 13.5, c: "ink" }); if (seen) g.text("m" + k, x0 + wd - 16, yy, ok ? "✓" : "✗", { size: 18, bold: true, c: ok ? "g2" : "soft" }); y += tall; });
    y += 6;
    if (st.cell || st.tab || st.done) table("t", [["Neither", "Heavy"], ["Bulky", "Both"]], (v, i, j) => (st.cell && i === +bulky && j === +heavy ? "g2#" : "line"), { top: [["không nặng", "not heavy"], ["nặng", "heavy"]].map((v) => g.t(v)), side: [["không cồng kềnh", "not bulky"], ["cồng kềnh", "bulky"]].map((v) => g.t(v)), sw: 112, max: 100, h: 36 });
    if (st.done) ans('"' + answer + '"');
    g.text("floor", 0, y, "");
  },
};
