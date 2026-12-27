const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2760, Longest Even Odd Subarray With Threshold. One pass keeps the length of the valid run that ends at the current number; only an even number may open a new run. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 4 to 9 numbers with a random limit.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 2, 5, 4, 9, 6, 7], 8] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 2, 5, 4], 5] },
    ex1: { name: ["Toàn số lẻ", "Only odd numbers"], input: [[1, 3, 5], 10] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    let v = r(1, 9); return [arr(r(4, 9), () => { const k = v; v = r(0, 3) ? Math.max(1, Math.min(12, v + [1, -1, 3, -3][r(0, 3)])) : r(1, 12); return k; }), r(6, 11)];
  },
  code: [
    "best = cur = 0",
    "for i, x in enumerate(nums):",
    "    if x > threshold: cur = 0",
    "    elif cur > 0 and x % 2 != nums[i - 1] % 2:",
    "        cur += 1",
    "    elif x % 2 == 0: cur = 1",
    "    else: cur = 0",
    "    best = max(best, cur)",
    "return best",
  ],

  record([A, T]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, longest = (evenFirst) => { let b = 0, w = null; for (let a = 0; a < n; a++) { if (evenFirst && A[a] % 2) continue; for (let e = a; e < n && A[e] <= T && (e === a || A[e] % 2 !== A[e - 1] % 2); e++) if (e - a + 1 > b) { b = e - a + 1; w = [a, e]; } } return [b, w]; };
    const [answer, bw] = longest(true), [loose, lw] = longest(false), list = (w) => A.slice(w[0], w[1] + 1).slice(0, 9).join(", ") + (w[1] - w[0] > 8 ? ", …" : "");
    push(0, ["Đoạn chẵn, lẻ xen kẽ dài nhất", "The longest even, odd, even, … run"], [`Các số liền nhau, <b>bắt đầu bằng số chẵn</b>, chẵn lẻ xen kẽ, và không số nào vượt quá <b>${T}</b>.`, `Neighbouring numbers that <b>start with an even one</b>, alternate even and odd, and never exceed <b>${T}</b>.`]);
    push(0, answer ? [`Dài nhất: ${answer} số`, `The longest has ${answer} number${es(answer)}`] : ["Không có đoạn nào: 0", "No run at all: 0"], answer ? [`Đó là ${list(bw)}.`, `It is ${list(bw)}.`] : ["Không số nào mở đầu được một đoạn.", "No number can open a run."], { bw, pl: 1 });
    push(1, ["Chỉ cần xen kẽ là được?", "Is alternating enough?"], loose !== answer ? [`Quên điều kiện đầu chẵn thì ${list(lw)} dài <b>${loose}</b>. <b>Sai</b>: đoạn này mở đầu bằng số lẻ ${A[lw[0]]}.`, `Forget the even start and ${list(lw)} counts as <b>${loose}</b>. <b>Wrong</b>: it opens with ${A[lw[0]]}, an odd number.`] : ["Lần này không lộ lỗi, nhưng với 3, 2, 5, 4 thì sai: cả bốn số xen kẽ mà lại mở đầu bằng <b>số lẻ</b>.", "It does no harm here, but 3, 2, 5, 4 breaks it: all four alternate, yet the run opens with an <b>odd number</b>."], { lw: loose !== answer ? lw : null });
    push(1, ["Nhớ độ dài đoạn kết thúc ở đây", "Remember the run that ends here"], ["Số mới chỉ có ba khả năng: <b>nối dài</b> đoạn cũ, <b>mở đoạn mới</b> nếu nó chẵn, hoặc <b>về 0</b>. Khỏi thử từng chỗ bắt đầu.", "A new number can only <b>extend</b> the run, <b>open a new one</b> if it is even, or <b>reset to 0</b>. No need to try every start."], {});
    let cur = 0, best = 0;
    push(2, ["Bắt đầu: cur = 0, best = 0", "Start: cur = 0, best = 0"], ["cur là độ dài đoạn đang chạy, best là kỷ lục.", "cur is the length of the current run, best is the record."], { i: -1, cur, best, lines: [0] });
    A.forEach((x, i) => { let t, w, l; const p = cur; if (x > T) { cur = 0; l = 2; t = [`${x} > ${T}: về 0`, `${x} > ${T}: back to 0`]; w = [`Không đoạn nào được chứa ${x}.`, `No run may contain ${x}.`]; }
      else if (cur > 0 && x % 2 !== A[i - 1] % 2) { cur++; l = 4; t = [`${x} khác chẵn lẻ với ${A[i - 1]}: nối dài`, `${x} differs in parity from ${A[i - 1]}: extend`]; w = [`Đoạn dài <b>${cur}</b>.`, `The run is <b>${cur}</b> long.`]; }
      else if (x % 2 === 0) { cur = 1; l = 5; t = p ? [`${x} cũng chẵn: mở đoạn mới`, `${x} is even too: open a new run`] : [`${x} chẵn: mở đoạn mới`, `${x} is even: open a run`]; w = p ? [`Không nối được sau ${A[i - 1]}, nhưng tự mở đầu được. cur = <b>1</b>.`, `It cannot follow ${A[i - 1]}, but it can open a run itself. cur = <b>1</b>.`] : ["Số chẵn được phép đứng đầu. cur = <b>1</b>.", "An even number may come first. cur = <b>1</b>."]; }
      else { cur = 0; l = 6; t = p ? [`${x} cũng lẻ: đứt`, `${x} is odd too: it breaks`] : [`${x} lẻ: không mở đầu được`, `${x} is odd: it cannot open a run`]; w = ["Số lẻ không được đứng đầu. cur = 0.", "An odd number may not come first. cur = 0."]; }
      if (cur > best) { best = cur; w = [w[0] + ` Kỷ lục mới.`, w[1] + ` A new record.`]; }
      push(2, t, w, { i, cur, best, lines: l === 4 ? [1, 3, 4, 7] : [1, l, 7] }); });
    if (best !== answer) throw new Error("one pass differs from trying every start");
    end([answer ? `Đoạn dài nhất có <b>${answer}</b> số.` : "Không có đoạn nào: <b>0</b>.", answer ? `The longest run has <b>${answer}</b> number${es(answer)}.` : "There is no such run: <b>0</b>."], ["Một lượt: <b>O(n)</b> thời gian, O(1) bộ nhớ.", "One pass: <b>O(n)</b> time, O(1) memory."], ["Điều kiện chỉ ràng buộc <b>hai số cạnh nhau</b> thì hãy nhớ đoạn tốt nhất <b>kết thúc tại đây</b>.", "If the rule only ties <b>neighbours</b> together, remember the best run <b>ending here</b>."], { bw, pl: 1, lines: [8] });
    return { answer, steps, A, T };
  },

  draw(st, g, { A, T, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    note("h", [`giới hạn ${T}`, `limit ${T}`], { bold: true, c: "g1", size: 15 });
    const R = cells("a", A, (x, i) => { if (st.lw) return i >= st.lw[0] && i <= st.lw[1] ? (i === st.lw[0] ? "red#" : "red") : "soft-"; if (st.pl) return st.bw && i >= st.bw[0] && i <= st.bw[1] ? "g2#" : "soft-"; if (st.i === undefined) return "g0"; if (i > st.i) return "line"; if (st.cur && i > st.i - st.cur) return i === st.i ? "g0#!" : "g0#"; return i === st.i ? "red!" : "soft-"; }, { idx: false, h: 42 });
    A.forEach((x, i) => g.text("p" + i, R.X(i), y + 5, x > T ? g.t(["quá", "over"]) : x % 2 ? g.t(["lẻ", "odd"]) : g.t(["chẵn", "even"]), { size: Math.min(13.5, R.c * .36), bold: true, c: x > T ? "red" : x % 2 ? "g3" : "g4" }));
    y += 20;
    if (st.cur !== undefined) table("v", [["cur", "best"], [st.cur, st.best]], (v, i, j) => (i === 0 ? "line" : j ? "g2" : st.cur ? "g0" : "line"), { max: 72, h: 32 });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
