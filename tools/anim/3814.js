const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3814, Maximum Capacity Within Budget. Sort the machines by cost. The affordable partners of a machine are then a prefix, and a running maximum tells the best capacity in any prefix. Viewers play, pause, step or scrub, switch language, change speed and try random machines.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[6, 2, 9, 4, 3], [7, 4, 9, 2, 5], 10] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[4, 8, 5, 3], [1, 5, 2, 7], 8] },
    ex1: { name: ["Không mua nổi máy nào", "Nothing affordable"], input: [[5, 6], [10, 20], 5] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 7); return [arr(n, () => r(1, 9)), arr(n, () => r(1, 9)), r(1, 14)];
  },
  code: [
    ["sắp các máy theo giá tăng dần", "sort the machines by cost"],
    ["với mỗi máy i có giá < ngân sách:", "for each machine i with cost < budget:"],
    ["    tốt nhất = max(tốt nhất, công suất[i])            (mua một mình)", "    best = max(best, capacity[i])            (alone)"],
    ["    j = số máy đứng trước i có giá < ngân sách − giá[i]     (tìm nhị phân)", "    j = machines before i with cost < budget − cost[i]     (binary search)"],
    ["    nếu j > 0:   tốt nhất = max(tốt nhất, công suất[i] + lớn[j − 1])", "    if j > 0:   best = max(best, capacity[i] + top[j − 1])"],
    ["    lớn[i] = max(lớn[i − 1], công suất[i])", "    top[i] = max(top[i − 1], capacity[i])"],
    ["return tốt nhất", "return best"],
  ],

  record([C, P, B]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const I = C.map((c, i) => [c, P[i], i]).sort((a, b) => a[0] - b[0] || a[1] - b[1]), n = I.length, M = [], at = [], log = []; let best = 0, w = null, i = 0; for (; i < n && I[i][0] < B; i++) { const [c, p] = I[i]; let a = 0, b = i; while (a < b) { const m = (a + b) >> 1; if (I[m][0] < B - c) a = m + 1; else b = m; } const pt = a ? at[a - 1] : -1, v = p + (a ? M[a - 1] : 0), up = v > best; if (up) { best = v; w = [i, pt]; } if (i && M[i - 1] >= p) { M.push(M[i - 1]); at.push(at[i - 1]); } else { M.push(p); at.push(i); } if (i < 9) log.push({ i, j: a, pt, v, up, best }); } const answer = best, stop = i;
    push(0, ["Mua tối đa hai máy", "Buy at most two machines"], [`Tổng giá phải <b>nhỏ hơn hẳn ${B}</b>. Muốn tổng công suất lớn nhất.`, `The total cost must be <b>strictly less than ${B}</b>. We want the largest total capacity.`], {});
    push(0, [`Lớn nhất là ${answer}`, `The most is ${answer}`], w ? (w[1] >= 0 ? [`Giá ${I[w[1]][0]} + ${I[w[0]][0]} = ${I[w[1]][0] + I[w[0]][0]}, công suất ${I[w[1]][1]} + ${I[w[0]][1]} = <b>${answer}</b>.`, `Cost ${I[w[1]][0]} + ${I[w[0]][0]} = ${I[w[1]][0] + I[w[0]][0]}, capacity ${I[w[1]][1]} + ${I[w[0]][1]} = <b>${answer}</b>.`] : [`Mua một máy giá ${I[w[0]][0]}, công suất <b>${answer}</b>.`, `One machine of cost ${I[w[0]][0]} with capacity <b>${answer}</b>.`]) : ["Máy nào cũng quá đắt: <b>0</b>.", "Every machine is too expensive: <b>0</b>."], { w: w ? w.filter((x) => x >= 0) : [] });
    push(1, ["Thử mọi cặp máy?", "Try every pair?"], ["100.000 máy có <b>5 tỉ</b> cặp.", "100,000 machines make <b>5 billion</b> pairs."], {});
    push(1, ["Cứ chọn máy mạnh nhất trước?", "Take the strongest first?"], ["Máy mạnh nhất có thể ngốn hết tiền. Hai máy vừa <b>cộng lại có khi hơn</b>.", "The strongest may eat the budget. Two medium ones <b>may add up to more</b>."], {});
    push(2, ["Sắp theo giá", "Sort by cost"], ["Các máy đủ rẻ để ghép luôn là <b>một đoạn đầu</b>. Chỉ cần nhớ công suất lớn nhất của mỗi đoạn đầu.", "The partners we can afford are always <b>a prefix</b>. Remember the largest capacity of each prefix."], { k: 0, lines: [0] });
    log.forEach((l) => push(2, [`Máy giá ${I[l.i][0]}: còn ${B - I[l.i][0]}`, `Cost ${I[l.i][0]}: ${B - I[l.i][0]} left`], l.j ? [`${l.j} máy trước nó rẻ hơn ${B - I[l.i][0]}, mạnh nhất là ${I[l.pt][1]}. ${I[l.i][1]} + ${I[l.pt][1]} = <b>${l.v}</b>.`, `${l.j} earlier machine${es(l.j)} cost${l.j === 1 ? "s" : ""} less than ${B - I[l.i][0]}; the best has ${I[l.pt][1]}. ${I[l.i][1]} + ${I[l.pt][1]} = <b>${l.v}</b>.`] : [`Không ghép được máy nào trước nó. Một mình: <b>${l.v}</b>.`, `No earlier partner fits. Alone: <b>${l.v}</b>.`], { k: l.i + 1, at: l.i, j: l.j, pt: l.pt, best: l.best, lines: l.j ? [3, 4, 5] : [2, 5] }));
    if (stop < n && stop < 9) push(2, [`Giá ${I[stop][0]} không nhỏ hơn ${B}`, `Cost ${I[stop][0]} is not below ${B}`], ["Máy này và mọi máy sau đều <b>quá đắt</b>: dừng.", "This one and all after it are <b>too expensive</b>: stop."], { k: stop, bad: stop, best, lines: [1] });
    end([`Lớn nhất: <b>${answer}</b>.`, `The most: <b>${answer}</b>.`], ["Sắp xếp rồi mỗi máy một lần tìm nhị phân: <b>O(n log n)</b>.", "Sort, then one binary search each: <b>O(n log n)</b>."], ["Chọn hai thứ? <b>Cố định một</b>, và chuẩn bị sẵn câu trả lời tốt nhất cho thứ kia.", "Choosing two things? <b>Fix one</b> and have the best answer for the other ready."], { k: stop, best: answer, w: w ? w.filter((x) => x >= 0) : [], lines: [6] });
    return { answer, steps, I, M, B };
  },

  draw(st, g, { I, M, B, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    chips("b", [[`ngân sách: dưới ${B}`, `budget: below ${B}`]], () => "g3"); const has = (j) => (st.w && st.w.includes(j)) || j === st.at, L = [I.map((q) => q[0]), I.map((q) => q[1])], S = [["giá", "cost"], ["công suất", "capacity"]]; if (st.k != null) { L.push(I.map((_, j) => (j < st.k && M[j] != null ? M[j] : ""))); S.push(["lớn nhất", "largest"]); }
    note("sn", st.k != null ? ["các máy, sắp theo giá", "machines sorted by cost"] : ["các máy (đã sắp theo giá cho dễ nhìn)", "the machines (shown sorted by cost)"], { size: 13 });
    table("t", L, (v, i, j) => (i === 2 ? (v === "" ? "" : j === st.j - 1 ? "g1!" : "g1") : j === st.bad ? "red!" : has(j) ? "g2!" : j === st.pt ? (i ? "g1!" : "g0!") : st.j && j < st.j ? "g0" : ""), { side: S, sw: 66, max: 50, h: 34 });
    if (st.j) note("jn", ["xanh: các máy ghép được", "blue: partners that fit"], { size: 13 }); if (st.best != null) chips("z", [[`tốt nhất: ${st.best}`, `best: ${st.best}`]], () => "g2"); if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
