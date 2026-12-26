const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3875, Construct Uniform Parity Array I. Subtracting an odd number flips the parity, so one odd number turns every even number odd, and an all-even array is already done. The answer is always true. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of distinct numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 7, 10, 2, 9]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 3]] },
    ex1: { name: ["Toàn số chẵn", "All even"], input: [[4, 6, 8]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(3, 6), S = new Set(); while (S.size < n) S.add(r(1, 30)); return [[...S]];
  },
  code: [
    "# all even: keep every value",
    "# otherwise pick any odd value o:",
    "#   odd x stays x",
    "#   even x becomes x - o, which is odd",
    "return True",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, o = A.findIndex((v) => v % 2), odd = o >= 0, O = A[o], mixed = A.some((v) => v % 2) && A.some((v) => v % 2 === 0), sg = (v) => String(v).replace("-", "−");
    let right = false; for (const p of [0, 1]) if (A.every((v, i) => v % 2 === p || A.some((w, j) => j !== i && Math.abs(v - w) % 2 === p))) right = true;
    const B = A.map((v) => (odd && v % 2 === 0 ? v - O : v)), op = A.map((v) => (odd && v % 2 === 0 ? `${v} − ${O}` : "giữ")), blank = { B: A.map(() => "?"), k: 0 };
    push(0, ["Làm cho cả mảng cùng chẵn hoặc cùng lẻ", "Make the whole array even, or all odd"], ["Mỗi số được <b>giữ nguyên</b>, hoặc <b>trừ đi một số ở vị trí khác</b>. Hỏi có làm được không.", "Each number may <b>stay</b>, or have <b>a number at another position subtracted</b>. Can it be done?"], blank);
    push(0, ["Đáp án: true", "The answer: true"], odd ? ["Có cách làm cho mọi số đều <b>lẻ</b>.", "There is a way to make every number <b>odd</b>."] : ["Mọi số vốn đã <b>chẵn</b>, không cần đổi gì.", "Every number is <b>even</b> already, nothing to change."], { B: B.map(sg), k: n });
    push(1, ["Thử mọi cách chọn?", "Try every choice?"], [`Mỗi vị trí có ${n} lựa chọn: giữ, hoặc trừ một trong ${n - 1} số còn lại. ${n} vị trí là ${n} mũ ${n}${n < 9 ? ` = <b>${num(n ** n)}</b>` : ""} cách.`, `Each position has ${n} choice${es(n)}: keep it, or subtract one of the other ${n - 1}. Over ${n} position${es(n)} that is ${n} to the power ${n}${n < 9 ? ` = <b>${numE(n ** n)}</b>` : ""}.`], blank);
    push(1, ["Chỉ chẵn lẻ là đáng kể", "Only the parity matters"], ["Trừ số chẵn thì tính chẵn lẻ <b>giữ nguyên</b>. Trừ số lẻ thì tính chẵn lẻ <b>đảo lại</b>: chẵn − lẻ = lẻ.", "Subtracting an even number <b>keeps</b> the parity. Subtracting an odd one <b>flips</b> it: even − odd = odd."], { ...blank, par: 1 });
    push(2, odd ? [`Chọn một số lẻ: ${O}`, `Pick one odd number: ${O}`] : ["Không có số lẻ nào", "There is no odd number"], odd ? [mixed ? `Nó sẽ đổi mọi số chẵn thành lẻ. Đích là <b>cả mảng đều lẻ</b>.` : "Ở đây số nào cũng lẻ sẵn, nên chưa cần dùng tới nó.", mixed ? `It will turn every even number odd. The goal is <b>an all-odd array</b>.` : "Here every number is odd already, so it is not even needed."] : ["Vậy cả mảng đã cùng chẵn: <b>giữ nguyên hết</b>.", "So the whole array is even already: <b>keep everything</b>."], { ...blank, o: odd ? o : -1, par: 1, lines: odd ? [1] : [0] });
    for (let i = 0; i < n && i < 40; i++) { const e = A[i] % 2 === 0; push(2, e && odd ? [`${A[i]} chẵn: ${A[i]} − ${O} = ${sg(B[i])}`, `${A[i]} is even: ${A[i]} − ${O} = ${sg(B[i])}`] : [`${A[i]} ${e ? "chẵn" : "lẻ"}: giữ nguyên`, `${A[i]} is ${e ? "even" : "odd"}: keep it`], e && odd ? [B[i] < 0 ? `Kết quả là số <b>lẻ</b>. Số âm cũng không sao.` : "Kết quả là số <b>lẻ</b>.", B[i] < 0 ? `The result is <b>odd</b>. A negative number is fine.` : "The result is <b>odd</b>."] : [e ? "Nó đã đúng loại cần có." : "Nó đã lẻ sẵn.", e ? "It is already the kind we want." : "It is odd already."], { B: B.map((v, j) => (j <= i ? sg(v) : "?")), k: i + 1, i, o: odd ? o : -1, par: 1, lines: !odd ? [0] : e ? [3] : [2] }); }
    const answer = true; if (answer !== right || B.some((v) => Math.abs(v % 2) !== Math.abs(B[0] % 2))) throw new Error("parity check failed");
    push(2, odd ? ["Cả mảng đều lẻ", "The whole array is odd"] : ["Cả mảng đều chẵn", "The whole array is even"], ["Mảng nào cũng rơi vào một trong hai trường hợp này, nên <b>luôn làm được</b>.", "Every array falls into one of these two cases, so it <b>always works</b>."], { B: B.map(sg), k: n, o: odd ? o : -1, par: 1, lines: [4] });
    end(["Luôn luôn là <b>true</b>, với mọi mảng.", "Always <b>true</b>, for every array."], ["Không cần nhìn vào mảng: <b>O(1)</b>.", "No need to look at the array: <b>O(1)</b>."], ["Trước khi viết vòng lặp, hãy hỏi <b>đáp án có thể là gì</b>. Bài về chẵn lẻ thường chỉ cần chia vài trường hợp.", "Before writing a loop, ask <b>what the answer can be</b>. Parity problems often come down to a few cases."], { B: B.map(sg), k: n, par: 1 });
    return { answer, steps, A, n, op };
  },

  draw(st, g, { A, n, op }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const col = (v) => (v % 2 ? "g3" : "g0");
    note("h1", ["mảng đã cho", "the given array"], { size: 13.5 });
    const R = cells("a", A, (v, i) => (st.par ? col(v) : "g0") + (i === st.o ? "#" : i === st.i ? "!" : ""), { max: 64, idx: false });
    if (st.par) A.forEach((v, i) => g.text("p" + i, R.X(i), y + 5, v % 2 ? ["lẻ", "odd"] : ["chẵn", "even"], { size: 12.5, bold: true, c: col(v) }));
    y += 24;
    A.forEach((v, i) => { const on = i < st.k; if (on) g.text("o" + i, R.X(i), y + 8, op[i] === "giữ" ? ["giữ", "keep"] : op[i], { size: Math.min(13.5, R.c / 4), bold: i === st.i, c: i === st.i ? "g1" : "ink" }); });
    y += 22;
    cells("b", st.B, (v, i) => (i < st.k ? "g2" + (i === st.i ? "!" : "") : "soft~"), { max: 64, idx: false });
    note("h2", ["mảng kết quả", "the resulting array"], { size: 13.5 });
    if (st.done) ans("true");
    g.text("floor", 0, y, "");
  },
};
