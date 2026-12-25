const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2575, Find the Divisibility Array of a String. The number itself grows without limit, but only its remainder matters. Adding a digit d turns remainder r into (10r + d) mod m, just like long division at school. Viewers play, pause, step or scrub, switch language, change speed and try random digit strings and a small divisor.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["1442765", 12] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["998244353", 3] },
    ex1: { name: ["Có số 0 ở đầu", "Leading zeros"], input: ["0070", 7] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 10), () => r(0, 9)).join(""), r(2, 15)];
  },
  code: [
    ["dư = 0", "rem = 0"],
    ["với mỗi chữ số d từ trái sang:", "for each digit d from the left:"],
    ["    dư = (dư × 10 + d) mod m", "    rem = (rem × 10 + d) mod m"],
    ["    ghi 1 nếu dư = 0,     ngược lại ghi 0", "    append 1 if rem = 0,     otherwise 0"],
    ["trả về dãy đã ghi", "return the list"],
  ],

  record([w, m]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = w.length, sm = n <= 11 && m < 1000, answer = [], R = [], T = []; let q = 0; [...w].forEach((c, i) => { const o = q, x = q * 10 + Number(c); q = x % m; answer.push(q ? 0 : 1); R.push(q); if (sm) T.push({ i, c, o, x, q }); }); const c1 = answer.filter((v) => v).length, L = R.lastIndexOf(0);
    push(0, [`Phần đầu nào chia hết cho ${num(m)}?`, `Which front parts divide by ${numE(m)}?`], ["Đọc chuỗi số từ trái sang. Với <b>mỗi phần đầu</b>, ghi 1 nếu nó chia hết, ghi 0 nếu không.", "Read the digits from the left. For <b>each front part</b>, write 1 if it is divisible, else 0."], {});
    push(0, [`Có ${num(c1)} phần đầu chia hết`, `${numE(c1)} front part${es(c1)} divisible`], L >= 0 && sm ? [`Ví dụ ${w.slice(0, L + 1)} = ${m} × ${Number(w.slice(0, L + 1)) / m}.`, `For example ${w.slice(0, L + 1)} = ${m} × ${Number(w.slice(0, L + 1)) / m}.`] : ["Các ô xanh lá là 1.", "Green cells are 1."], { k: n, all: true });
    push(1, ["Đổi từng phần đầu thành số?", "Turn each front part into a number?"], ["Chuỗi dài tới <b>100.000 chữ số</b>, không kiểu số nào chứa nổi.", "The string has up to <b>100,000 digits</b>. No number type can hold that."], {});
    push(2, ["Chỉ cần nhớ số dư", "Only the remainder matters"], ["Thêm chữ số d vào x thành 10x + d. <b>Số dư mới</b> chỉ phụ thuộc số dư cũ và d.", "Appending d to x gives 10x + d. <b>The new remainder</b> depends only on the old one and d."], { k: 0, lines: [0] });
    T.forEach((t) => push(2, [`${t.o} × 10 + ${t.c} = ${t.x}, dư ${t.q}`, `${t.o} × 10 + ${t.c} = ${t.x}, remainder ${t.q}`], t.q ? [`${t.x} chia ${m} còn dư ${t.q}: ghi <b>0</b>.`, `${t.x} divided by ${m} leaves ${t.q}: write <b>0</b>.`] : ["Dư 0, tức là chia hết: ghi <b>1</b>.", "Remainder 0 means divisible: write <b>1</b>."], { k: t.i + 1, ...t, lines: [1, 2, 3] })); if (!T.length) push(2, ["Hạ từng chữ số xuống", "Bring down digit by digit"], ["Như phép chia ở tiểu học.", "Like long division at school."], { lines: [1, 2, 3] });
    end(sm ? [`Đáp án: <b>${answer.join(", ")}</b>.`, `The answer: <b>${answer.join(", ")}</b>.`] : [`Có <b>${num(c1)}</b> số 1.`, `There ${c1 === 1 ? "is" : "are"} <b>${numE(c1)}</b> one${es(c1)}.`], ["Mỗi chữ số vài phép tính: <b>O(n)</b>.", "A few operations per digit: <b>O(n)</b>."], ["Số quá dài mà chỉ hỏi chia hết? Mang theo <b>số dư</b> là đủ.", "A huge number and only divisibility? Carry <b>the remainder</b>."], { k: n, all: true, lines: [4] });
    return { answer, steps, w, m, R, sm, n, answer };
  },

  draw(st, g, { w, m, R, sm, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { const k = st.k || 0, no = (L) => L.map((v, i) => (i < k ? v : "")), C = table("t", [[...w], no(R), no(answer)], (v, i, j) => (v === "" ? "~" : i === 0 ? (j === st.i ? "g1!" : j < k ? "g0" : "") : i === 1 ? (j === st.i ? "g3!" : st.i != null && j === st.i - 1 ? "g3" : R[j] ? "" : "g2") : (answer[j] ? "g2" : "-") + (j === st.i ? "!" : "")), { side: [["chữ số", "digit"], [`dư cho ${m}`, `mod ${m}`], ["ghi", "write"]].map((q) => g.t(q)), sw: 66, max: 42, h: 34, size: 15 }); if (st.i != null) note("n", [`đang xét số ${w.slice(0, st.i + 1)}`, `the front part is ${w.slice(0, st.i + 1)}`], { size: 13 }); }
    if (st.done) ans(sm ? answer.join(", ") : ["xong", "done"]);
    g.text("floor", 0, y, "");
  },
};
