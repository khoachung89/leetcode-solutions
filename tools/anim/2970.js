const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2970, Count the Number of Incremovable Subarrays I. What stays is a front piece and a back piece. Both must rise, and the last number of the front must be below the first of the back. Fix the back piece and count how many front pieces fit. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 4 to 6 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 5, 8, 3, 6]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[6, 5, 7, 8]] },
    ex1: { name: ["Đã tăng sẵn", "Already increasing"], input: [[1, 2, 3, 4]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 6), () => r(1, 9))];
  },
  code: [
    ["i = cuối đoạn đầu tăng dài nhất", "i = end of the longest rising front piece"],
    ["nếu i = n − 1: trả về n(n + 1) / 2", "if i = n − 1: return n(n + 1) / 2"],
    ["tổng = i + 2      (không giữ đuôi)", "total = i + 2      (keep no back piece)"],
    ["với j = n − 1 lùi dần:", "for j = n − 1 going left:"],
    ["    lùi i khi nums[i] ≥ nums[j]", "    move i left while nums[i] ≥ nums[j]"],
    ["    tổng += i + 2", "    total += i + 2"],
    ["    dừng nếu nums[j − 1] ≥ nums[j]", "    stop if nums[j − 1] ≥ nums[j]"],
    ["trả về tổng", "return total"],
  ],

  record([A]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, up = (L) => L.every((v, k) => !k || L[k - 1] < v); let plain = 0; for (let l = 0; l < n; l++) for (let q = l; q < n; q++) if (up([...A.slice(0, l), ...A.slice(q + 1)])) plain++;
    let i0 = 0; while (i0 + 1 < n && A[i0] < A[i0 + 1]) i0++; let j0 = n - 1; while (j0 > 0 && A[j0 - 1] < A[j0]) j0--; const full = i0 === n - 1, tot2 = n * (n + 1) / 2, loose = full ? tot2 : (i0 + 2) * (n - j0 + 1);
    push(0, ["Xóa một đoạn, phần còn lại phải tăng", "Remove one stretch, the rest must rise"], ["Đếm các đoạn liền nhau (khác rỗng) mà xóa đi thì các số còn lại <b>tăng dần, không bằng nhau</b>. Xóa hết cũng được.", "Count the non-empty stretches whose removal leaves numbers that <b>strictly increase</b>. Removing everything is fine too."], {});
    push(0, [`Đáp án: ${plain}`, `The answer: ${plain}`], [`Trong ${tot2} đoạn có thể xóa, <b>${plain}</b> đoạn đạt yêu cầu.`, `Of the ${tot2} stretches we could remove, <b>${plain}</b> work${plain === 1 ? "s" : ""}.`], {});
    push(1, ["Chỉ cần đầu tăng và đuôi tăng?", "Rising front, rising back: enough?"], full ? ["Ở đây cả mảng đã tăng nên xóa đoạn nào cũng được. Mảng khác thì còn phải xem <b>chỗ nối</b>.", "Here the whole array rises, so anything may go. In other arrays the <b>join</b> matters too."] : loose !== plain ? [`Đếm vậy ra ${loose}, <b>thừa ${loose - plain}</b>. Còn phải xem <b>chỗ nối</b>: cuối phần đầu phải nhỏ hơn đầu phần đuôi.`, `That counts ${loose}, <b>${loose - plain} too many</b>. The <b>join</b> matters: the front must end below where the back begins.`] : [`Lần này ra đúng ${loose}, nhưng còn phải xem <b>chỗ nối</b>: cuối phần đầu phải nhỏ hơn đầu phần đuôi.`, `It gives ${loose}, right this time, but the <b>join</b> matters: the front must end below where the back begins.`], { bad: !full, pi: i0, pj: j0 });
    push(1, ["Cố định đuôi, đếm số cách giữ đầu", "Fix the back, count the fronts"], ["Thử mọi đoạn rồi kiểm lại là <b>O(n³)</b>. Thay vào đó, với mỗi đuôi, đếm xem <b>giữ được mấy số ở đầu</b>.", "Testing every stretch is <b>O(n³)</b>. Instead, for each back piece, count <b>how many front numbers may stay</b>."], {});
    push(2, [`Đầu tăng dài nhất: ${i0 + 1} số`, `Longest rising front: ${i0 + 1} number${es(i0 + 1)}`], [full ? "Tới tận cuối mảng." : `Tới ${A[i0]} thì đứt, vì ${A[i0 + 1]} không lớn hơn.`, full ? "It reaches the end of the array." : `It ends at ${A[i0]}, because ${A[i0 + 1]} is not larger.`], { pi: i0, lines: [0] });
    let total = 0; const W0 = [];
    if (full) { total = tot2; push(2, ["Cả mảng đã tăng", "The whole array rises"], [`Xóa đoạn nào cũng được: ${n} × ${n + 1} / 2 = <b>${total}</b>.`, `Any stretch may go: ${n} × ${n + 1} / 2 = <b>${total}</b>.`], { pi: i0, tot: total, lines: [1] }); }
    else { let i = i0; total = i + 2; W0.push(i + 2); push(2, [`Không giữ đuôi: ${i + 2} cách`, `No back piece: ${i + 2} way${es(i + 2)}`], [`Xóa tới hết mảng. Đầu giữ từ 0 tới ${i + 1} số.`, `Remove through to the end. The front keeps 0 to ${i + 1} number${es(i + 1)}.`], { i, j: n, rows: i + 2, tot: total, lines: [2] });
    for (let j = n - 1; ; j--) { const was = i; while (i >= 0 && A[i] >= A[j]) i--; total += i + 2; W0.push(i + 2); const stop = A[j - 1] >= A[j]; push(2, [`Đuôi từ ${A[j]}: ${i + 2} cách`, `Back from ${A[j]}: ${i + 2} way${es(i + 2)}`], [(i < was ? `Đầu phải nhỏ hơn ${A[j]}, nên <b>bỏ ${A.slice(i + 1, was + 1).join(", ")}</b>. ` : `Đầu ${i < 0 ? "vẫn phải bỏ hết" : `tới ${A[i]} vẫn nhỏ hơn ${A[j]}`}. `) + (stop ? `Đuôi hết dài thêm được vì ${A[j - 1]} ≥ ${A[j]}.` : ""), (i < was ? `The front must stay below ${A[j]}, so <b>${A.slice(i + 1, was + 1).join(", ")} must go</b>. ` : `The front ${i < 0 ? "still has to be empty" : `up to ${A[i]} is still below ${A[j]}`}. `) + (stop ? `The back cannot grow, as ${A[j - 1]} ≥ ${A[j]}.` : "")], { i, j, rows: i + 2, tot: total, lines: stop ? [3, 4, 5, 6] : [3, 4, 5] }); if (stop) break; } }
    const answer = total; if (answer !== plain) throw new Error("wrong count");
    const sum = W0.length > 1 && W0.length < 12 ? `${W0.join(" + ")} = ` : ""; end([`${sum}<b>${answer}</b> đoạn.`, `${sum}<b>${answer}</b> stretch${answer === 1 ? "" : "es"}.`], ["Khi đuôi dài ra, đầu chỉ có ngắn lại, nên hai con trỏ đi một chiều: <b>O(n)</b>.", "As the back grows, the front only shrinks, so both pointers go one way: <b>O(n)</b>."], ["Xóa một đoạn giữa thì còn <b>đầu và đuôi</b>. Kiểm ba điều: đầu, đuôi và <b>chỗ nối</b>. Bài 2972 là bản mảng dài.", "Removing a middle stretch leaves <b>a front and a back</b>. Check three things: front, back and <b>the join</b>. Problem 2972 is the long version."], { lines: full ? [1] : [7], pi: i0, pj: full ? undefined : j0 });
    return { answer, steps, A, n };
  },

  draw(st, g, { A, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const bars = (k, list, H, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, most = Math.max(1, o.top || 0, ...list), base = y + H + 2, size = sizeOf(list, c - 4, 16); list.forEach((v, i) => { const h = Math.max(3, v / most * H); g.box(k + i, X(i), base - h / 2, c - (c > 24 ? 8 : 3), h, { r: 3, ...look(f(v, i)) }); g.text(k + "v" + i, X(i), base + 13, v, { size, bold: true, c: "ink" }); if (o.idx) g.text(k + "i" + i, X(i), base + 30, i, { size: 12.5 }); }); y = base + (o.idx ? 42 : 26); return { X, c, base, Y: (v) => base - v / most * H }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const inR = (i) => (st.j !== undefined ? (i <= st.i ? "g2" : i >= st.j ? "g3" : "line") : i <= (st.pi ?? -1) ? "g2" : i >= (st.pj ?? n) ? "g3" : "g0");
    bars("b", A, 84, (v, i) => (st.bad && (i === st.pi || i === st.pj) ? "red#" : inR(i)), { max: 50 });
    if (st.bad) note("bk", [`${A[st.pi]} rồi ${A[st.pj]}: ${A[st.pi] < A[st.pj] ? "nối được" : "không tăng"}`, `${A[st.pi]} then ${A[st.pj]}: ${A[st.pi] < A[st.pj] ? "this join is fine" : "not rising"}`], { size: 14.5, bold: true, c: "red" });
    else if (st.pi !== undefined || st.rows) note("bk", st.rows ? (st.j < n ? ["ngọc: đầu, tím: đuôi, ×: bị xóa", "teal: front, purple: back, ×: removed"] : ["ngọc: đầu giữ được, ×: bị xóa", "teal: front we keep, ×: removed"]) : st.pj !== undefined ? ["ngọc: đầu tăng, tím: đuôi tăng", "teal: rising front, purple: rising back"] : ["ngọc: đầu tăng dài nhất", "teal: the longest rising front"], { size: 13.5 });
    if (st.rows) { y += 4; const R = Array.from({ length: st.rows }, (_, l) => A.map((v, i) => (i < l || i >= st.j ? v : "×"))); table("t", R, (v, l, i) => (i < l ? "g2" : i >= st.j ? "g3" : "red~"), { max: 50, h: 26, size: 15 }); }
    if (st.tot !== undefined) note("s", [`tổng = ${st.tot}`, `total = ${st.tot}`], { size: 16, bold: true, c: "g2" });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
