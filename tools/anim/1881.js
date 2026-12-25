const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1881, Maximum Value after Insertion. All results have the same length, so the first place where they differ decides. Put the digit before the first smaller one, or before the first larger one when the number is negative. Viewers play, pause, step or scrub, switch language, change speed and try random numbers and digits to insert.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["86547", 5] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["-13", 2] },
    ex1: { name: ["Không chỗ nào nhỏ hơn", "Nothing smaller"], input: ["99", 9] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [(r(0, 1) ? "-" : "") + arr(r(1, 9), () => r(1, 9)).join(""), r(1, 9)];
  },
  code: [
    ["số dương:     i = 0", "positive:     i = 0"],
    ["    khi số thứ i ≥ x:     i + 1", "    while digit i ≥ x:     i + 1"],
    ["số âm:     i = 1          (bỏ qua dấu trừ)", "negative:     i = 1          (skip the minus sign)"],
    ["    khi số thứ i ≤ x:     i + 1", "    while digit i ≤ x:     i + 1"],
    ["trả về số sau khi chèn x vào trước vị trí i", "return the number with x inserted before position i"],
  ],

  record([s, x]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const ng = s[0] === "-", n = s.length, a0 = ng ? 1 : 0, sm = n <= 11, T = []; let i = a0; while (i < n && (ng ? +s[i] <= x : +s[i] >= x)) { if (sm) T.push({ i, go: true }); i++; } if (sm) T.push({ i, go: false }); const answer = s.slice(0, i) + x + s.slice(i), sg = (t) => t.replace("-", "−"), ins = (k) => s.slice(0, k) + x + s.slice(k); let bj = a0; { while (bj < n && +s[bj] >= x) bj++; } const badR = ng && bj !== i && ins(bj) !== answer, L = [0];
    push(0, [`Chèn ${x} để được số lớn nhất`, `Insert ${x} for the largest number`], [`Chèn chữ số <b>${x}</b> vào một chỗ bất kỳ${ng ? ", nhưng không được đứng trước dấu trừ" : ""}. Chỗ nào cho số lớn nhất?`, `Insert the digit <b>${x}</b> anywhere${ng ? ", but not before the minus sign" : ""}. Which place gives the largest number?`], {});
    push(0, sm ? [`Lớn nhất: ${sg(answer)}`, `The largest: ${sg(answer)}`] : ["Số lớn nhất", "The largest number"], [`Chèn vào ${i === n ? "cuối" : `trước chữ số thứ ${num(i - a0 + 1)}`}.`, i === n ? "Insert at the end." : `Insert before digit number ${numE(i - a0 + 1)}.`], { at: i, fin: true });
    push(1, ng ? ["Làm như số dương?", "Treat it like a positive number?"] : ["Thử mọi chỗ rồi so sánh?", "Try every place and compare?"], ng ? [badR && sm ? `Được ${sg(ins(bj))}, <b>nhỏ hơn</b> ${sg(answer)}. Với số âm, <b>càng gần 0 càng lớn</b>.` : "Với số âm thì <b>càng gần 0 càng lớn</b>, nên phải làm ngược lại.", badR && sm ? `That gives ${sg(ins(bj))}, <b>smaller</b> than ${sg(answer)}. For negatives, <b>closer to 0 is larger</b>.` : "For negatives, <b>closer to 0 is larger</b>, so do the opposite."] : ["Có n + 1 chỗ, mỗi lần tạo và so một chuỗi dài n: <b>O(n²)</b>, quá chậm với 10⁵ chữ số.", "There are n + 1 places, each building and comparing a string of length n: <b>O(n²)</b>, too slow for 10⁵ digits."], ng && badR ? { at: bj, bad: true, fin: true } : {});
    push(2, ["Chỗ khác nhau đầu tiên quyết định", "The first difference decides"], ng ? [`Muốn phần số <b>nhỏ nhất</b>: chèn ${x} trước chữ số đầu tiên <b>lớn hơn ${x}</b>.`, `We want the digits <b>as small as possible</b>: insert ${x} before the first digit <b>larger than ${x}</b>.`] : [`Mọi kết quả dài bằng nhau. Chèn ${x} trước chữ số đầu tiên <b>nhỏ hơn ${x}</b> thì chỗ đó tăng lên sớm nhất.`, `All results have equal length. Inserting ${x} before the first digit <b>smaller than ${x}</b> raises the earliest place.`], { lines: [ng ? 2 : 0] });
    if (sm) T.forEach((t) => push(2, t.go ? [`${s[t.i]} ${ng ? "≤" : "≥"} ${x}: đi tiếp`, `${s[t.i]} ${ng ? "≤" : "≥"} ${x}: move on`] : t.i < n ? [`${s[t.i]} ${ng ? ">" : "<"} ${x}: chèn ở đây`, `${s[t.i]} ${ng ? ">" : "<"} ${x}: insert here`] : ["Hết số: chèn vào cuối", "End reached: insert last"], t.go ? [+s[t.i] === x ? "Bằng nhau thì chèn trước hay sau <b>như nhau</b>." : `Đặt ${x} vào đây thì số sẽ <b>nhỏ đi</b>.`, +s[t.i] === x ? "Equal, so before or after makes <b>no difference</b>." : `Putting ${x} here would make the number <b>smaller</b>.`] : t.i < n ? ["Không chỗ nào phía sau thắng được lợi thế này.", "No later place can beat this gain."] : ["Mọi chữ số đứng trước đều tốt hơn hoặc bằng.", "Every digit before it is at least as good."], { at: t.i, i: t.i, go: t.go, lines: t.go ? [ng ? 3 : 1] : [ng ? 3 : 1, 4] })); else push(2, ["Quét từ trái sang", "Scan from the left"], ["Dừng ở chữ số đầu tiên phù hợp.", "Stop at the first suitable digit."], { lines: [ng ? 3 : 1, 4] });
    end([sm ? `Số lớn nhất: <b>${sg(answer)}</b>.` : "Đã chèn xong.", sm ? `The largest number: <b>${sg(answer)}</b>.` : "The digit is in place."], ["Quét một lượt: <b>O(n)</b>.", "One scan: <b>O(n)</b>."], ["Các chuỗi dài bằng nhau? Chỉ cần quan tâm <b>chỗ khác nhau đầu tiên</b>.", "Strings of equal length? Only <b>the first difference</b> matters."], { at: i, fin: true, lines: [4] });
    return { answer, steps, s: sm ? sg(s) : "", x, n, sm, sa: sm ? sg(answer) : "✓", answer };
  },

  draw(st, g, { s, x, n, sm, sa }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(số quá dài để vẽ)", "(number too long to draw)"]); else { const u = Math.min(42, (W - 12) / (n + 1)), at = st.at, X = (i) => W / 2 + (i - (n - 1) / 2 + (st.fin ? (i >= at ? 0.5 : -0.5) : 0)) * u, y2 = y + 76, h = 44; [...s].forEach((c, i) => { const now = st.i === i && !st.fin, sign = c === "−"; g.box("d" + i, X(i), y2, u - 6, h, { t: c, size: Math.min(21, u - 8), bold: true, r: 7, c: sign ? "line" : now ? (st.go ? "g1" : "g2") : st.at != null && i < at ? "g0" : "g0", fill: sign ? "pane" : now || (st.at != null && i < at) ? "tint" : "pane", on: now }); }); const xp = st.fin ? W / 2 + (at - n / 2) * u : st.at != null ? (at < n ? X(at) - u / 2 : X(n - 1) + u / 2 + 3) : W / 2; const yp = st.fin ? y2 : y + 22; g.box("x", xp, yp, st.fin ? u - 6 : 34, st.fin ? h : 34, { t: String(x), size: Math.min(21, u - 8), bold: true, r: 7, c: st.bad ? "red" : "g2", fill: st.fin || (st.at != null && !st.go) ? "solid" : "tint", on: true, layer: 2 }); if (st.at != null && !st.fin) g.line("ar", xp, yp + 18, xp, y2 + h / 2, { c: st.go ? "g1" : "g2", w: 2.4, dash: st.go }); y = y2 + 36; }
    if (st.done) ans(sa);
    g.text("floor", 0, y, "");
  },
};
