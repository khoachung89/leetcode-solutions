const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2439, Minimize Maximum of Array. Units only move left, so the first cells can never lose what they hold together. Their total shared out evenly is a floor nobody can get below, and the highest such floor is the answer. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays as bars.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 9, 1, 4, 8, 3]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 7, 1, 6]] },
    ex1: { name: ["Ô đầu không chuyển đi đâu được", "The first cell is stuck"], input: [[10, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 9), () => r(0, 12))];
  },
  code: [
    ["tốt nhất = 0,     tổng = 0", "best = 0,     total = 0"],
    ["với mỗi i:   tổng += A[i]          (tổng của i + 1 ô đầu)", "for each i:   total += A[i]          (total of the first i + 1 cells)"],
    ["    mức = tổng / (i + 1),   làm tròn lên", "    level = total / (i + 1),   rounded up"],
    ["    tốt nhất = max(tốt nhất,   mức)", "    best = max(best,   level)"],
    ["trả về tốt nhất", "return best"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 11 && A.every((v) => v < 1000), T = []; let answer = 0, s = 0, bi = 0; A.forEach((x, i) => { s += x; const l = Math.ceil(s / (i + 1)), up = l > answer; if (up) { answer = l; bi = i; } if (sm) T.push({ i, s, l, up, a: answer }); }); const Z = [...A]; for (let i = n - 1; i > 0; i--) if (Z[i] > answer) { Z[i - 1] += Z[i] - answer; Z[i] = answer; } const av = Math.ceil(s / n);
    push(0, ["Chuyển từng đơn vị sang trái", "Move units one step left"], ["Lấy 1 từ một ô, thêm vào ô <b>ngay bên trái</b>, bao nhiêu lần tuỳ ý. Làm cho số lớn nhất <b>nhỏ nhất có thể</b>.", "Take 1 from a cell and add it to the cell <b>just left</b>, as often as you like. Make the maximum <b>as small as possible</b>."], { V: A });
    push(0, [`Hạ được xuống ${num(answer)}`, `It can come down to ${numE(answer)}`], sm ? [`Ví dụ thành <b>${Z.join(", ")}</b>.`, `For example <b>${Z.join(", ")}</b>.`] : ["Ô đầu tiên chỉ nhận chứ không cho được.", "The first cell can only receive."], { V: Z, lv: answer });
    push(1, ["San đều cả mảng?", "Level the whole array?"], av < answer ? [`Trung bình là ${num(av)}, nhưng <b>không đạt được</b>: đơn vị không chạy sang phải.`, `The average is ${numE(av)}, but it is <b>out of reach</b>: nothing moves right.`] : ["Lần này vừa đúng, nhưng nếu số lớn nằm bên trái thì không san được, vì đơn vị <b>không chạy sang phải</b>.", "It works here, but not when large values sit on the left: nothing <b>moves right</b>."], { V: A, lv: av, bad: av < answer });
    push(2, ["Các ô đầu không mất gì cả", "The first cells never lose anything"], ["Tổng của i + 1 ô đầu chỉ có thể <b>tăng</b>. Chia đều nhất thì vẫn có ô ít nhất bằng <b>tổng / (i + 1)</b>.", "The total of the first i + 1 cells can only <b>grow</b>. Even shared evenly, some cell holds at least <b>total / (i + 1)</b>."], { V: A, lines: [0] });
    if (sm) T.forEach((t) => push(2, [`${t.i + 1} ô đầu: mức ${t.l}`, `First ${t.i + 1}: level ${t.l}`], [`${t.s} / ${t.i + 1}${t.s % (t.i + 1) ? " làm tròn lên" : ""} = ${t.l}. ${t.up ? `Cao nhất mới: <b>${t.a}</b>.` : `Cao nhất vẫn là <b>${t.a}</b>.`}`, `${t.s} / ${t.i + 1}${t.s % (t.i + 1) ? " rounded up" : ""} = ${t.l}. ${t.up ? `New highest: <b>${t.a}</b>.` : `The highest is still <b>${t.a}</b>.`}`], { V: A, g: t.i, l: t.l, a: t.a, up: t.up, lines: [1, 2, 3] })); else push(2, ["Tính mức cho từng đoạn đầu", "A level for every beginning"], ["Giữ mức cao nhất.", "Keep the highest."], { lines: [1, 2, 3] });
    push(2, ["Mức cao nhất đạt được thật", "The highest level is reachable"], ["Từ phải sang, ô nào vượt mức thì <b>đẩy phần thừa sang trái</b>. Phía trước luôn còn chỗ.", "From the right, any excess is <b>pushed left</b>. There is always room ahead."], { V: Z, lv: answer, lines: [4] });
    end([`Giá trị lớn nhất nhỏ nhất: <b>${num(answer)}</b>.`, `The smallest maximum: <b>${numE(answer)}</b>.`], ["Một lượt cộng dồn: <b>O(n)</b>.", "One running total: <b>O(n)</b>."], ["Tìm <b>cái không thể giảm</b> trong mỗi đoạn đầu, rồi lấy lớn nhất.", "Find what each beginning <b>cannot get below</b>, then take the largest."], { V: Z, lv: answer, lines: [4] });
    return { answer, steps, A, n, sm, out: num(answer), outE: numE(answer), mxA: Math.max(1, ...(sm ? A : [1]), answer) };
  },

  draw(st, g, { A, n, sm, out, outE, mxA }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const bars = (k, list, H, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, most = Math.max(1, o.top || 0, ...list), base = y + H + 2, size = sizeOf(list, c - 4, 16); list.forEach((v, i) => { const h = Math.max(3, v / most * H); g.box(k + i, X(i), base - h / 2, c - (c > 24 ? 8 : 3), h, { r: 3, ...look(f(v, i)) }); g.text(k + "v" + i, X(i), base + 13, v, { size, bold: true, c: "ink" }); if (o.idx) g.text(k + "i" + i, X(i), base + 30, i, { size: 12.5 }); }); y = base + (o.idx ? 42 : 26); return { X, c, base, Y: (v) => base - v / most * H }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng hay số quá lớn để vẽ)", "(array or numbers too large to draw)"]); else { y += 8; const C = bars("v", st.V, 104, (_, i) => (st.g != null ? (i <= st.g ? "g0" + (i === st.g ? "!" : "") : "-") : st.lv != null ? (st.bad ? (st.V[i] > st.lv ? "red" : "g0") : "g2") : "g0"), { max: 44, top: mxA }), h = C.c / 2; if (st.g != null) { const Y = C.Y(st.l); g.line("lv", C.X(0) - h, Y, C.X(st.g) + h, Y, { c: "g1", w: 3, layer: 2 }); g.line("br", C.X(0) - h + 3, y, C.X(st.g) + h - 3, y, { c: "g0", w: 3 }); } if (st.lv != null) { const Y = C.Y(st.lv); g.line("lv", C.X(0) - h, Y, C.X(n - 1) + h, Y, { c: st.bad ? "red" : "g1", w: 3, layer: 2, dash: st.bad }); } y += 10; if (st.g != null) chips("z", [[`mức: ${st.l}`, `level: ${st.l}`], [`cao nhất: ${st.a}`, `highest: ${st.a}`]], (_, i) => (i ? "g2" + (st.up ? "!" : "") : "g1"), { size: 13 }); }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
