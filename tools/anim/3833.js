const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3833, Count Dominant Indices. Walking from the right with a running sum gives the sum to the right of every position, and multiplying by the count replaces the division. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 4 to 8 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[7, 4, 2, 9, 1, 4]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[5, 4, 3]] },
    ex1: { name: ["Không ô nào trội", "None is dominant"], input: [[1, 2, 3, 4]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 8), () => r(1, 12))];
  },
  code: [
    "suffix = count = 0",
    "for i in range(n - 1, -1, -1):",
    "    cnt = n - 1 - i",
    "    if cnt > 0 and nums[i] * cnt > suffix:",
    "        count += 1",
    "    suffix += nums[i]",
    "return count",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, dom = []; for (let i = 0; i < n - 1; i++) { let s = 0; for (let j = i + 1; j < n; j++) s += A[j]; if (A[i] > s / (n - 1 - i) + 1e-9) dom.push(i); }
    const right = dom.length, near = A.filter((v, i) => i < n - 1 && v > A[i + 1]).length, fool = A.findIndex((v, i) => i < n - 1 && v > A[i + 1] && !dom.includes(i)), f2 = (x) => String(Math.round(x * 100) / 100), avg = (i) => { let s = 0; for (let j = i + 1; j < n; j++) s += A[j]; return s / (n - 1 - i); }, adds = n * (n - 1) / 2;
    push(0, ["Số nào lớn hơn trung bình bên phải nó?", "Which numbers beat the average to their right?"], ["Vị trí như vậy gọi là <b>trội</b>. Phải lớn hơn hẳn, bằng thì không tính. Số cuối không có gì bên phải nên không bao giờ trội.", "Such a position is <b>dominant</b>. It must be strictly greater. The last number has nothing to its right, so it never is."], { i: -1, D: [] });
    push(0, [`Đáp án: ${right}`, `The answer: ${right}`], right ? [`Các số trội: <b>${dom.map((i) => A[i]).join(", ")}</b>.`, `The dominant number${es(right)}: <b>${dom.map((i) => A[i]).join(", ")}</b>.`] : ["Không có vị trí nào trội.", "No position is dominant."], { i: -1, D: dom, show: 1 });
    if (fool >= 0) push(1, ["Chỉ so với số ngay bên phải?", "Compare only with the next number?"], [`Sẽ đếm được ${near}, sai. Ví dụ <b>${A[fool]} > ${A[fool + 1]}</b>, nhưng trung bình bên phải nó là <b>${f2(avg(fool)).replace(".", ",")}</b>.`, `That counts ${near}, which is wrong. For example <b>${A[fool]} > ${A[fool + 1]}</b>, but the average to its right is <b>${f2(avg(fool))}</b>.`], { i: -1, D: [], bad: fool });
    else push(1, ["Với mỗi số, cộng lại phần bên phải?", "Add up the right side for each number?"], [`Cứ cộng lại từ đầu thì mất <b>${num(adds)}</b> lần đọc, tức <b>O(n²)</b>.`, `Starting over each time takes <b>${numE(adds)}</b> read${es(adds)}, that is <b>O(n²)</b>.`], { i: -1, D: [] });
    push(1, ["Đi từ phải sang trái", "Walk from right to left"], ["Tổng bên phải chỉ <b>thêm một số</b> mỗi bước. So <b>số × số ô</b> với <b>tổng</b> thì khỏi phải chia, không lo số lẻ.", "The sum on the right gains <b>one number</b> per step. Comparing <b>number × count</b> with the <b>sum</b> avoids division and fractions."], { i: -1, D: [] });
    let s = 0, answer = 0; const D = [], slow = n > 16;
    for (let i = n - 1; i >= 0; i--) { const c = n - 1 - i, v = A[i], ok = c > 0 && v * c > s; if (ok) { answer++; D.unshift(i); } if (!slow || i > n - 6) push(2, !c ? [`${v} đứng cuối: không xét`, `${v} is last: nothing to compare`] : ok ? [`${v} × ${c} = ${v * c} > ${s}: trội`, `${v} × ${c} = ${v * c} > ${s}: dominant`] : [`${v} × ${c} = ${v * c} ${v * c === s ? "=" : "<"} ${s}: không trội`, `${v} × ${c} = ${v * c} ${v * c === s ? "=" : "<"} ${s}: not dominant`], !c ? [`Chỉ cộng nó vào tổng: <b>${s + v}</b>.`, `Only add it to the sum: <b>${s + v}</b>.`] : [`${ok ? `Đếm được <b>${answer}</b>.` : v * c === s ? "Bằng đúng trung bình thì chưa đủ." : `Trung bình bên phải lớn hơn ${v}.`} Rồi cộng ${v} vào tổng: ${s + v}.`, `${ok ? `The count is <b>${answer}</b>.` : v * c === s ? "Equal to the average is not enough." : `The average to the right is above ${v}.`} Then add ${v} to the sum: ${s + v}.`], { i, D: [...D], s, c, m: 1, k: answer, no: c > 0 && !ok, lines: !c ? [0, 1, 2, 5] : ok ? [2, 3, 4, 5] : [2, 3, 5] }); s += v; }
    if (answer !== right) throw new Error("recorded run differs from averaging");
    end([`Có <b>${answer}</b> vị trí trội.`, `<b>${answer}</b> dominant position${es(answer)}.`], ["Một lượt từ phải sang trái: <b>O(n)</b> thời gian, <b>O(1)</b> bộ nhớ.", "One pass from right to left: <b>O(n)</b> time, <b>O(1)</b> memory."], ["Hỏi về <b>mọi thứ bên phải</b> thì đi từ phải sang và giữ tổng dồn. So trung bình thì <b>nhân chéo</b> thay vì chia.", "Questions about <b>everything to the right</b>: walk from the right with a running sum. For averages, <b>multiply across</b> instead of dividing."], { i: -1, D: [...D], show: 1, lines: [6] });
    return { answer, steps, A, n, f: A.map((v, i) => (i < n - 1 ? avg(i) : 0)) };
  },

  draw(st, g, { A, n, f, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const bars = (k, list, H, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, most = Math.max(1, o.top || 0, ...list), base = y + H + 2, size = sizeOf(list, c - 4, 16); list.forEach((v, i) => { const h = Math.max(3, v / most * H); g.box(k + i, X(i), base - h / 2, c - (c > 24 ? 8 : 3), h, { r: 3, ...look(f(v, i)) }); g.text(k + "v" + i, X(i), base + 13, v, { size, bold: true, c: "ink" }); if (o.idx) g.text(k + "i" + i, X(i), base + 30, i, { size: 12.5 }); }); y = base + (o.idx ? 42 : 26); return { X, c, base, Y: (v) => base - v / most * H }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 6;
    const R = bars("a", A, 120, (v, i) => (i === st.bad ? "red!" : i === st.i ? (st.D.includes(i) ? "g2!" : st.no ? "red!" : "g1!") : st.D.includes(i) ? "g2#" : st.m && i > st.i ? "g0" : st.show ? "soft" : st.m ? "line" : "g0"), { max: 54, idx: true }), q = st.bad >= 0 ? st.bad : st.m && st.c ? st.i : -1;
    if (q >= 0) g.line("av", R.X(q) - R.c / 2, R.Y(f[q]), R.X(n - 1) + R.c / 2, R.Y(f[q]), { c: "g3", w: 2.6, dash: true, layer: 2 });
    if (q >= 0) note("al", ["vạch tím: trung bình bên phải", "purple line: average to the right"], { size: 13.5, bold: true, c: "g3" }); else if (st.m) note("al", " ", { size: 13.5 });
    if (st.m) chips("m", [["tổng bên phải: " + st.s, "sum to the right: " + st.s], ["số ô: " + st.c, "cells: " + st.c], ["trội: " + st.k, "dominant: " + st.k]].map((v) => g.t(v)), (v, i) => ["g0", "g0", "g2"][i], { size: 14 });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
