const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2343, Query Kth Smallest Trimmed Number. Sort by the last digit, then by the one before it, always keeping ties in their old order. After t rounds the list is sorted by its last t digits, so one sort answers every query. Viewers play, pause, step or scrub, switch language, change speed and try random short digit strings and queries.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["342", "125", "043", "325"], [[2, 1], [1, 2], [3, 2], [4, 3]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["102", "473", "251", "814"], [[1, 1], [2, 3], [4, 2], [1, 2]]] },
    ex1: { name: ["Bằng nhau hết", "All equal"], input: [["11", "11", "11"], [[1, 2], [2, 2], [3, 1]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 6), l = r(1, 4); return [arr(n, () => arr(l, () => r(0, 9)).join("")), arr(r(1, 5), () => [r(1, n), r(1, l)])];
  },
  code: [
    ["thứ tự = [0, 1, 2, …]          (chỉ số nhỏ đứng trước)", "order = [0, 1, 2, …]          (smaller index first)"],
    ["với t từ 1 tới độ dài:", "for t from 1 to the length:"],
    ["    xếp thứ tự theo chữ số thứ t từ phải sang,   bằng nhau thì giữ nguyên trước sau", "    sort order by the t-th digit from the right,   ties keep their old order"],
    ["    lưu lại:   xếp[t] = thứ tự", "    save it:   sorted[t] = order"],
    ["truy vấn (k, trim):   trả về xếp[trim][k − 1]", "query (k, trim):   return sorted[trim][k − 1]"],
  ],

  record([A, Q]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, l = A[0].length, O = [A.map((_, i) => i)]; for (let t = 1; t <= l; t++) O.push([...O[t - 1]].map((i, z) => [i, z]).sort((a, b) => +A[a[0]][l - t] - +A[b[0]][l - t] || a[1] - b[1]).map((x) => x[0])); const answer = Q.map(([k, t]) => O[t][k - 1]), sm = n <= 7 && l <= 6, id = O[0], qs = Q.slice(0, 6).map(([k, t], i) => [[`cắt ${t}, thứ ${k}`, `keep ${t}, rank ${k}`], answer[i]]);
    push(0, ["Cắt lấy đuôi rồi tìm số nhỏ thứ k", "Keep the tails, find the k-th smallest"], ["Truy vấn (k, trim): mỗi số chỉ giữ <b>trim chữ số cuối</b>, rồi hỏi số nhỏ thứ k là số nào. Bằng nhau thì chỉ số nhỏ hơn đứng trước.", "Query (k, trim): keep only the <b>last trim digits</b> of each, then ask which is the k-th smallest. Ties: smaller index first."], { o: id });
    push(0, [`Ví dụ: cắt còn ${num(Q[0][1])}, nhỏ thứ ${num(Q[0][0])}`, `For example keep ${numE(Q[0][1])}, rank ${numE(Q[0][0])}`], [`Đáp án là <b>chỉ số ${num(answer[0])}</b> trong mảng ban đầu.`, `The answer is <b>index ${numE(answer[0])}</b> in the original array.`], { o: O[Q[0][1]], t: Q[0][1], pick: Q[0][0] - 1 });
    push(1, ["Mỗi truy vấn sắp xếp lại một lần?", "Sort again for every query?"], ["Làm được, nhưng <b>lặp lại cùng một việc</b>. Và chuỗi có thể dài 100 chữ số, không đổi ra số được.", "It works, but <b>repeats the same job</b>. And strings may have 100 digits, too long for a number."], { o: id });
    push(2, ["Sắp xếp từ chữ số cuối", "Sort from the last digit"], ["Sau lượt thứ t, danh sách đã đúng thứ tự theo <b>t chữ số cuối</b>. Một lần sắp xếp đủ cho mọi truy vấn.", "After round t the list is in order by its <b>last t digits</b>. One sort serves all queries."], { o: id, t: 0, lines: [0] });
    if (sm) for (let t = 1; t <= l; t++) { const ds = O[t - 1].map((i) => A[i][l - t]), tie = new Set(ds).size < n; push(2, [`Lượt ${t}: xếp theo chữ số thứ ${t} từ phải`, `Round ${t}: digit ${t} from the right`], tie ? ["Chữ số bằng nhau thì <b>giữ nguyên trước sau</b>, nhờ vậy kết quả lượt trước không mất.", "Equal digits <b>keep their old order</b>, so the earlier rounds are not lost."] : ["Các chữ số này đều khác nhau.", "All these digits differ."], { o: O[t], t, now: true, lines: [1, 2, 3] }); }
    Q.slice(0, 6).forEach(([k, t], i) => push(2, [`Cắt còn ${num(t)}, nhỏ thứ ${num(k)}: chỉ số ${num(answer[i])}`, `Keep ${numE(t)}, rank ${numE(k)}: index ${numE(answer[i])}`], [`Mở lại thứ tự sau lượt ${num(t)}, lấy dòng thứ <b>${num(k)}</b>.`, `Take the order saved after round ${numE(t)}, row <b>${numE(k)}</b>.`], { o: O[t], t, pick: k - 1, z: i + 1, lines: [4] }));
    end([Q.length <= 6 ? `Trả lời: <b>${answer.map((x) => num(x)).join(", ")}</b>.` : `Đã trả lời ${num(Q.length)} truy vấn.`, Q.length <= 6 ? `Answers: <b>${answer.map((x) => numE(x)).join(", ")}</b>.` : `All ${numE(Q.length)} queries answered.`], ["Mỗi chữ số đọc một lần: <b>O(n·L + q)</b>.", "Each digit is read once: <b>O(n·L + q)</b>."], ["Sắp xếp <b>ổn định</b> giữ được công sức của lượt trước.", "A <b>stable</b> sort keeps the work of earlier rounds."], { o: O[l], t: l, z: 6, lines: [4] });
    return { answer, steps, A: sm ? A : [], l, sm, qs, m: Q.length };
  },

  draw(st, g, { A, l, sm, qs, m }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(bảng quá lớn để vẽ)", "(table too large to draw)"]); else { const n = A.length, cw = 32, h = 32, tw = 78 + cw * l, x0 = W / 2 - tw / 2 + 70, y0 = y + 32; g.text("hi", x0 - 38, y0 - 24, ["chỉ số", "index"], { size: 12, c: "soft" }); st.o.forEach((i, z) => { const cy = y0 + z * h + 4, on = st.pick === z; g.box("i" + i, x0 - 38, cy, 32, 26, { t: String(i), size: 14, bold: true, r: 13, c: on ? "g2" : "g3", fill: "tint", on }); [...A[i]].forEach((d, j) => { const back = l - j, use = st.t != null && back <= st.t, cur = st.now && back === st.t; g.box(`d${i}_${j}`, x0 + (j + 0.5) * cw, cy, cw - 4, 26, { t: d, size: 15, bold: true, r: 5, c: on && use ? "g2" : cur ? "g1" : use ? "g0" : "soft", fill: use ? "tint" : "pane", on: cur || (on && use), dim: st.t > 0 && !use }); }); }); y = y0 + n * h - 6; if (st.z) chips("q", qs.slice(0, st.z).map(([w, a]) => [`${w[0]} → ${a}`, `${w[1]} → ${a}`]), (_, i) => (i === st.z - 1 && !st.done ? "g2!" : "g4"), { size: 12.5, h: 25 }); }
    if (st.done) ans([`${m} truy vấn xong`, `${m} quer${m === 1 ? "y" : "ies"} done`]);
    g.text("floor", 0, y, "");
  },
};
