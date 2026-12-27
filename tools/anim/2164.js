const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2164, Sort Even and Odd Indices Independently. A value never moves between even and odd positions, so these are two separate sorting problems woven into one array. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 4 to 8 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, 1, 9, 4, 2, 7, 6]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[4, 1, 2, 3]] },
    ex1: { name: ["Chỉ hai số", "Only two numbers"], input: [[2, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 8), () => r(1, 20))];
  },
  code: [
    "result = nums[:]",
    "evens = sorted(nums[0::2])",
    "odds = sorted(nums[1::2], reverse=True)",
    "result[0::2] = evens",
    "result[1::2] = odds",
    "return result",
  ],

  record([A]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, id = A.map((_, i) => i), ev = id.filter((i) => i % 2 === 0), od = id.filter((i) => i % 2), se = [...ev].sort((a, b) => A[a] - A[b] || a - b), so = [...od].sort((a, b) => A[b] - A[a] || a - b), all = [...id].sort((a, b) => A[a] - A[b] || a - b);
    const fin = Array(n); se.forEach((e, j) => { fin[e] = [0, 2 * j]; }); so.forEach((e, j) => { fin[e] = [0, 2 * j + 1]; });
    const answer = Array(n); fin.forEach(([, c], e) => { answer[c] = A[e]; });
    const B = [...A]; for (let t = 0; t < n; t++) for (let i = 0; i + 2 < n; i++) if (i % 2 ? B[i] < B[i + 2] : B[i] > B[i + 2]) [B[i], B[i + 2]] = [B[i + 2], B[i]];
    if (String(answer) !== String(B)) throw new Error("recorded run differs from swapping two apart");
    const home = id.map((i) => [0, i]), sorted = Array(n); all.forEach((e, j) => { sorted[e] = [0, j]; });
    const cross = id.find((e) => sorted[e][1] % 2 !== e % 2), list = (L) => L.map((e) => A[e]).join(", ");
    push(0, ["Vị trí chẵn tăng dần, vị trí lẻ giảm dần", "Even positions rise, odd positions fall"], ["Vị trí tính từ 0. Số ở vị trí chẵn chỉ được đổi với vị trí chẵn, số ở vị trí lẻ chỉ đổi với vị trí lẻ.", "Positions start at 0. A number on an even position only trades with even positions, and odd only with odd."], { at: home });
    push(0, ["Đây là kết quả", "This is the result"], od.length ? [`Vị trí chẵn: ${list(se)}. Vị trí lẻ: ${list(so)}.`, `Even positions: ${list(se)}. Odd positions: ${list(so)}.`] : [`Vị trí chẵn: ${list(se)}. Không có vị trí lẻ.`, `Even positions: ${list(se)}. There are no odd positions.`], { at: fin });
    push(1, ["Sắp xếp cả mảng một lần?", "Sort the whole array at once?"], cross !== undefined ? [`Số <b>${A[cross]}</b> nhảy từ vị trí ${cross} (${cross % 2 ? "lẻ" : "chẵn"}) sang vị trí ${sorted[cross][1]} (${cross % 2 ? "chẵn" : "lẻ"}). Đề <b>cấm</b> điều này.`, `The number <b>${A[cross]}</b> jumps from position ${cross} (${cross % 2 ? "odd" : "even"}) to ${sorted[cross][1]} (${cross % 2 ? "even" : "odd"}). The task <b>forbids</b> that.`] : ["Ở đây không số nào đổi nhóm, nhưng vị trí lẻ lại phải <b>giảm dần</b>, nên nói chung vẫn sai.", "Here no number changes group, but the odd positions must <b>fall</b>, so in general it is still wrong."], { at: sorted, cross });
    push(1, ["Hai nhóm không bao giờ đụng nhau", "The two groups never meet"], ["Vậy đây là <b>hai bài sắp xếp riêng</b>, chỉ là được đặt xen kẽ trong một mảng.", "So these are <b>two separate sorting tasks</b>, merely woven into one array."], { at: home });
    let at = id.map((i) => [i % 2 ? 2 : 1, Math.floor(i / 2)]);
    push(2, ["Tách thành hai hàng", "Split into two rows"], ["Hàng trên lấy vị trí chẵn, hàng dưới lấy vị trí lẻ. Thứ tự trong hàng vẫn như cũ.", "The upper row takes the even positions, the lower row the odd ones. Their order has not changed yet."], { at, split: true, lines: [0] });
    at = at.map((p) => p); se.forEach((e, j) => { at[e] = [1, j]; });
    push(2, ["Nhóm chẵn: xếp tăng dần", "Even group: sort upwards"], [`Được ${list(se)}.`, `This gives ${list(se)}.`], { at, split: true, srt: 1, on: 1, lines: [1] });
    if (od.length) { at = at.map((p) => p); so.forEach((e, j) => { at[e] = [2, j]; }); push(2, ["Nhóm lẻ: xếp giảm dần", "Odd group: sort downwards"], [`Được ${list(so)}.`, `This gives ${list(so)}.`], { at, split: true, srt: 2, on: 2, lines: [2] }); }
    [[se, 0], [so, 1]].forEach(([L, o]) => L.forEach((e, j) => { at = at.map((p) => p); at[e] = [0, 2 * j + o]; push(2, [`Đặt ${A[e]} vào vị trí ${2 * j + o}`, `Put ${A[e]} on position ${2 * j + o}`], j ? [`Vị trí ${o ? "lẻ" : "chẵn"} kế tiếp: 2 × ${j}${o ? " + 1" : ""} = ${2 * j + o}.`, `The next ${o ? "odd" : "even"} position: 2 × ${j}${o ? " + 1" : ""} = ${2 * j + o}.`] : [`Số ${o ? "lớn" : "nhỏ"} nhất của nhóm ${o ? "lẻ" : "chẵn"} đứng đầu.`, `The ${o ? "largest" : "smallest"} of the ${o ? "odd" : "even"} group comes first.`], { at, split: true, srt: 2, now: e, lines: [3 + o] }); }));
    end([`Kết quả: <b>${answer.join(", ")}</b>.`, `The result: <b>${answer.join(", ")}</b>.`], ["Hai lần sắp xếp nửa mảng: <b>O(n log n)</b>, thêm <b>O(n)</b> bộ nhớ.", "Two sorts of half the array: <b>O(n log n)</b> time and <b>O(n)</b> extra memory."], ["Các phần <b>không tác động lẫn nhau</b>? Tách ra, giải từng phần, rồi ghép lại đúng chỗ.", "Do the parts <b>never affect each other</b>? Split them, solve each one, then weave them back into place."], { at: fin, lines: [5] });
    return { answer, steps, A };
  },

  draw(st, g, { A, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const n = A.length, c = Math.min(52, (W - 12) / Math.max(n, 4)), X = (i) => W / 2 + (i - (n - 1) / 2) * c, s = c - 6, half = Math.ceil(n / 2), GX = (j) => W / 2 + (j - (half - 1) / 2) * c, YY = [26, 114, 188];
    A.forEach((_, i) => { g.box("s" + i, X(i), YY[0], s, 38, { t: "", c: i % 2 ? "g3" : "g0", fill: "none", dash: true, r: 6, layer: 0 }); g.text("i" + i, X(i), YY[0] + 32, i, { size: 14, bold: true, c: i % 2 ? "g3" : "g0" }); });
    const has = (r) => st.at.some((p) => p[0] === r); if (st.split) { if (has(1)) g.text("le", W / 2, YY[1] - 32, g.t(st.srt ? ["vị trí chẵn: tăng dần", "even positions: rising"] : ["vị trí chẵn", "even positions"]), { size: 14, bold: true, c: "g0" }); if (has(2)) g.text("lo", W / 2, YY[2] - 32, g.t(st.srt > 1 ? ["vị trí lẻ: giảm dần", "odd positions: falling"] : ["vị trí lẻ", "odd positions"]), { size: 14, bold: true, c: "g3" }); }
    A.forEach((v, e) => { const [r0, j] = st.at[e]; g.box("e" + e, r0 ? GX(j) : X(j), YY[r0], s, 38, { t: v, size: Math.min(19, c * .42), bold: true, r: 6, ...look(st.cross === e ? "red#" : st.now === e ? "g1#" : (e % 2 ? "g3" : "g0") + (st.on === r0 ? "#" : "")) }); });
    y = st.split ? YY[2] + 26 : 72;
    if (!st.split && !st.done) note("lg", ["lúc đầu: xanh ở vị trí chẵn, tím ở lẻ", "blue began even, purple began odd"], { size: 13.5 });
    if (st.done) ans("[" + answer.join(", ") + "]");
    g.text("floor", 0, y, "");
  },
};
