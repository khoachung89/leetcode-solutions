const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3719, Longest Balanced Subarray I. Repeats count once, and what counts as a repeat depends on where the stretch starts. So fix each start, extend to the right with a set of seen values, and watch distinct evens minus distinct odds. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 2, 5, 2, 6, 3, 3]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 5, 4, 3]] },
    ex1: { name: ["Toàn số chẵn", "Evens only"], input: [[2, 4, 6]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 7), () => r(1, 6))];
  },
  code: [
    ["tốt nhất = 0", "best = 0"],
    ["với mỗi điểm đầu i:", "for each start i:"],
    ["    đã gặp = tập rỗng,   lệch = 0", "    seen = empty set,   diff = 0"],
    ["    với j = i → n − 1:", "    for j = i → n − 1:"],
    ["        nếu nums[j] chưa gặp:   thêm vào tập,   lệch + 1 nếu chẵn, − 1 nếu lẻ", "        if nums[j] is new:   add it,   diff + 1 if even, − 1 if odd"],
    ["        nếu lệch = 0:   tốt nhất = max(tốt nhất, j − i + 1)", "        if diff = 0:   best = max(best, j − i + 1)"],
    ["return tốt nhất", "return best"],
  ],

  record([A]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, H = [], R = []; let b = 0, sg = null; for (let i = 0; i < n; i++) { const S = new Set(), u = Array(n).fill(null), nw = []; let d = 0, z = -1; for (let j = i; j < n; j++) { const f = !S.has(A[j]); if (f) { S.add(A[j]); d += A[j] % 2 ? -1 : 1; } u[j] = d; nw[j] = f; if (!d) z = j; } const up = z >= 0 && z - i + 1 > b; if (up) { b = z - i + 1; sg = [i, z]; } if (n <= 12) H.push([u, nw]); R.push([z, up, b]); } const answer = b, m = (v) => String(v).replace("-", "−"), sv = sg ? [...new Set(A.slice(sg[0], sg[1] + 1))] : [], ev = sv.filter((v) => v % 2 === 0), od = sv.filter((v) => v % 2);
    push(0, ["Số chẵn khác nhau bằng số lẻ khác nhau", "As many distinct evens as distinct odds"], sg ? [`Đoạn này có số chẵn ${ev.slice(0, 5).join(", ")} và số lẻ ${od.slice(0, 5).join(", ")}. <b>Lặp lại chỉ tính một lần</b>.`, `This part has evens ${ev.slice(0, 5).join(", ")} and odds ${od.slice(0, 5).join(", ")}. <b>Repeats count once</b>.`] : ["Giá trị <b>lặp lại chỉ tính một lần</b>.", "A <b>repeated value counts once</b>."], { sg });
    push(0, [`Đoạn dài nhất: ${answer}`, `The longest: ${answer}`], sg ? [`Từ vị trí ${sg[0]} đến ${sg[1]}.`, `From place ${sg[0]} to ${sg[1]}.`] : ["Không có đoạn nào cân bằng.", "No part is balanced."], { sg });
    push(1, ["Dùng tổng tiền tố +1, −1?", "Prefix sums of +1 and −1?"], ["Hỏng vì chữ <b>khác nhau</b>: một số có phải lặp lại hay không còn tùy đoạn <b>bắt đầu ở đâu</b>.", "The word <b>distinct</b> breaks it: whether a value is a repeat depends on <b>where the part starts</b>."], {});
    push(1, ["Mảng dài bao nhiêu?", "How long is the array?"], ["Tối đa 1.500, chỉ khoảng <b>1 triệu</b> đoạn. Kéo dài mỗi bước O(1) là đủ nhanh.", "At most 1,500, so about <b>1 million</b> parts. O(1) per extension is fast enough."], {});
    push(2, ["Bắt đầu ở 0, kéo dần sang phải", "Start at 0 and extend right"], ["lệch = số chẵn khác nhau − số lẻ khác nhau. Cân bằng khi <b>lệch = 0</b>.", "diff = distinct evens − distinct odds. Balanced when <b>diff = 0</b>."], { t: 0, j: -1, b: 0, lines: [0, 1, 2] });
    if (n <= 12) { let b0 = 0; for (let j = 0; j < n && j < 9; j++) { const [u, nw] = H[0]; if (!u[j]) b0 = j + 1; push(2, [`Thêm ${A[j]}: lệch ${m(u[j])}`, `Add ${A[j]}: diff ${m(u[j])}`], nw[j] ? [`Giá trị ${A[j] % 2 ? "lẻ" : "chẵn"} mới.${u[j] ? "" : ` <b>Cân bằng</b>, dài ${j + 1}.`}`, `A new ${A[j] % 2 ? "odd" : "even"} value.${u[j] ? "" : ` <b>Balanced</b>, length ${j + 1}.`}`] : [`Đã gặp rồi, <b>lệch giữ nguyên</b>.${u[j] ? "" : ` Vẫn cân bằng, dài ${j + 1}.`}`, `Seen already: <b>diff stays</b>.${u[j] ? "" : ` Still balanced, length ${j + 1}.`}`], { t: 0, j, w: [0, j], b: b0, lines: u[j] ? [3, 4] : [3, 4, 5] }); }
    for (let i = 1; i < n && i < 10; i++) { const [z, up, bb] = R[i]; push(2, [`Bắt đầu ở ${i}`, `Start at ${i}`], z < 0 ? ["Không lúc nào lệch = 0.", "diff is never 0."] : [`Lệch = 0 xa nhất ở ${z}: dài <b>${z - i + 1}</b>${up ? ", tốt nhất tới giờ" : ""}.`, `diff = 0 last at ${z}: length <b>${z - i + 1}</b>${up ? ", the best so far" : ""}.`], { t: i + 1, row: i, w: z < 0 ? [i, n - 1] : [i, z], b: bb, lines: [1, 2, 3, 4, 5] }); } }
    else push(2, ["Thử mọi điểm đầu", "Try every start"], ["Giữ độ dài lớn nhất.", "Keep the longest."], { t: n, b, lines: [1, 2, 3, 4, 5] });
    end([`Dài nhất: <b>${answer}</b>.`, `The longest: <b>${answer}</b>.`], ["Hai vòng lặp với một tập băm: <b>O(n²)</b>.", "Two loops with a hash set: <b>O(n²)</b>."], ["Đếm giá trị khác nhau thì <b>cố định điểm đầu</b>, tập hợp sẽ lo phần lặp lại.", "Counting distinct values? <b>Fix the start</b> and let a set handle repeats."], { t: n, sg, lines: [6] });
    return { answer, steps, A, H, n };
  },

  draw(st, g, { A, H, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const M = (v) => String(v).replace("-", "−"), sg = st.sg, w = st.w || sg, sw = 58, c = Math.min(44, (W - sw - 8) / n), x0 = (W - sw - c * n) / 2 + sw, X = (j) => x0 + (j + 0.5) * c, inn = (i) => !w || (i >= w[0] && i <= w[1]), sn = new Set(), fr = A.map((v, i) => { if (!inn(i)) return false; const f = !sn.has(v); sn.add(v); return f; });
    g.text("nl", x0 - 30, y + 18, "nums", { size: 13 }); A.forEach((v, i) => { g.box("a" + i, X(i), y + 18, c - 5, 34, { t: v, size: 17, bold: true, r: 6, ...look(!inn(i) ? "-" : w && !fr[i] ? "~" : (v % 2 ? "g3" : "g0") + (w ? "!" : "")) }); }); y += 40;
    note("nn", ["xanh: chẵn; tím: lẻ; nét đứt: lặp lại", "blue: even; purple: odd; dashed: repeat"], { size: 13 });
    if (st.t != null) { H.forEach(([R], i) => { const yy = y + 14 + i * 28; g.text("rl" + i, x0 - 30, yy, [`từ ${i}`, `from ${i}`], { size: 13 }); R.forEach((v, j) => { if (v == null) return; const seen = i < st.t || (i === 0 && j <= st.j), cur = (i === 0 && j === st.j) || i === st.row; g.box(`h${i}_${j}`, X(j), yy, c - 5, 24, { t: seen ? M(v) : "", size: 14, bold: !v, r: 5, ...look(!seen ? "~" : (v ? "" : sg && i === sg[0] && j === sg[1] ? "g2#" : "g2") + (cur ? "!" : "")) }); }); }); y += n * 28 + 4; }
    if (st.b != null) chips("c", [[`tốt nhất = ${st.b}`, `best = ${st.b}`]], () => "g2"); if (st.done) ans([`độ dài ${answer}`, `length ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
