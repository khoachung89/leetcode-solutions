const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 985, Sum of Even Numbers After Queries. A question changes one number, so only that number's share of the sum changes. Take its old value out if it was even, put the new one in if it is even. Viewers play, pause, step or scrub, switch language, change speed and try random short rows and a few changes.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 4, 1, 6, 2], [[1, 0], [3, 1], [-2, 3], [2, 2]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3, 4], [[1, 0], [-3, 1], [-4, 0], [2, 3]]] },
    ex1: { name: ["Một ô đổi mãi", "One box, again and again"], input: [[0, 5], [[3, 0], [1, 0], [-2, 0]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 7); return [arr(n, () => r(-9, 9)), arr(r(1, 5), () => [r(-6, 6), r(0, n - 1)])];
  },
  code: [
    ["tổng = tổng các số chẵn lúc đầu", "sum = sum of the even numbers at the start"],
    ["với mỗi truy vấn (cộng thêm v, vị trí i):", "for each query (add v, position i):"],
    ["    a[i] đang chẵn:     tổng − a[i]", "    a[i] is even:     sum − a[i]"],
    ["    a[i] = a[i] + v", "    a[i] = a[i] + v"],
    ["    a[i] giờ chẵn:     tổng + a[i]", "    a[i] is now even:     sum + a[i]"],
    ["    ghi tổng vào kết quả", "    write the sum into the result"],
  ],

  record([A0, Q]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A0.length, m = Q.length, A = [...A0], ev = (x) => x % 2 === 0, e0 = A.reduce((s, x) => s + (ev(x) ? x : 0), 0), S = [], answer = []; let s = e0; Q.forEach(([v, i], q) => { const o = A[i], p = s; if (ev(o)) s -= o; A[i] = o + v; if (ev(A[i])) s += A[i]; s += 0; answer.push(s); if (n <= 9 && m <= 8) S.push({ q, i, v, o, w: A[i], p, s, a: [...A], r: [...answer] }); }); const sm = n <= 9 && m <= 8 && [...A0, ...A].every((x) => Math.abs(x) < 1000), sg = (v) => (v < 0 ? `− ${num(-v)}` : `+ ${num(v)}`), se = (v) => (v < 0 ? `− ${numE(-v)}` : `+ ${numE(v)}`);
    push(0, ["Tổng các số chẵn sau mỗi lần sửa", "The sum of even numbers after each change"], [`Mỗi truy vấn cộng một số vào <b>một ô</b>. Sau mỗi lần, ghi lại tổng các số chẵn. Có ${num(m)} truy vấn.`, `Each query adds a number to <b>one box</b>. After each, write down the sum of the even numbers. There ${m === 1 ? "is 1 query" : `are ${numE(m)} queries`}.`], { a: A0, u: -1 });
    push(0, sm ? [`Kết quả: ${answer.map(num).join(", ")}`, `Result: ${answer.map(numE).join(", ")}`] : ["Một tổng cho mỗi truy vấn", "One sum per query"], ["Theo thứ tự các truy vấn.", "In the order of the queries."], { a: A0, u: -1, r: answer });
    push(1, ["Mỗi lần lại cộng từ đầu?", "Add everything up again each time?"], [`${num(n)} ô × ${num(m)} truy vấn = ${num(n * m)} lần đọc. Với 10.000 mỗi thứ thì tới <b>100 triệu</b>.`, `${numE(n)} box${n === 1 ? "" : "es"} × ${numE(m)} quer${m === 1 ? "y" : "ies"} = ${numE(n * m)} read${es(n * m)}. With 10,000 of each that is <b>100 million</b>.`], { a: A0, u: -1 });
    push(2, [`Tính tổng một lần: ${num(e0)}`, `Add up once: ${numE(e0)}`], ["Mỗi truy vấn chỉ đổi một ô, nên chỉ <b>phần đóng góp của ô đó</b> thay đổi: rút giá trị cũ ra, thêm giá trị mới vào.", "A query changes one box, so only <b>that box's share</b> changes: take the old value out, put the new one in."], { a: A0, u: -1, s: e0, r: [], lines: [0] });
    if (sm) S.forEach((t) => push(2, [`Ô ${t.i}: ${num(t.o)} ${sg(t.v)} = ${num(t.w)}, tổng ${num(t.s)}`, `Box ${t.i}: ${numE(t.o)} ${se(t.v)} = ${numE(t.w)}, sum ${numE(t.s)}`], [`${ev(t.o) ? `${num(t.o)} chẵn: rút ra. ` : `${num(t.o)} lẻ: không có trong tổng. `}${ev(t.w) ? `${num(t.w)} chẵn: thêm vào.` : `${num(t.w)} lẻ: không thêm.`}`, `${ev(t.o) ? `${numE(t.o)} is even: take it out. ` : `${numE(t.o)} is odd: it was not in the sum. `}${ev(t.w) ? `${numE(t.w)} is even: put it in.` : `${numE(t.w)} is odd: leave it out.`}`], { a: t.a, u: t.q, i: t.i, s: t.s, r: t.r, lines: [1, ...(ev(t.o) ? [2] : []), 3, ...(ev(t.w) ? [4] : []), 5] })); else push(2, ["Làm lần lượt từng truy vấn", "One query after the other"], [`${num(m)} truy vấn.`, `${numE(m)} queries.`], { a: A0, u: -1, lines: [1, 2, 3, 4, 5] });
    end([sm ? `<b>[${answer.map(num).join(", ")}]</b>` : `Đã có ${num(m)} tổng.`, sm ? `<b>[${answer.map(numE).join(", ")}]</b>` : `All ${numE(m)} sums are written.`], ["Tính tổng một lần, rồi O(1) mỗi truy vấn: <b>O(n + q)</b>.", "One sum at the start, then O(1) per query: <b>O(n + q)</b>."], ["Chỉ một thứ đổi thì đừng tính lại tất cả: <b>rút cái cũ, thêm cái mới</b>.", "When one thing changes, do not redo it all: <b>old out, new in</b>."], { a: sm ? A : A0, u: m, r: answer });
    return { answer, steps, A0, Q: sm ? Q : [], sm, tx: sm ? answer.map(num).join("; ") : "✓", txE: sm ? answer.map(numE).join(", ") : "✓", answer };
  },

  draw(st, g, { A0, Q, sm, tx, txE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(dãy quá dài để vẽ)", "(row too long to draw)"]); else { const mn = (v) => String(v).replace("-", "−"); cells("a", st.a.map(mn), (v, i) => (st.a[i] % 2 === 0 ? "g2" : "") + (st.i === i ? (st.a[i] % 2 === 0 ? "!" : "g1!") : ""), { max: 52, h: 38 }); note("lg", st.s != null ? [`tổng các số chẵn: ${mn(st.s)}`, `sum of even numbers: ${mn(st.s)}`] : ["xanh: số chẵn", "green: even numbers"], { size: st.s != null ? 15 : 12.5, bold: st.s != null, c: st.s != null ? "g2" : "soft" }); y += 2; table("q", [Q.map(([v]) => (v < 0 ? "−" + -v : "+" + v)), Q.map(([, i]) => String(i)), Q.map((_, k) => (st.r && k < st.r.length ? mn(st.r[k]) : ""))], (v, r, k) => (r === 2 ? (v === "" ? "line" : "g2" + (st.u === k ? "!" : "")) : st.u === k ? "g1!" : k < st.u ? "soft" : ""), { side: [["cộng", "add"], ["vào ô", "to box"], ["tổng", "sum"]], sw: 56, max: 52, h: 29, size: 15 }); }
    if (st.done) ans([tx, txE]);
    g.text("floor", 0, y, "");
  },
};
