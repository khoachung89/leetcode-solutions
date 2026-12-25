const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1004, Max Consecutive Ones III. Forget which zeros to flip. Just look for the longest stretch holding at most k zeros: stretch the window to the right, and pull in the left side when there are too many. Viewers play, pause, step or scrub, switch language, change speed and try random short rows of 0 and 1.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 0, 1, 1, 0, 1, 0, 1, 1, 1], 1] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0], 2] },
    ex1: { name: ["Không được đổi", "No flips allowed"], input: [[1, 1, 0, 1, 1, 1, 0], 0] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 12); return [arr(n, () => r(0, 1)), r(0, Math.min(n, 3))];
  },
  code: [
    ["trái = 0,     số 0 = 0,     dài nhất = 0", "left = 0,     zeros = 0,     longest = 0"],
    ["với phải = 0, 1, 2, …:", "for right = 0, 1, 2, …:"],
    ["    a[phải] = 0:     số 0 + 1", "    a[right] = 0:     zeros + 1"],
    ["    trong khi số 0 > k:     bỏ a[trái] ra,     trái + 1", "    while zeros > k:     drop a[left],     left + 1"],
    ["    dài nhất = lớn hơn của (dài nhất,     phải − trái + 1)", "    longest = max(longest,     right − left + 1)"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, S = []; let l = 0, z = 0, answer = 0, w = [0, -1]; for (let q = 0; q < n; q++) { const o = l; if (!A[q]) z++; const ov = z > k; while (z > k) { if (!A[l]) z--; l++; } const im = q - l + 1 > answer; if (im) { answer = q - l + 1; w = [l, q]; } if (n <= 14) S.push({ q, l, o, z, ov, im, b: answer }); } const B = [...A]; let c = 0; for (let i = 0; i < n && c < k; i++) if (!B[i]) { B[i] = 1; c++; } let run = 0, nb = 0, ne = -1; B.forEach((v, i) => { run = v ? run + 1 : 0; if (run > nb) { nb = run; ne = i; } }); const sm = n <= 14, bz = A.slice(w[0], w[1] + 1).filter((v) => !v).length;
    push(0, [`Đổi nhiều nhất ${num(k)} số 0 thành 1`, `Flip at most ${numE(k)} zero${es(k)} into ones`], ["Sau khi đổi, đoạn <b>toàn số 1 liền nhau</b> dài nhất là bao nhiêu?", "After flipping, how long is the longest <b>unbroken run of ones</b>?"], {});
    push(0, [`Dài nhất: ${num(answer)}`, `The longest: ${numE(answer)}`], answer ? [`Từ vị trí ${num(w[0])} tới ${num(w[1])}, đổi ${num(bz)} số 0.`, `From position ${numE(w[0])} to ${numE(w[1])}, flipping ${numE(bz)} zero${es(bz)}.`] : ["Không có số 1 nào mà cũng không được đổi.", "There are no ones and nothing may be flipped."], { w, fl: 1 });
    push(1, [k ? `Đổi ${num(k)} số 0 đầu tiên?` : "Đếm lại từ mỗi vị trí?", k ? `Flip the first ${numE(k)} zero${es(k)}?` : "Count again from each position?"], k ? (nb < answer ? [`Chỉ được đoạn dài <b>${num(nb)}</b>. Đổi số 0 nào mới là câu hỏi khó.`, `That gives a run of only <b>${numE(nb)}</b>. Which zeros to flip is the hard question.`] : [`Lần này cũng được ${num(nb)}, nhưng chỉ là may. Đổi số 0 nào mới là câu hỏi khó.`, `It gives ${numE(nb)} here too, but by luck. Which zeros to flip is the hard question.`]) : ["Mỗi vị trí lại đi tới khi gặp số 0: có thể tới n² bước.", "Each start walks on until a zero: up to n² steps."], k ? { w: [ne - nb + 1, ne], bad: nb < answer, fl: 2, c: k } : {});
    push(2, ["Đổi câu hỏi", "Change the question"], [`Đã chọn đoạn thì cứ đổi hết số 0 bên trong. Vậy chỉ cần tìm <b>đoạn dài nhất có không quá ${num(k)} số 0</b>.`, `Once a stretch is chosen, flip every zero in it. So just find the <b>longest stretch with at most ${numE(k)} zero${es(k)}</b>.`], { lines: [0] });
    if (sm) S.forEach((s) => push(2, s.ov ? [`Thêm số 0 ở ${s.q}: thừa, kéo trái tới ${s.l}`, `Add the 0 at ${s.q}: too many, pull left to ${s.l}`] : [`Thêm số ${A[s.q]} ở ${s.q}: dài ${s.q - s.l + 1}`, `Add the ${A[s.q]} at ${s.q}: length ${s.q - s.l + 1}`], s.ov ? [s.l > s.q ? "Cửa sổ rỗng, đi tiếp." : `Bỏ từ bên trái tới khi chỉ còn ${s.z} số 0. Đoạn dài ${s.q - s.l + 1}.`, s.l > s.q ? "The window is empty, go on." : `Drop from the left until only ${s.z} zero${es(s.z)} remain${s.z === 1 ? "s" : ""}. Length ${s.q - s.l + 1}.`] : [`Trong cửa sổ có ${s.z} số 0, được phép ${num(k)}.${s.im ? " <b>Dài nhất tới giờ.</b>" : ""}`, `${s.z} zero${es(s.z)} in the window, ${numE(k)} allowed.${s.im ? " <b>The longest so far.</b>" : ""}`], { w: [s.l, s.q], q: s.q, z: s.z, b: s.b, lines: s.ov ? [2, 3, 4] : A[s.q] ? [1, 4] : [1, 2, 4] })); else push(2, ["Trượt cửa sổ", "Slide the window"], [`${num(n)} vị trí.`, `${numE(n)} positions.`], { lines: [1, 2, 3, 4] });
    end([`Đoạn dài nhất: <b>${num(answer)}</b>.`, `The longest run: <b>${numE(answer)}</b>.`], ["Hai đầu cửa sổ chỉ đi tới: <b>O(n)</b>.", "Both ends only move forward: <b>O(n)</b>."], ["Câu hỏi \"đổi cái nào\" khó? Hỏi lại: <b>đoạn nào đủ điều kiện để đổi?</b>", "\"Which ones to change\" is hard? Ask instead <b>which stretch could be changed</b>."], { w, fl: 1 });
    return { answer, steps, A: sm ? A : [], k, n, sm, answer };
  },

  draw(st, g, { A, k, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(dãy quá dài để vẽ)", "(row too long to draw)"]); else { const u = Math.min(42, (W - 12) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * u, cy = y + 27; let c = 0; if (st.w && st.w[1] >= st.w[0]) g.box("wn", (X(st.w[0]) + X(st.w[1])) / 2, cy, (st.w[1] - st.w[0] + 1) * u, 46, { r: 9, c: st.bad ? "red" : "g1", fill: "none", on: true, layer: 2 }); A.forEach((v, i) => { const inn = st.w && i >= st.w[0] && i <= st.w[1]; let f = false; if (!v && st.fl === 1 && inn) f = true; if (!v && st.fl === 2 && c < st.c) { c++; f = true; } g.box("c" + i, X(i), cy, u - 6, 34, { t: f ? "1" : String(v), size: Math.max(11, Math.min(17, u * 0.5)), bold: true, r: 6, c: f ? "g2" : v ? "g0" : "line", fill: f || v ? "tint" : "pane", on: f }); g.text("x" + i, X(i), cy + 34, String(i), { size: 12, c: st.q === i ? "g1" : "soft", bold: st.q === i }); }); y = cy + 48; if (st.z != null) chips("ch", [g.t(["số 0: ", "zeros: "]) + st.z + "/" + k, g.t(["dài nhất: ", "longest: "]) + st.b], (v, i) => ["g1", "g2"][i], { size: 14, h: 27 }); else if (st.fl && !st.done) note("lg", ["số 1 màu xanh lá: vừa đổi từ 0", "green ones: flipped from 0"], { size: 12.5, c: "g2" }); }
    if (st.done) ans([`dài ${answer}`, `length ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
