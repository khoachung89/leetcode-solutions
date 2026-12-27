const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1925, Count Square Sum Triples. Once a and b are chosen, c is forced to be the square root of a² + b², so only pairs are tried: check that the root is whole and not above n. Viewers play, pause, step or scrub, switch language, change speed and try random limits from 5 to 12.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [8] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [10] },
    ex1: { name: ["Chưa có bộ nào", "No triple yet"], input: [4] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(5, 12)];
  },
  code: [
    "count = 0",
    "for a in range(1, n + 1):",
    "    for b in range(1, n + 1):",
    "        s = a * a + b * b",
    "        c = isqrt(s)",
    "        if c <= n and c * c == s:",
    "            count += 1",
    "return count",
  ],

  record([n]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    let c = 0; const S = [], M = []; for (let a = 1; a <= n; a++) { const ok = [], big = [], row = []; for (let b = 1; b <= n; b++) { const t = a * a + b * b, q = Math.round(Math.sqrt(t)), whole = q * q === t; row.push(whole ? q : 0); if (whole) (q <= n ? ok : big).push([b, q]); } c += ok.length; M.push(row); S.push({ a, ok, big, c }); }
    const answer = c; let plain = 0; const sq = new Set(Array.from({ length: n }, (_, i) => (i + 1) ** 2)); for (let z = 1; z <= n; z++) for (let a = 1; a < z; a++) if (sq.has(z * z - a * a)) plain++; if (plain !== answer) throw new Error("recorded run differs from fixing c first");
    const T = S.flatMap((q) => q.ok.map(([b, z]) => [q.a, b, z])), t0 = T[0], big = S.flatMap((q) => q.big.map(([b, z]) => [q.a, b, z]))[0], z = { k: 0, a: 0 }, all = { k: n, a: 0 };
    push(0, [`Đếm bộ (a, b, c) với a² + b² = c²`, `Count triples with a² + b² = c²`], [`Mỗi số từ 1 tới <b>${num(n)}</b>. Đổi chỗ a và b thì tính là <b>bộ khác</b>.`, `Each number runs from 1 to <b>${numE(n)}</b>. Swapping a and b gives a <b>different</b> triple.`], z);
    push(0, [`Đáp án: ${num(answer)}`, `The answer: ${numE(answer)}`], t0 ? [`Ví dụ (${t0.join(", ")}) và (${[t0[1], t0[0], t0[2]].join(", ")}): ${t0[0] ** 2} + ${t0[1] ** 2} = <b>${t0[2] ** 2}</b>. Hai bộ được đếm riêng.`, `For example (${t0.join(", ")}) and (${[t0[1], t0[0], t0[2]].join(", ")}): ${t0[0] ** 2} + ${t0[1] ** 2} = <b>${t0[2] ** 2}</b>. They count as two.`] : ["Bộ nhỏ nhất là (3, 4, 5), cần tới số 5.", "The smallest triple is (3, 4, 5), which needs the number 5."], { ...z, show: 1 });
    push(1, ["Thử cả ba số?", "Try all three numbers?"], [`${n} × ${n} × ${n} = <b>${num(n ** 3)}</b> bộ phải thử. Với n = 250 là hơn 15 triệu.`, `${n} × ${n} × ${n} = <b>${numE(n ** 3)}</b> triples to try. For n = 250 that is over 15 million.`], z);
    push(1, ["Chọn a, b xong thì c hết đường chọn", "Once a and b are set, c has no choice"], [`c phải là <b>căn của a² + b²</b>. Chỉ còn ${n} × ${n} = <b>${num(n * n)}</b> cặp. Nhớ xem thêm căn có <b>vượt ${num(n)}</b> không` + (big ? `: ${big[0]}² + ${big[1]}² = ${big[2]}², nhưng ${big[2]} > ${n}.` : "."), `c must be the <b>root of a² + b²</b>. That leaves ${n} × ${n} = <b>${numE(n * n)}</b> pairs. Also check that the root is <b>not above ${numE(n)}</b>` + (big ? `: ${big[0]}² + ${big[1]}² = ${big[2]}², but ${big[2]} > ${n}.` : ".")], { ...z, big: 1 });
    S.forEach((q) => { const f = (l) => l.map(([b, x]) => `${q.a}² + ${b}² = ${x}²`).join(", "); push(2, q.ok.length ? [`a = ${q.a}: thêm ${num(q.ok.length)} bộ`, `a = ${q.a}: ${numE(q.ok.length)} more triple${es(q.ok.length)}`] : q.big.length ? [`a = ${q.a}: căn tròn nhưng quá lớn`, `a = ${q.a}: a whole root, but too big`] : [`a = ${q.a}: không có`, `a = ${q.a}: none`], [(q.ok.length ? `${f(q.ok)}. ` : "") + (q.big.length ? `${f(q.big)}, nhưng vượt ${n} nên <b>loại</b>. ` : "") + (q.ok.length + q.big.length ? "" : `Thử b từ 1 tới ${n}, không căn nào tròn. `) + `Đếm được <b>${num(q.c)}</b>.`, (q.ok.length ? `${f(q.ok)}. ` : "") + (q.big.length ? `${f(q.big)}, but above ${n}, so <b>rejected</b>. ` : "") + (q.ok.length + q.big.length ? "" : `For b from 1 to ${n}, no root is whole. `) + `The count is <b>${numE(q.c)}</b>.`], { k: q.a, a: q.a, lines: q.ok.length ? [1, 2, 3, 4, 5, 6] : q.a === 1 ? [0, 1, 2, 3, 4, 5] : [1, 2, 3, 4, 5] }); });
    end([`Có <b>${num(answer)}</b> bộ.`, answer === 1 ? "There is <b>1</b> triple." : `There are <b>${numE(answer)}</b> triples.`], [`Thử mọi cặp: <b>O(n²)</b>, ở đây ${num(n * n)} cặp thay vì ${num(n ** 3)} bộ.`, `Every pair is tried: <b>O(n²)</b>, here ${numE(n * n)} pairs instead of ${numE(n ** 3)} triples.`], ["Biết hai số mà suy ra được số thứ ba thì <b>bỏ được một vòng lặp</b>. Kiểm tra căn bằng số nguyên: c × c phải đúng bằng tổng.", "If two values force the third, <b>one loop can go</b>. Check the root with integers: c × c must equal the sum exactly."], { ...all, lines: [7] });
    return { answer, steps, n, M, T, as: num(answer) };
  },

  draw(st, g, { n, M, T, as }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    note("lg", ["hàng: a, cột: b, trong ô: c", "row: a, column: b, in the box: c"], { size: 13.5 }); const q = table("m", M.map((o, i) => o.map((v) => ((i < st.k || (st.show && v && v <= n) || (st.big && v > n)) && v ? String(v) : ""))), (v, i, j) => { const x = M[i][j], on = i < st.k || (st.show && x && x <= n) || (st.big && x > n); return on && x ? (x <= n ? "g2#" : "red") : i + 1 === st.a ? "g1" : i < st.k ? "g0-" : "line"; }, { top: M.map((_, j) => j + 1), side: M.map((_, i) => i + 1), sw: 24, max: 34, h: Math.min(30, (W - 32) / n) });
    const L = T.filter((t) => t[0] <= st.k); y += 2; note("l", st.k ? [`đếm được ${L.length}`, `count: ${L.length}`] : [" ", " "], { size: 15, bold: true, c: "g2" });
    note("rd", M.slice(0, st.big ? n : st.k).some((o) => o.some((v) => v > n)) ? [`đỏ: căn tròn nhưng lớn hơn ${n}`, `red: whole root, but above ${n}`] : [" ", " "], { size: 13.5, c: "red" });
    if (st.done) ans(as);
    g.text("floor", 0, y, "");
  },
};
