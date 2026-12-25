const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1248, Count Number of Nice Subarrays. Only odd or even matters. Write the running count of odd numbers at every gap; a subarray has k odds exactly when the counts at its two ends differ by k. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 1, 4, 3, 5, 2], 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 1, 2, 1, 1], 3] },
    ex1: { name: ["Không đủ số lẻ", "Too few odd numbers"], input: [[2, 4, 6], 1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const a = arr(r(1, 9), () => r(1, 9)); return [a, r(1, Math.min(4, a.length))];
  },
  code: [
    ["đã gặp[0] = 1,     lẻ = 0,     kết quả = 0", "seen[0] = 1,     odd = 0,     answer = 0"],
    ["với từng số x:", "for each number x:"],
    ["    x lẻ thì lẻ tăng 1", "    if x is odd,     odd goes up by 1"],
    ["    kết quả cộng thêm đã gặp[lẻ − k]          (mỗi khe như vậy là một chỗ bắt đầu)", "    answer += seen[odd − k]          (each such gap is a place to start)"],
    ["    đã gặp[lẻ] tăng 1", "    seen[odd] goes up by 1"],
    ["trả về kết quả", "return the answer"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, P = [0], sn = { 0: 1 }, T = []; let o = 0, answer = 0; A.forEach((x, i) => { o += x & 1; const m = []; if (o >= k) { answer += sn[o - k] || 0; if (n <= 40) P.forEach((v, j) => { if (v === o - k) m.push(j); }); } P.push(o); sn[o] = (sn[o] || 0) + 1; if (i < 12) T.push({ i, x, o, m, a: answer }); }); const sm = n <= 11 && A.every((v) => v < 1000);
    push(0, [`Đếm đoạn có đúng ${num(k)} số lẻ`, `Count subarrays with exactly ${numE(k)} odd`], ["Đoạn là các số <b>liền nhau</b>. Giá trị không quan trọng, chỉ cần biết lẻ hay chẵn.", "A subarray is a run of <b>neighbours</b>. The values do not matter, only odd or even."], { i: -1 });
    push(0, [`Có ${num(answer)} đoạn`, `There ${answer === 1 ? "is" : "are"} ${numE(answer)}`], [`Cả mảng có ${num(o)} số lẻ.`, `The whole array has ${numE(o)} odd number${es(o)}.`], { i: -1 });
    push(1, ["Thử mọi đoạn?", "Try every subarray?"], [`Ở đây có ${num((n * (n + 1)) / 2)} đoạn. Với 50.000 số thì hơn <b>1 tỉ</b> đoạn.`, `Here there are ${numE((n * (n + 1)) / 2)}. With 50,000 numbers, more than <b>1 billion</b>.`], { i: -1 });
    push(2, ["Ở mỗi khe, ghi đã qua mấy số lẻ", "At each gap, note how many odds came before"], [`Số lẻ trong một đoạn = số ở <b>khe cuối</b> trừ số ở <b>khe đầu</b>. Cần hiệu đúng bằng ${num(k)}.`, `Odds in a subarray = count at its <b>end gap</b> minus count at its <b>start gap</b>. The difference must be ${numE(k)}.`], { i: -1, g0: 1, lines: [0] });
    if (sm) T.forEach((t) => push(2, t.x & 1 ? [`${t.x} lẻ: khe này ghi ${t.o}`, `${t.x} is odd: this gap says ${t.o}`] : [`${t.x} chẵn: khe này vẫn ghi ${t.o}`, `${t.x} is even: this gap still says ${t.o}`], t.o < k ? [`Chưa đủ ${k} số lẻ.`, `Not ${k} odd number${es(k)} yet.`] : [`Các khe trước ghi ${t.o} − ${k} = ${t.o - k}: có <b>${t.m.length}</b>. Kết quả ${t.a}.`, `Earlier gaps saying ${t.o} − ${k} = ${t.o - k}: <b>${t.m.length}</b>. Answer ${t.a}.`], { i: t.i, g0: 1, m: t.m, a: t.a, lines: [1, 2, 3, 4] })); else push(2, ["Một lượt từ trái sang", "One pass from the left"], ["Mỗi khe hỏi bảng đếm một lần.", "Each gap asks the table once."], { i: -1, g0: 1, lines: [1, 2, 3, 4] });
    end([`<b>${num(answer)}</b> đoạn.`, `<b>${numE(answer)}</b> subarray${es(answer)}.`], ["Một lượt, mỗi bước một lần tra bảng: <b>O(n)</b>.", "One pass, one lookup per step: <b>O(n)</b>."], ["\"Đoạn có tổng đúng k\": ghi tổng dồn ở mỗi khe, rồi hỏi <b>trước đó đã có mấy khe</b> ghi tổng trừ k.", "\"Subarray with total k\": write running totals at the gaps and ask <b>how many earlier gaps</b> said total minus k."], { i: n - 1, g0: 1 });
    return { answer, steps, A: sm ? A : [], P: sm ? P : [], k, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, P, k, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá dài để vẽ)", "(the array is too long to draw)"]); else { const n = A.length, u = Math.min(56, (W - 34) / n), x0 = W / 2 - (n * u) / 2, G = (j) => x0 + j * u, ms = st.m || [], y0 = y + (P.length ? 16 : 0), y1 = y0 + 52; A.forEach((v, i) => g.box("a" + i, G(i) + u / 2, y0, u - 14, 32, { t: String(v), size: 16, bold: !!(v & 1), r: 7, c: v & 1 ? "g1" : "line", fill: v & 1 ? "tint" : "pane", on: st.i === i && !st.done })); P.forEach((v, j) => { const sh = st.g0 && j <= st.i + 1, h = ms.includes(j), cur = j === st.i + 1 && st.i >= 0 && !st.done; if (sh) g.line("t" + j, G(j), y0 - 14, G(j), y1 - 15, { c: h ? "g2" : cur ? "g3" : "line", w: h || cur ? 2.6 : 1.4 }); g.box("p" + j, G(j), y1, 27, 27, { t: sh ? String(v) : "", size: 14.5, bold: true, r: 13.5, c: h ? "g2" : cur ? "g3" : sh ? "g0" : "line", fill: sh ? "tint" : "pane", on: h || cur, dash: !sh }); }); let k0 = 0; ms.forEach((j) => { const yy = y1 + 26 + k0 * 13; g.line("sp" + k0, G(j), yy, G(st.i + 1), yy, { c: "g2", w: 5 }); k0++; }); y = y1 + 26 + Math.max(...P.map((v) => P.filter((q) => q === v).length)) * 13 + 4; if (st.a != null) chips("an", [g.t(["đoạn đếm được ", "found so far "]) + st.a], () => "g2", { size: 14, h: 27 }); }
    if (st.done) ans([`${out} đoạn`, outE]);
    g.text("floor", 0, y, "");
  },
};
