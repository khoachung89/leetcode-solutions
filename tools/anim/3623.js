const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3623, Count Number of Trapezoids I. A trapezoid is one horizontal segment on one row plus one on another, chosen independently. Count segments per row, then each new row pairs with every segment seen before it. Viewers play, pause, step or scrub, switch language, change speed and try random points in the plane.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[0, 0], [2, 0], [5, 0], [1, 2], [4, 2], [0, 3], [3, 3], [4, 3], [2, 5]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 0], [2, 0], [3, 0], [2, 2], [3, 2]]] },
    ex1: { name: ["Chỉ một hàng", "Only one row"], input: [[[0, 0], [1, 0], [2, 0], [3, 0]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const o = []; for (let q = 0; q < 6; q++) for (let x = 0; x < 6; x++) if (r(0, 9) < 3) o.push([x, q]); while (o.length < 4) o.push([o.length, 6]); return [o];
  },
  code: [
    ["đếm số điểm c trên mỗi hàng y", "count the points c on each row y"],
    ["đáp án = 0,   đoạn trước = 0", "answer = 0,   segments before = 0"],
    ["với mỗi hàng có c điểm:", "for each row with c points:"],
    ["    s = c(c − 1) / 2      (số đoạn ngang trên hàng)", "    s = c(c − 1) / 2      (horizontal segments on the row)"],
    ["    đáp án += s · đoạn trước", "    answer += s · segments before"],
    ["    đoạn trước += s", "    segments before += s"],
    ["return đáp án   (mod 10⁹ + 7)", "return answer   (mod 10⁹ + 7)"],
  ],

  record([P]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const C = new Map(); P.forEach(([, v]) => C.set(v, (C.get(v) || 0) + 1)); const Y = [...C.keys()].sort((a, b) => a - b), MD = 1000000007n; let a = 0n, b = 0n; const T = []; Y.forEach((v, i) => { const c = C.get(v), s = c * (c - 1) / 2, ad = BigInt(s) * b, a0 = a; a = (a + ad) % MD; if (i < 20) T.push({ i, v, c, s, bf: Number(b), ad: Number(ad % MD), a: Number(a) }); b = (b + BigInt(s)) % MD; }); const answer = Number(a), sm = P.length <= 40, r2 = sm ? Y.filter((v) => C.get(v) > 1).slice(0, 2) : [], ex = r2.length === 2 ? r2.map((v) => P.filter((p) => p[1] === v).sort((p, q) => p[0] - q[0])).map((l) => [l[0], l.at(-1)]) : null, nb = Math.max(...C.values());
    push(0, ["Đếm hình thang có hai đáy nằm ngang", "Count trapezoids with horizontal bases"], ["Bốn điểm: hai điểm trên một hàng ngang, hai điểm trên <b>một hàng khác</b>.", "Four points: two on one horizontal row and two on <b>another row</b>."], { ex });
    push(0, [`Có ${num(answer)} hình`, `There ${answer === 1 ? "is" : "are"} ${numE(answer)}`], [`Từ ${num(P.length)} điểm trên ${num(Y.length)} hàng.`, `From ${numE(P.length)} points on ${numE(Y.length)} row${es(Y.length)}.`], { ex });
    push(1, ["Thử mọi bộ bốn điểm?", "Try every four points?"], ["Số bộ bốn tăng theo <b>n⁴</b>. Với 100.000 điểm thì vô vọng.", "Quadruples grow as <b>n⁴</b>. Hopeless with 100,000 points."], {});
    push(1, ["Hoành độ có quan trọng không?", "Do the x values matter?"], ["Không. Hai điểm bất kỳ cùng hàng đều làm được một đáy.", "No. Any two points on the same row make a base."], { ex });
    push(2, ["Mỗi hàng cho bao nhiêu đáy?", "How many bases per row?"], [`Hàng có c điểm cho <b>c(c − 1) / 2</b> đoạn. Hàng đông nhất ở đây có ${num(nb)} điểm.`, `A row of c points gives <b>c(c − 1) / 2</b> segments. The fullest row here has ${numE(nb)} point${es(nb)}.`], { cn: true, lines: [0, 1] });
    T.slice(0, 10).forEach((t) => push(2, [`Hàng y = ${num(t.v)}: ${num(t.s)} đoạn`, `Row y = ${numE(t.v)}: ${numE(t.s)} segment${es(t.s)}`], t.s && t.bf ? [`Mỗi đoạn ghép với ${num(t.bf)} đoạn ở các hàng trước: thêm ${num(t.s)} · ${num(t.bf)} = <b>${num(t.ad)}</b>.`, `Each pairs with the ${numE(t.bf)} segment${es(t.bf)} on earlier rows: ${numE(t.s)} · ${numE(t.bf)} = <b>${numE(t.ad)}</b> more.`] : t.s ? ["Chưa có đoạn nào phía trước để ghép.", "No earlier segment to pair with yet."] : ["Chỉ một điểm, không làm được đáy.", "A single point makes no base."], { cn: true, i: t.i, a: num(t.a), bf: num(t.bf + t.s), lines: [2, 3, 4, 5] }));
    end([`Có <b>${num(answer)}</b> hình thang.`, `<b>${numE(answer)}</b> trapezoid${es(answer)}.`], ["Đếm một lượt, ghép một lượt: <b>O(n)</b>.", "One pass to count, one to pair: <b>O(n)</b>."], ["Hai lựa chọn độc lập? <b>Nhân</b> số cách, và giữ tổng của những gì đã qua.", "Independent choices? <b>Multiply</b>, keeping a running total of what came before."], { cn: true, i: Y.length, lines: [6] });
    return { answer, steps, P, Y, sm, cnt: Y.map((v) => C.get(v)) };
  },

  draw(st, g, { P, Y, sm, cnt, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều điểm để vẽ)", "(too many points to draw)"]);
    else { const xs = P.map((p) => p[0]), rk = (L) => { const u = [...new Set(L)].sort((a, b) => a - b), a = u[0], b = u.at(-1); return b - a <= 9 ? [b - a, (v) => v - a] : [u.length - 1, (v) => u.indexOf(v)]; }, [nx, fx] = rk(xs), [ny, fy] = rk(Y), rw = 96, lw = 40, w = W - rw - lw - 16, h = Math.min(190, Math.max(70, ny * 42)), y0 = y + 14, X = (v) => lw + 8 + (nx ? fx(v) / nx : .5) * w, Yy = (v) => y0 + h - (ny ? fy(v) / ny : .5) * h;
    Y.forEach((v, i) => { const on = st.i === i, dn = st.i != null && i < st.i, c = on ? "g1" : dn && cnt[i] > 1 ? "g2" : "line"; g.line("r" + i, lw, Yy(v), lw + w + 16, Yy(v), { c, w: on ? 4 : dn && cnt[i] > 1 ? 3 : 1.5 }); g.text("y" + i, lw / 2, Yy(v), `y = ${v}`.length > 7 ? v : `y=${v}`, { size: 12 }); if (st.cn) { const s = cnt[i] * (cnt[i] - 1) / 2; g.text("c" + i, W - rw / 2, Yy(v), [`${cnt[i]} điểm, ${s} đoạn`, `${cnt[i]} pt, ${s} seg`], { size: 12, bold: on || dn, c: on ? "g1" : dn && s ? "g2" : undefined }); } });
    if (st.ex) { const [[a, b], [c, d]] = st.ex; [[a, b], [b, d], [d, c], [c, a]].forEach(([p, q], i) => g.line("e" + i, X(p[0]), Yy(p[1]), X(q[0]), Yy(q[1]), { c: "g1", w: i % 2 ? 2 : 4 })); }
    P.forEach((p, j) => { const i = Y.indexOf(p[1]), ec = st.ex && st.ex.flat().some((q) => q[0] === p[0] && q[1] === p[1]); g.box("p" + j, X(p[0]), Yy(p[1]), 15, 15, { r: 7.5, layer: 2, ...look(ec || st.i === i ? "g1#" : st.i != null && i < st.i ? (cnt[i] > 1 ? "g2#" : "-") : "g0#") }); }); y = y0 + h + 18; }
    if (st.a && !st.done) chips("z", [[`đoạn đã qua: ${st.bf}`, `segments so far: ${st.bf}`], [`hình: ${st.a}`, `shapes: ${st.a}`]], (_, i) => (i ? "g4" : "g2"), { size: 14 }); if (st.done) ans([`${answer} hình thang`, `${answer} trapezoid${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
