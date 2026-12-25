const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2375, Construct Smallest Number From DI String. Write 1, 2, 3… in order, which already pleases every I. Then turn each run of D around, digits and all, which fixes the run while keeping the smallest digits in front. Viewers play, pause, step or scrub, switch language, change speed and try random short patterns of I and D.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["DDIIDID"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["IIIDIDDD"] },
    ex1: { name: ["Toàn chữ D", "Only D's"], input: ["DDD"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 8), () => "ID"[r(0, 1)]).join("")];
  },
  code: [
    ["kết quả = rỗng,     chồng = rỗng", "result = empty,     pile = empty"],
    ["với i từ 0 tới n:", "for i from 0 to n:"],
    ["    đặt chữ số i + 1 lên chồng", "    push digit i + 1 on the pile"],
    ["    gặp chữ I hoặc hết mẫu:   lấy hết chồng ra kết quả          (tức là đảo ngược đoạn D)", "    at an I or the end:   pop the whole pile to the result          (this reverses the run of D's)"],
    ["trả về kết quả", "return result"],
  ],

  record([s]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, A = Array.from({ length: n + 1 }, (_, i) => i + 1), G = []; for (let i = 0, a = 0; i <= n; i++) if (i === n || s[i] === "I") { G.push([a, i]); a = i + 1; } const answer = G.map(([a, b]) => A.slice(a, b + 1).reverse().join("")).join(""), B = G.filter(([a, b]) => b > a), F = [...answer].map(Number);
    push(0, ["Tạo số nhỏ nhất theo mẫu", "The smallest number for a pattern"], ["<b>I</b>: chữ số sau lớn hơn. <b>D</b>: chữ số sau nhỏ hơn. Mỗi chữ số 1 tới 9 dùng nhiều nhất một lần.", "<b>I</b>: the next digit is larger. <b>D</b>: the next digit is smaller. Each digit 1 to 9 at most once."], { v: null });
    push(0, [`Nhỏ nhất: ${answer}`, `The smallest: ${answer}`], [`Mẫu dài ${n} thì số có ${n + 1} chữ số.`, `A pattern of ${n} gives ${n + 1} digits.`], { v: F, chk: true });
    const f = s.indexOf("D");
    push(1, ["Luôn viết chữ số nhỏ nhất còn lại?", "Always write the smallest digit left?"], f >= 0 ? [`Viết tới ${f + 1} thì gặp D: cần chữ số <b>nhỏ hơn</b> nhưng đã dùng hết.`, `After writing ${f + 1} comes a D: we need a <b>smaller</b> digit but none is left.`] : ["Lần này không có D nên đúng. Có D thì cần chữ số <b>nhỏ hơn</b> mà đã dùng hết.", "There is no D here, so it works. A D needs a <b>smaller</b> digit, and none is left."], { v: A.map((x, i) => (f < 0 || i <= f ? x : null)), chk: true, bad: f });
    push(2, [`Viết sẵn 1 tới ${n + 1}`, `Write 1 to ${n + 1}`], B.length ? ["Chữ I nào cũng đúng rồi. Chỉ còn các <b>đoạn D</b> bị sai.", "Every I is already right. Only the <b>runs of D</b> are wrong."] : ["Mẫu chỉ có I nên xong luôn.", "The pattern has only I's, so we are done."], { v: A, chk: true, lines: [0, 1, 2] });
    const v = [...A]; B.forEach(([a, b], k) => { push(2, [`Đoạn ${b - a} chữ D: chữ số ${a + 1} tới ${b + 1}`, `A run of ${b - a} D${es(b - a)}: digits ${a + 1} to ${b + 1}`], ["Cần các chữ số này <b>giảm dần</b>.", "These digits must <b>decrease</b>."], { v: [...v], chk: true, gr: [a, b], lines: [2] }); const q = v.slice(a, b + 1).reverse(); q.forEach((x, i) => { v[a + i] = x; }); push(2, [`Đảo ngược: ${q.join(" ")}`, `Turn it around: ${q.join(" ")}`], ["Vẫn dùng <b>đúng các chữ số nhỏ nhất</b> cho chỗ này, nên không thể nhỏ hơn.", "It still uses <b>the smallest digits possible</b> here, so nothing beats it."], { v: [...v], chk: true, gr: [a, b], ok: true, lines: [3] }); });
    end([`Số nhỏ nhất: <b>${answer}</b>.`, `The smallest number: <b>${answer}</b>.`], ["Mỗi chữ số lên và xuống chồng một lần: <b>O(n)</b>.", "Each digit goes on and off the pile once: <b>O(n)</b>."], ["Bắt đầu từ dãy <b>tốt nhất</b>, rồi sửa <b>ít nhất</b> có thể.", "Start from the <b>best</b> row, then fix it <b>as little</b> as possible."], { v: F, chk: true, lines: [4] });
    return { answer, steps, s, n, answer };
  },

  draw(st, g, { s, n, answer }) {
    const { W } = g;
    let y = 0;
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const m = n + 1, cw = Math.min(40, (W - 14) / m), X = (i) => W / 2 + (i - n / 2) * cw, r = Math.min(13, cw / 2 - 3), H = Math.min(170, m * 19), top = y + r + 2, Y = (v) => top + (H * (m - v)) / Math.max(1, m - 1) , v = st.v || Array(m).fill(null); [...s].forEach((c, i) => { if (v[i] == null || v[i + 1] == null) return; const ok = c === "I" ? v[i + 1] > v[i] : v[i + 1] < v[i]; g.line("e" + i, X(i), Y(v[i]), X(i + 1), Y(v[i + 1]), { c: ok ? "g2" : "red", w: ok ? 2.4 : 3 }); }); v.forEach((d, i) => { if (d == null) return; const on = st.gr && i >= st.gr[0] && i <= st.gr[1]; g.box("d" + d, X(i), Y(d), 2 * r, 2 * r, { t: String(d), size: Math.min(15, r + 2), bold: true, r, c: st.done ? "g2" : on ? (st.ok ? "g2" : "g1") : "g0", fill: "tint", on: !!on }); }); y = top + H + r + 12; [...s].forEach((c, i) => { const a = v[i], b = v[i + 1], ok = a != null && b != null ? (c === "I" ? b > a : b < a) : null, bd = st.bad === i, on = st.gr && i >= st.gr[0] && i < st.gr[1]; g.box("p" + i, (X(i) + X(i + 1)) / 2, y + 13, Math.min(30, cw - 4), 26, { t: c, size: 15, bold: true, r: 5, c: bd || ok === false ? "red" : ok ? "g2" : "soft", fill: ok == null && !bd ? "pane" : "tint", on: !!on || bd }); }); y += 34; if (!st.done) { v.forEach((d, i) => g.text("w" + i, X(i), y + 8, d == null ? "·" : String(d), { size: 17, bold: true, c: d == null ? "soft" : st.gr && i >= st.gr[0] && i <= st.gr[1] ? "g1" : "ink" })); y += 24; }
    if (st.done) ans([answer, answer]);
    g.text("floor", 0, y, "");
  },
};
