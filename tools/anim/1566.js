const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1566, Detect Pattern of Length M Repeated K or More Times. A block of length m repeated k times means every element equals the one m places later, m × (k − 1) times in a row. Viewers play, pause, step or scrub, switch language, change speed and try random 5 to 9 numbers, m from 1 to 2, k from 2 to 3.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 3, 1, 2, 1], 2, 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 1, 2, 1, 1, 1, 3], 2, 2] },
    ex1: { name: ["Khối dài một số", "Blocks of one"], input: [[1, 2, 4, 4, 4, 4], 1, 3] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(5, 9), () => r(1, 2)), r(1, 2), r(2, 3)];
  },
  code: [
    "need, run = m * (k - 1), 0",
    "for i in range(len(arr) - m):",
    "    if arr[i] == arr[i + m]:",
    "        run += 1",
    "        if run >= need: return True",
    "    else:",
    "        run = 0",
    "return False",
  ],

  record([A, m, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, need = m * (k - 1), S = [], toy = n <= 10; let run = 0, hit = -1; for (let i = 0; i + m < n && hit < 0; i++) { const o = run, eq = A[i] === A[i + m]; run = eq ? run + 1 : 0; S.push({ i, eq, run, o }); if (run >= need) hit = i; }
    const answer = hit >= 0; { let v = false; for (let i = 0; i + m * k <= n; i++) { let ok = true; for (let j = 0; j < m * k; j++) if (A[i + j] !== A[i + (j % m)]) ok = false; v = v || ok; } if (v !== answer) throw new Error("differs from comparing whole blocks"); }
    const st0 = hit - need + 1, blk = (i) => A.slice(i, i + m).join(" "), occ = {}; for (let i = 0; i + m <= n; i++) { const b = blk(i), L = (occ[b] = occ[b] || []); if (!L.length || L[L.length - 1] + m <= i) L.push(i); } const t = Object.values(occ).find((L) => L.length >= k), bad = !answer && t;
    push(0, [`Có khối ${num(m)} số nào lặp liền ${num(k)} lần?`, `Does a block of ${numE(m)} repeat ${numE(k)} times in a row?`], ["Các lần lặp phải <b>nối sát nhau</b>, không chồng lên nhau, không hở.", "The copies must be <b>side by side</b>, with no overlap and no gap."]);
    push(0, answer ? ["Có", "Yes"] : ["Không", "No"], answer ? [`Khối “${blk(st0)}” lặp ${num(k)} lần, bắt đầu ở vị trí ${num(st0)}.`, `The block “${blk(st0)}” repeats ${numE(k)} times from place ${numE(st0)}.`] : ["Không khối nào lặp đủ số lần liền nhau.", "No block repeats often enough in a row."], answer ? { from: st0 } : {});
    push(1, ["Đếm khối xuất hiện mấy lần?", "Count how often a block appears?"], bad ? [`“${blk(t[0])}” xuất hiện ${num(t.length)} lần, nhưng <b>không nối sát nhau</b>. Trả lời “có” là sai.`, `“${blk(t[0])}” appears ${numE(t.length)} times, but <b>not side by side</b>. Answering “yes” is wrong.`] : ["Ở đây không sao, nhưng các lần xuất hiện phải <b>nối sát nhau</b> mới tính. So từng khối thì phí: O(n · m · k).", "It does no harm here, but the copies must be <b>side by side</b> to count. Comparing whole blocks is wasteful: O(n · m · k)."], bad ? { occ: t.slice(0, k) } : {});
    push(1, [`Lặp nghĩa là bằng số cách nó ${num(m)} ô`, `Repeating means matching the number ${numE(m)} later`], [`Cần <b>${num(m)} × (${num(k)} − 1) = ${num(need)}</b> lần khớp <b>liên tiếp</b> giữa arr[i] và arr[i + ${num(m)}].`, `We need <b>${numE(m)} × (${numE(k)} − 1) = ${numE(need)}</b> match${need === 1 ? "" : "es"} <b>in a row</b> between arr[i] and arr[i + ${numE(m)}].`]);
    if (toy) { S.forEach((e) => push(2, [`${num(A[e.i])} và ${num(A[e.i + m])}: ${e.eq ? "khớp" : "khác nhau"}`, `${numE(A[e.i])} and ${numE(A[e.i + m])}: ${e.eq ? "a match" : "different"}`], e.eq ? [e.run >= need ? `Chuỗi khớp dài ${num(e.run)}: <b>đủ rồi</b>.` : `Chuỗi khớp dài <b>${num(e.run)}</b>, cần ${num(need)}.`, e.run >= need ? `The run is ${numE(e.run)}: <b>enough</b>.` : `The run is <b>${numE(e.run)}</b>, and ${numE(need)} ${need === 1 ? "is" : "are"} needed.`] : [e.o ? "Chuỗi bị đứt, đếm lại từ 0." : "Chuỗi vẫn là 0.", e.o ? "The run breaks. Back to 0." : "The run stays 0."], { i: e.i, eq: e.eq, run: e.run, lines: e.eq ? (e.run >= need ? [1, 2, 3, 4] : [1, 2, 3]) : [1, 2, 5, 6] }));
      if (!answer) push(2, ["Hết chỗ để so", "Nothing left to compare"], [`Chưa lần nào đủ ${num(need)}. Trả về sai.`, `The run never reached ${numE(need)}. Return false.`], { run, lines: [7] }); }
    else push(2, ["So từng cặp cách nhau m ô", "Compare pairs m apart"], [`${num(Math.max(0, n - m))} cặp.`, `${numE(Math.max(0, n - m))} pairs.`], { lines: [1, 2, 3, 4, 5, 6] });
    end(answer ? ["<b>Đúng</b>.", "<b>True</b>."] : ["<b>Sai</b>.", "<b>False</b>."], ["Mỗi cặp so một lần: <b>O(n)</b> thời gian, <b>O(1)</b> bộ nhớ.", "Each pair is compared once: <b>O(n)</b> time, <b>O(1)</b> memory."], ["Lặp lại liền nhau = <b>có chu kỳ</b>: mỗi phần tử bằng phần tử cách nó một chu kỳ. Bài 459 cũng dùng ý này.", "Repeating side by side = <b>having a period</b>: each element equals the one a period later. Problem 459 uses this too."], answer ? { from: st0 } : {});
    return { answer, steps, A, m, k, n, need, toy };
  },

  draw(st, g, { A, m, k, n, need, toy, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!toy) note("b", ["(mảng dài, không vẽ)", "(array too long to draw)"]); else {
      y += 28; const col = (i) => { if (st.from !== undefined && i >= st.from && i < st.from + m * k) return Math.floor((i - st.from) / m) % 2 ? "g3#" : "g2#"; if (st.occ && st.occ.some((o) => i >= o && i < o + m)) return "red#"; if (st.i === undefined) return "g0"; return i === st.i || i === st.i + m ? (st.eq ? "g1#" : "red") : st.eq && i > st.i - st.run && i < st.i ? "g1" : "g0"; };
      const R = cells("a", A, (v, i) => col(i), { h: 38, max: 50 });
      if (st.i !== undefined) g.line("p", R.X(st.i) + 2, R.y - 24, R.X(st.i + m) - 2, R.y - 24, { c: st.eq ? "g1" : "red", w: 2.4, bend: 14 });
      y += 10;
      if (st.run !== undefined) { note("h", ["số lần khớp liên tiếp", "matches in a row"], { size: 13.5 }); const c = Math.min(46, (W - 10) / need); for (let q = 0; q < need; q++) g.box("d" + q, W / 2 + (q - (need - 1) / 2) * c, y + 19, c - 8, 32, { t: q < st.run ? q + 1 : "", size: 15, bold: true, r: 8, ...look(q < st.run ? (st.run >= need ? "g2#" : "g1#") : "line~") }); y += 44; } else y += 24;
    }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
