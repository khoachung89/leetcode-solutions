const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2054, Two Best Non-Overlapping Events. Fix the earlier of the two events. Everything that starts after it ends is the tail of the list sorted by start, so keep the best value of every tail and binary search where the tail begins. Viewers play, pause, step or scrub, switch language, change speed and try random small sets of events.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[4, 6, 5], [1, 3, 4], [8, 9, 2], [2, 7, 6], [5, 8, 3]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 3, 2], [4, 5, 2], [2, 4, 3]]] },
    ex1: { name: ["Một sự kiện là đủ", "One event is enough"], input: [[[1, 3, 2], [4, 5, 2], [1, 5, 5]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 6), () => { const a = r(1, 9); return [a, a + r(0, 4), r(1, 9)]; })];
  },
  code: [
    ["sắp các sự kiện theo giờ bắt đầu", "sort the events by start"],
    ["tốt[i] = giá trị lớn nhất từ sự kiện i trở xuống,     tốt[n] = 0", "best[i] = largest value from event i down,     best[n] = 0"],
    ["với mỗi sự kiện (chọn làm cái trước):", "for each event (taken as the earlier one):"],
    ["    j = sự kiện đầu tiên bắt đầu sau khi nó kết thúc          (tìm nhị phân)", "    j = first event that starts after it ends          (binary search)"],
    ["    đáp án = max(đáp án,   giá trị + tốt[j])", "    answer = max(answer,   value + best[j])"],
    ["trả về đáp án", "return the answer"],
  ],

  record([E]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const S = E.map((e, i) => [...e, i]).sort((a, b) => a[0] - b[0] || a[3] - b[3]).map((e) => e.slice(0, 3)), n = S.length, B = Array(n + 1).fill(0); for (let i = n - 1; i >= 0; i--) B[i] = Math.max(B[i + 1], S[i][2]); const J = S.map((e) => { const j = S.findIndex((f) => f[0] > e[1]); return j < 0 ? n : j; }); let answer = 0, bi = -1; S.forEach((e, i) => { if (e[2] + B[J[i]] > answer) { answer = e[2] + B[J[i]]; bi = i; } }); const pr = (i) => { const j = J[i]; let k = -1; for (let z = j; z < n; z++) if (S[z][2] === B[j]) { k = z; break; } return k < 0 ? [i] : [i, k]; }, best = pr(bi), sm = n <= 8 && Math.max(...S.map((e) => e[1])) - S[0][0] <= 30 && Math.max(...S.map((e) => e[2])) <= 999;
    const top = S.map((e, i) => i).sort((a, b) => S[b][2] - S[a][2])[0], fr = S.map((e, i) => i).filter((i) => S[i][0] > S[top][1] || S[i][1] < S[top][0]).sort((a, b) => S[b][2] - S[a][2])[0], gr = S[top][2] + (fr === undefined ? 0 : S[fr][2]);
    push(0, ["Chọn tối đa hai sự kiện", "Pick at most two events"], ["Mỗi thanh là một sự kiện, số trên thanh là giá trị. Hai sự kiện <b>không được chạm nhau</b>, kể cả ở đầu mút.", "Each bar is an event, the number is its value. The two <b>may not touch</b>, not even at the ends."], {});
    push(0, [`Tổng lớn nhất là ${num(answer)}`, `The largest total is ${numE(answer)}`], best.length > 1 ? [`${num(S[best[0]][2])} + ${num(S[best[1]][2])}.`, `${numE(S[best[0]][2])} + ${numE(S[best[1]][2])}.`] : ["Một sự kiện là đủ.", "One event is enough."], { pick: best });
    push(1, ["Lấy cái giá trị nhất trước?", "Take the most valuable first?"], gr < answer ? [`Chọn ${num(S[top][2])} rồi thêm cái tốt nhất không chạm nó chỉ được <b>${num(gr)}</b>.`, `Taking ${numE(S[top][2])} and then the best that does not touch it gives only <b>${numE(gr)}</b>.`] : ["Lần này đúng, nhưng cái giá trị nhất có thể <b>chiếm chỗ</b> của hai cái khác cộng lại lớn hơn.", "Right this time, but the most valuable one may <b>block two others</b> worth more together."], { pick: fr === undefined ? [top] : [top, fr], bad: gr < answer });
    push(2, ["Sắp theo giờ bắt đầu", "Sort by start"], ["Khi đó mọi sự kiện bắt đầu sau một mốc luôn là <b>phần đuôi</b> của danh sách.", "Then all events starting after a moment are always <b>the tail</b> of the list."], { lines: [0] });
    push(2, ["Tốt nhất của mỗi phần đuôi", "The best of every tail"], ["Đi từ dưới lên, giữ giá trị lớn nhất đã gặp.", "Go from the bottom up, keeping the largest value."], { b: true, lines: [1] });
    if (sm) { let a = 0; S.forEach((e, i) => { const j = J[i], v = e[2] + B[j], up = v > a; a = Math.max(a, v); push(2, [`Sự kiện ${e[0]}–${e[1]} đi trước: ${e[2]} + ${B[j]} = ${v}`, `${e[0]}–${e[1]} first: ${e[2]} + ${B[j]} = ${v}`], j < n ? [`Từ hàng bắt đầu lúc ${S[j][0]} trở xuống là sau ${e[1]}: tốt nhất ${B[j]}.`, `From the row starting at ${S[j][0]} down, all begin after ${e[1]}: best ${B[j]}.`] : [`Không có gì bắt đầu sau ${e[1]}.`, `Nothing starts after ${e[1]}.`], { b: true, i, j, pick: pr(i), a, up, lines: [2, 3, 4] }); }); } else push(2, ["Mỗi sự kiện một lần tìm nhị phân", "One binary search per event"], ["Rồi cộng với tốt[j].", "Then add best[j]."], { b: true, lines: [2, 3, 4] });
    end([`Tổng lớn nhất <b>${num(answer)}</b>.`, `The largest total is <b>${numE(answer)}</b>.`], ["Sắp xếp và n lần tìm nhị phân: <b>O(n log n)</b>.", "Sorting and n binary searches: <b>O(n log n)</b>."], ["Chỉ chọn hai? <b>Cố định một</b>, tra sẵn cái còn lại.", "Only two to pick? <b>Fix one</b>, look up the other."], { b: true, pick: best, lines: [5] });
    return { answer, steps, S: sm ? S : [], B, n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { S, B, n, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(khoảng thời gian quá dài để vẽ)", "(times too long to draw)"]); else { const lo = S[0][0], hi = Math.max(...S.map((e) => e[1])), sw = 58, u = Math.min(34, (W - sw - 16) / (hi - lo + 1)), x0 = W / 2 - (sw + u * (hi - lo + 1)) / 2, X = (v) => x0 + (v - lo) * u, dy = 32, y0 = y + 32, Yr = (i) => y0 + i * dy + 14; const bx = x0 + u * (hi - lo + 1) + sw / 2 + 4; const stp = Math.max(1, Math.ceil(18 / u)); for (let v = lo; v <= hi; v += stp) g.text("x" + v, X(v) + u / 2, y0 - 8, String(v), { size: 11.5, c: "soft" }); if (st.b) g.text("bt", bx, y0 - 8, ["tốt", "best"], { size: 12.5, bold: true, c: "g1" }); if (st.i != null) { const ex = X(S[st.i][1] + 1); g.line("cut", ex, y0 - 2, ex, y0 + n * dy + 2, { c: "red", w: 2, dash: true, layer: 0 }); if (st.j < n) g.box("tl", (x0 + X(hi + 1)) / 2, (Yr(st.j) + Yr(n - 1)) / 2, u * (hi - lo + 1) + 6, (n - st.j) * dy, { t: "", r: 7, c: "g1", fill: "tint", layer: 0 }); } S.forEach((e, i) => { const p = st.pick && st.pick.includes(i), c = p ? (st.bad ? "red" : st.i === i ? "g0" : "g2") : "g0"; g.box("e" + i, (X(e[0]) + X(e[1] + 1)) / 2, Yr(i), (e[1] - e[0] + 1) * u - 3, 25, { t: String(e[2]), size: 14, bold: true, r: 5, c, fill: p ? "solid" : "pane" }); if (st.b) g.box("b" + i, bx, Yr(i), 40, 26, { t: String(B[i]), size: 14, bold: true, r: 5, c: "g1", fill: st.j === i ? "solid" : "pane" }); }); y = y0 + n * dy + 10; if (st.a != null) chips("a", [[`lớn nhất: ${st.a}`, `best total: ${st.a}`]], () => "g2" + (st.up ? "!" : ""), { size: 14, h: 27 }); }
    if (st.done) ans([`tổng ${out}`, `total ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
