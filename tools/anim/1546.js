const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1546, Maximum Number of Non-Overlapping Subarrays With Sum Equals Target. Going from the left, take the first stretch that ends with the right sum: it leaves the most room for the rest. Then forget everything before it and start fresh. Viewers play, pause, step or scrub, switch language, change speed and try random arrays and targets.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 4, -1, 3, 1, 5, 2], 6] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 1, 1, 1, 1], 2] },
    ex1: { name: ["Đích bằng 0", "A target of 0"], input: [[1, -1, 1, -1], 0] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 9), () => r(-3, 6)), r(0, 8)];
  },
  code: [
    ["đã gặp = {0},     dồn = 0,     đếm = 0", "seen = {0},     running = 0,     count = 0"],
    ["với mỗi số x:", "for each number x:"],
    ["    dồn + x", "    running + x"],
    ["    dồn − đích có trong đã gặp:", "    running − target is in seen:"],
    ["        đếm + 1,     đã gặp = {dồn}          (chốt đoạn, làm lại từ đầu)", "        count + 1,     seen = {running}          (close the stretch, start fresh)"],
    ["    ngược lại:     thêm dồn vào đã gặp", "    otherwise:     add running to seen"],
    ["trả về đếm", "return count"],
  ],

  record([A, tg]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, F = [0], T = [], C = [], S = (v) => String(v).replace("-", "−"); let run = 0, m = new Map([[0, 0]]), answer = 0, base = 0; A.forEach((x, i) => { run += x; F.push(run); const w = run - tg, j = m.has(w) ? m.get(w) : null; if (j !== null) { answer++; C.push([j, i]); m = new Map([[run, i + 1]]); base = i + 1; } else m.set(run, i + 1); if (n <= 9) T.push({ i, x, run, w, j, c: answer, base, C: C.length }); }); let all = 0; if (n <= 2000) { const q = new Map([[0, 1]]); let p = 0; A.forEach((x) => { p += x; all += q.get(p - tg) || 0; q.set(p, (q.get(p) || 0) + 1); }); } const sm = n <= 9 && F.every((v) => Math.abs(v) <= 99), sg = C.length <= 5 && n <= 9 ? C.map(([a, b]) => `[${A.slice(a, b + 1).map(S).join(", ")}]`).join(", ") : "";
    push(0, [`Nhiều đoạn rời nhau có tổng ${num(tg)}`, `Many separate stretches summing to ${numE(tg)}`], [`Chọn được <b>nhiều nhất bao nhiêu đoạn liền</b>, không đoạn nào chung phần tử, mỗi đoạn có tổng đúng <b>${num(tg)}</b>?`, `How many <b>consecutive stretches</b> can you pick, sharing no element, each summing to exactly <b>${numE(tg)}</b>?`], { k: 0, c: 0 });
    push(0, [`Nhiều nhất ${num(answer)} đoạn`, `At most ${numE(answer)}`], answer ? [sg ? `${sg}.` : "Chọn từ trái sang phải.", sg ? `${sg}.` : "Picked from left to right."] : [`Không đoạn nào có tổng ${num(tg)}.`, `No stretch sums to ${numE(tg)}.`], { k: 0, c: C.length });
    push(1, ["Đếm hết mọi đoạn đúng tổng?", "Count every stretch with that sum?"], all > answer && n <= 2000 ? [`Có ${num(all)} đoạn đúng tổng, nhưng chúng <b>chồng lên nhau</b>. Phải chọn sao cho rời nhau.`, `${numE(all)} stretches have the sum, but they <b>overlap</b>. They must be kept apart.`] : ["Các đoạn đúng tổng có thể <b>chồng lên nhau</b>, nên không đếm hết được.", "Stretches with the sum may <b>overlap</b>, so you cannot count them all."], { k: 0, c: 0 });
    push(2, ["Lấy đoạn kết thúc sớm nhất", "Take the one that ends first"], [`Đoạn kết thúc càng sớm thì phần sau <b>càng còn nhiều chỗ</b>. Dùng tổng cộng dồn: đoạn đúng tổng kết thúc ở đây khi <b>dồn − ${num(tg)}</b> đã gặp trước đó.`, `The earlier a stretch ends, the <b>more room is left</b>. With running sums, a good stretch ends here when <b>running − ${numE(tg)}</b> was seen before.`], { k: 1, c: 0, base: 0, lines: [0] });
    if (sm) T.forEach((t) => push(2, t.j !== null ? [`Dồn ${S(t.run)}: chốt đoạn thứ ${t.c}`, `Running ${S(t.run)}: close stretch ${t.c}`] : [`Dồn ${S(t.run)}, tìm ${S(t.w)}: chưa có`, `Running ${S(t.run)}, look for ${S(t.w)}: no`], t.j !== null ? [`Đã gặp ${S(t.w)} trước đó, nên ${A.slice(t.j, t.i + 1).map((v, q) => (q ? (v < 0 ? ` − ${-v}` : ` + ${v}`) : S(v))).join("")} = ${tg}. <b>Quên hết</b> các tổng cũ.`, `${S(t.w)} was seen, so ${A.slice(t.j, t.i + 1).map((v, q) => (q ? (v < 0 ? ` − ${-v}` : ` + ${v}`) : S(v))).join("")} = ${tg}. <b>Forget</b> the old sums.`] : ["Ghi tổng này lại rồi đi tiếp.", "Note this sum and go on."], { k: t.i + 2, c: t.C, i: t.i, j: t.j, base: t.j !== null ? t.j : t.base, old: t.base, lines: t.j !== null ? [1, 2, 3, 4] : [1, 2, 5] })); else push(2, ["Một lượt từ trái sang", "One pass from the left"], ["Mỗi số một lần tra tập hợp.", "One set lookup per number."], { k: 0, c: 0, lines: [1, 2, 3, 4, 5] });
    end([`Chọn được <b>${num(answer)}</b> đoạn.`, `<b>${numE(answer)}</b> stretch${answer === 1 ? "" : "es"}.`], ["Một lượt với tập hợp: <b>O(n)</b>.", "One pass with a set: <b>O(n)</b>."], ["Chọn nhiều khoảng rời nhau nhất? Luôn lấy khoảng <b>kết thúc sớm nhất</b>.", "Picking the most separate intervals? Always take the one that <b>ends first</b>."], { k: 0, c: C.length, lines: [6] });
    return { answer, steps, A: sm ? A : [], F: sm ? F : [], C: sm ? C : [], n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, F, C, n, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá lớn để vẽ)", "(array too large to draw)"]); else { const S = (v) => String(v).replace("-", "−"), CL = ["g2", "g3", "g0", "g4"], u = Math.min(46, (W - 40) / n), x0 = W / 2 - (n * u) / 2, X = (i) => x0 + (i + 0.5) * u, P = (j) => x0 + j * u, y0 = y + 26, y1 = y0 + 54, seg = (i) => C.slice(0, st.c).findIndex(([a, b]) => a <= i && i <= b); C.slice(0, st.c).forEach(([a, b], q) => g.box("g" + q, (X(a) + X(b)) / 2, y0, (b - a + 1) * u - 1, 48, { t: "", r: 9, c: CL[q % 4], fill: "none", layer: 0 })); A.forEach((v, i) => { const q = seg(i); g.box("a" + i, X(i), y0, u - 7, 38, { t: S(v), size: 17, bold: true, r: 6, c: q >= 0 ? CL[q % 4] : st.i === i ? "g1" : "line", fill: q >= 0 || st.i === i ? "tint" : "pane", on: st.i === i }); }); if (st.k) { for (let j = 0; j <= n; j++) { const sh = j < st.k, old = j < st.base, a = st.i != null && j === st.i + 1, b = st.j != null && j === st.j; g.box("f" + j, P(j), y1, Math.min(34, u - 4), 28, { t: sh ? S(F[j]) : "", size: 14.5, bold: true, r: 8, c: a ? "g1" : b ? "g2" : sh ? "soft" : "line", fill: sh ? "tint" : "pane", dash: !sh, dim: sh && old && !a && !b, on: a || b }); } y = y1 + 20; note("lg", ["tổng cộng dồn, mờ: đã quên", "running sums, faded: forgotten"], { size: 14 }); } else y = y0 + 28; }
    if (st.done) ans([`${out} đoạn`, outE]);
    g.text("floor", 0, y, "");
  },
};
