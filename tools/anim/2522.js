const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2522, Partition String Into Substrings With Values at Most K. Keep stretching the current piece while its value stays within k; cut only when forced. A longer piece leaves a shorter rest, which never needs more cuts. Viewers play, pause, step or scrub, switch language, change speed and try random digit strings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["2791384", 50] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["165462", 60] },
    ex1: { name: ["Có chữ số quá lớn", "A digit is too large"], input: ["238182", 5] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 9), () => r(1, 9)).join(""), r(0, 9) < 2 ? r(4, 9) : r(9, 400)];
  },
  code: [
    ["số đoạn = 1,     hiện tại = 0", "pieces = 1,     current = 0"],
    ["với mỗi chữ số d:", "for each digit d:"],
    ["    d > k:   trả về −1          (một mình nó đã quá lớn)", "    d > k:   return −1          (too large even alone)"],
    ["    hiện tại × 10 + d > k:   số đoạn += 1,     hiện tại = d", "    current × 10 + d > k:   pieces += 1,     current = d"],
    ["    không thì:   hiện tại = hiện tại × 10 + d", "    otherwise:   current = current × 10 + d"],
    ["trả về số đoạn", "return pieces"],
  ],

  record([s, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, sm = n <= 13; let p = 1, c = 0, st0 = 0, answer = 0; const T = [], cut = []; for (let i = 0; i < n; i++) { const d = +s[i]; if (d > k) { T.push({ i, d, bad: true, cut: [...cut] }); answer = -1; break; } const t = c * 10 + d; if (t > k) { p++; cut.push(i); T.push({ i, d, t, over: true, p, c: d, cut: [...cut] }); c = d; } else { T.push({ i, d, t, p, c: t, first: !c, cut: [...cut] }); c = t; } } if (answer >= 0) answer = p;
    const big = [...s].findIndex((d) => +d > k);
    push(0, [`Cắt thành đoạn không quá ${num(k)}`, `Cut into pieces of at most ${numE(k)}`], ["Mỗi đoạn đọc như một số. Dùng <b>ít đoạn nhất</b>.", "Each piece is read as a number. Use the <b>fewest pieces</b>."], {});
    push(0, answer < 0 ? ["Không cắt được", "It cannot be done"] : [`Ít nhất ${num(answer)} đoạn`, `At least ${numE(answer)} piece${es(answer)}`], answer < 0 ? [`Chữ số <b>${s[big]}</b> một mình đã lớn hơn ${num(k)}, nên trả về −1.`, `The digit <b>${s[big]}</b> alone exceeds ${numE(k)}, so return −1.`] : ["Chỉ cần mỗi chữ số không quá k là luôn cắt được.", "Whenever no digit exceeds k, some cut always works."], { cut: answer < 0 ? [] : cut, up: n - 1, fin: answer >= 0, bg: big });
    push(1, ["Thử mọi cách cắt?", "Try every way to cut?"], ["Giữa hai chữ số có thể cắt hoặc không: <b>2ⁿ⁻¹</b> cách.", "Between any two digits you may cut or not: <b>2ⁿ⁻¹</b> ways."], { q: true });
    push(2, ["Kéo đoạn dài hết mức", "Stretch each piece as far as it goes"], ["Đoạn đầu càng dài thì phần còn lại <b>càng ngắn</b>, và phần ngắn hơn không bao giờ cần nhiều đoạn hơn.", "A longer first piece leaves a <b>shorter rest</b>, and a shorter rest never needs more pieces."], { lines: [0] });
    if (sm) T.forEach((t) => push(2, t.bad ? [`${t.d} > ${num(k)}: dừng`, `${t.d} > ${numE(k)}: stop`] : t.over ? [`${num(t.t)} > ${num(k)}: cắt trước ${t.d}`, `${numE(t.t)} > ${numE(k)}: cut before ${t.d}`] : [`Thêm ${t.d}: ${num(t.t)} vẫn vừa`, `Add ${t.d}: ${numE(t.t)} still fits`], t.bad ? ["Một chữ số đã quá lớn thì không cách cắt nào cứu được.", "One digit too large: no cut can help."] : t.over ? [`Mở đoạn mới bắt đầu bằng ${t.d}. Đã có <b>${t.p}</b> đoạn.`, `Open a new piece starting with ${t.d}. <b>${t.p}</b> pieces so far.`] : [`${num(t.t)} ≤ ${num(k)}, nối vào đoạn hiện tại.`, `${numE(t.t)} ≤ ${numE(k)}, so join it to the current piece.`], { cut: t.cut, up: t.i, bg: t.bad ? t.i : -1, on: true, over: !!t.over, cu: t.bad ? null : num(t.c), cuE: t.bad ? null : numE(t.c), p: t.p, lines: [1, t.bad ? 2 : t.over ? 3 : 4] })); else push(2, ["Đi một lượt từ trái sang", "One pass from the left"], ["Chỉ cắt khi bắt buộc.", "Cut only when forced."], { lines: [1, 2, 3, 4] });
    end(answer < 0 ? ["Không cắt được: <b>−1</b>.", "Impossible: <b>−1</b>."] : [`Ít nhất <b>${num(answer)}</b> đoạn.`, `At least <b>${numE(answer)}</b> piece${es(answer)}.`], ["Một lượt qua chuỗi: <b>O(n)</b>.", "One pass over the string: <b>O(n)</b>."], ["Phần còn lại ngắn hơn luôn dễ hơn? Hãy <b>tham lam</b>: lấy dài nhất có thể.", "A shorter rest is always easier? Be <b>greedy</b>: take as much as fits."], { cut: answer < 0 ? [] : cut, up: n - 1, fin: answer >= 0, bg: big, lines: [answer < 0 ? 2 : 5] });
    return { answer, steps, s, n, sm, kk: num(k), kE: numE(k), out: num(answer), answer };
  },

  draw(st, g, { s, n, sm, kk, kE, out, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    note("k", [`k = ${kk}`, `k = ${kE}`], { size: 13.5, bold: true }); if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { const u = st.up == null ? -1 : st.up, ct = st.cut || [], gp = 12, cw = Math.min(38, (W - 12 - gp * Math.max(0, answer - 1)) / n), tot = cw * n + gp * ct.length, x0 = W / 2 - tot / 2, kd = ["g0", "g3", "g4", "g2"], pi = (i) => ct.filter((q) => q <= i).length, X = (i) => x0 + cw * (i + 0.5) + gp * pi(i), cy = y + 20; for (let i = 0; i < n; i++) { const bad = i === st.bg, on = i <= u && !(st.bg >= 0 && !st.on); g.box("d" + i, X(i), cy, cw - 3, 34, { t: s[i], size: Math.min(17, cw * 0.5 + 3), bold: true, c: bad ? "red" : on ? kd[pi(i) % 4] : "soft", fill: bad || on ? "tint" : "pane", on: bad || (st.on && i === u) }); if (st.q && i < n - 1) g.text("q" + i, x0 + cw * (i + 1), cy + 28, "?", { size: 13, bold: true, c: "red" }); } y += 44; if (u >= 0 && !(st.bg >= 0)) { const bs = [0, ...ct, u + 1]; for (let j = 0; j + 1 < bs.length; j++) { const a = bs[j], b = bs[j + 1] - 1, c = kd[j % 4], last = st.on && j === bs.length - 2; g.line("u" + j, X(a) - cw / 2 + 3, y + 3, X(b) + cw / 2 - 3, y + 3, { c, w: last ? 4 : 2.6 }); } } y += 12; if (st.on && st.cu != null) chips("z", [[`đoạn hiện tại: ${st.cu}`, `current: ${st.cuE}`], [`số đoạn: ${st.p}`, `pieces: ${st.p}`]], (_, i) => (i ? "g2" : st.over ? "g1!" : "g0"), { size: 13 }); }
    if (st.done) ans(answer < 0 ? "−1" : [`${out} đoạn`, `${answer} piece${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
