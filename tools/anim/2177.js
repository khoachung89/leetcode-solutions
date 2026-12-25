const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2177, Find Three Consecutive Integers That Sum to a Given Number. Name the middle number x. One above and one below cancel out, so three in a row add up to exactly 3x, and no searching is needed. Viewers play, pause, step or scrub, switch language, change speed and try random random sums.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [15] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [33] },
    ex1: { name: ["Không chia hết cho 3", "Not a multiple of 3"], input: [14] },
    ex2: { name: ["Tổng bằng 0", "A sum of 0"], input: [0] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(0, 45)];
  },
  code: [
    ["num không chia hết cho 3:   trả về danh sách rỗng", "num is not a multiple of 3:   return an empty list"],
    ["x = num / 3          (số ở giữa)", "x = num / 3          (the middle number)"],
    ["trả về [x − 1, x, x + 1]", "return [x − 1, x, x + 1]"],
  ],

  record([N]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const q = N % 3, x = Math.floor(N / 3), ok = q === 0, answer = ok ? [x - 1, x, x + 1] : [], sm = N <= 45, col3 = sm && x >= 1, tr = [x - 1, x, x + 1], s = (v) => String(v).replace("-", "−"), t1 = 3 * x, t2 = 3 * x + 3;
    push(0, [`Ba số liên tiếp có tổng ${num(N)}`, `Three in a row adding up to ${numE(N)}`], ["Ví dụ 4, 5, 6 là ba số nguyên liên tiếp. Không có thì trả về danh sách rỗng.", "For example 4, 5, 6 are three consecutive integers. Return an empty list if none exist."], { v: 0 });
    push(0, ok ? [`${s(num(x - 1))} + ${num(x)} + ${num(x + 1)}`, `${s(numE(x - 1))} + ${numE(x)} + ${numE(x + 1)}`] : ["Không có bộ ba nào", "No such three"], ok ? [`Tổng đúng bằng ${num(N)}.`, `They add up to exactly ${numE(N)}.`] : [`Tổng chỉ có thể là ${num(t1)} hoặc ${num(t2)}, nhảy qua ${num(N)}.`, `The sums jump from ${numE(t1)} to ${numE(t2)}, skipping ${numE(N)}.`], { v: ok ? 1 : 3 });
    push(1, ["Thử từng số đầu tiên?", "Try every first number?"], ["Bắt đầu từ 0, 1, 2, … rồi cộng thử. num tới <b>10¹⁵</b> thì không bao giờ xong.", "Start from 0, 1, 2, … and add up. With num up to <b>10¹⁵</b> this never ends."], { v: 0 });
    push(2, ["Gọi số ở giữa là x", "Call the middle one x"], ["Ba số là <b>x − 1, x, x + 1</b>. Đặt ẩn ở giữa thì hai bên đối xứng.", "The three are <b>x − 1, x, x + 1</b>. Starting from the middle makes both sides mirror each other."], { v: 2, nm: true });
    push(2, ["Dời một viên: ba cột bằng nhau", "Move one dot: three equal columns"], ["Lấy 1 từ x + 1 bù cho x − 1. Tổng luôn là <b>3x</b>.", "Take 1 from x + 1 and give it to x − 1. The sum is always <b>3x</b>."], { v: 4, nm: true });
    push(2, ok ? [`${num(N)} chia hết cho 3`, `${numE(N)} is a multiple of 3`] : [`${num(N)} chia 3 dư ${q}`, `${numE(N)} leaves ${q} when divided by 3`], ok ? [`x = ${num(N)} / 3 = <b>${num(x)}</b>.`, `x = ${numE(N)} / 3 = <b>${numE(x)}</b>.`] : ["Không thể bằng 3x. Trả về danh sách rỗng.", "It cannot equal 3x. Return an empty list."], { v: ok ? 4 : 5, lines: ok ? [0, 1] : [0] });
    if (ok) push(2, ["Trả lại viên đã dời", "Move the dot back"], [`Ba số: <b>${s(num(x - 1))}, ${num(x)}, ${num(x + 1)}</b>.`, `The three: <b>${s(numE(x - 1))}, ${numE(x)}, ${numE(x + 1)}</b>.`], { v: 1, lines: [2] });
    end(ok ? [`<b>${s(num(x - 1))}, ${num(x)}, ${num(x + 1)}</b>.`, `<b>${s(numE(x - 1))}, ${numE(x)}, ${numE(x + 1)}</b>.`] : ["Không có: <b>danh sách rỗng</b>.", "None: <b>an empty list</b>."], ["Một phép chia: <b>O(1)</b>.", "One division: <b>O(1)</b>."], ["Trước khi viết vòng lặp, thử viết <b>phương trình</b>. Chọn ẩn ở giữa.", "Before writing a loop, write the <b>equation</b>. Pick the middle as the unknown."], { v: ok ? 1 : 3, lines: [ok ? 2 : 0] });
    return { answer, steps, q, x0: x, col3, ok, A1: tr.map((v) => s(num(v))), A2: tr.map((v) => s(numE(v))) };
  },

  draw(st, g, { q, x0, col3, ok, A1, A2 }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const lb = g.t(["v", "e"]) === "v" ? A1 : A2, cw = Math.min(84, (W - 20) / 3), X = (i) => W / 2 + (i - 1) * cw; if (col3) { const mx = x0 + 1, h = Math.min(24, 190 / mx), d = Math.min(h - 3, 22), yb = y + 10 + mx * h; g.line("ax", X(0) - cw / 2, yb, X(2) + cw / 2, yb, { c: "soft", w: 1.8 }); [x0 - 1, x0, x0 + 1].forEach((c, i) => { for (let z = 0; z < x0 + 1; z++) { if (i === 2 && z === x0) continue; if (i < 2 && z >= (i === 0 && st.v < 0 ? 0 : i === 0 ? x0 - 1 : x0)) continue; g.box(`d${i}_${z}`, X(i), yb - (z + 0.5) * h, d * 1.7, d, { t: "", r: 5, c: !st.v ? "line" : st.v === 3 ? "soft" : "g0", fill: st.v ? "solid" : "none" }); } }); const mv = st.v >= 4; if (st.v) g.box("mv", X(mv ? 0 : 2), yb - ((mv ? x0 - 1 : x0) + 0.5) * h, d * 1.7, d, { t: "", r: 5, c: "g1", fill: "solid" }); if (st.v === 5) for (let z = 0; z < q; z++) g.box("q" + z, X(z), yb - (x0 + 0.5) * h, d * 1.7, d, { t: "", r: 5, c: "red", fill: "tint", on: true }); y = yb + 6; } if (st.v !== 0) { const nm = ["x − 1", "x", "x + 1"], t = st.nm ? (st.v === 4 ? ["x", "x", "x"] : nm) : st.v === 1 ? lb : st.v === 4 ? [lb[1], lb[1], lb[1]] : st.v === 5 ? [lb[1], lb[1], lb[1]] : nm, z = Math.max(...t.map((v) => v.length)); if (st.v !== 3) { t.forEach((v, i) => { const big = z > 9; g.box("n" + i, big ? W / 2 : X(i), y + 20 + (big ? i * 34 : 0), big ? 210 : cw - 10, 29, { t: v, size: 15, bold: true, r: 6, c: i === 1 ? "g2" : "g0", fill: "tint" }); }); y += z > 9 ? 110 : 42; } } if (st.v === 5) note("r", [`dư ${q}: không chia đều được`, `${q} left over: no equal columns`], { c: "red" });
    if (st.done) ans(ok ? (A1[2].length > 9 ? ["xong", "done"] : `[${lb.join(", ")}]`) : "[ ]");
    g.text("floor", 0, y, "");
  },
};
