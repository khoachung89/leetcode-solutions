const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2433, Find The Original Array of Prefix Xor. XOR undoes itself. Two neighbouring prefix values differ by exactly one element, so XOR-ing them cancels everything else and leaves that element. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays of prefix XORs.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[6, 3, 10, 9, 9, 4]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[5, 2, 0, 3, 1]] },
    ex1: { name: ["Chỉ có một số", "One number"], input: [[13]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 8), () => r(0, 15))];
  },
  code: [
    ["A[0] = P[0]", "A[0] = P[0]"],
    ["với i từ 1 tới n − 1:", "for i from 1 to n − 1:"],
    ["    A[i] = P[i − 1] XOR P[i]          (phần chung tự triệt tiêu)", "    A[i] = P[i − 1] XOR P[i]          (the shared part cancels out)"],
    ["trả về A", "return A"],
  ],

  record([P]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = P.length, answer = P.map((v, i) => (i ? v ^ P[i - 1] : v)), sm = n <= 9 && P.every((v) => v < 64);
    push(0, ["Khôi phục mảng từ các XOR dồn", "Rebuild an array from its prefix XORs"], ["P[i] là XOR của <b>mọi phần tử từ đầu tới vị trí i</b>. Mảng ban đầu là gì?", "P[i] is the XOR of <b>everything up to position i</b>. What was the array?"], { u: -1 });
    push(0, sm ? [`Mảng ban đầu: ${answer.join(", ")}`, `The array: ${answer.join(", ")}`] : ["Chỉ có đúng một mảng như vậy", "There is exactly one such array"], sm && n > 1 ? [`Kiểm tra: ${answer[0]} XOR ${answer[1]} = <b>${P[1]}</b>, đúng là P[1].`, `Check: ${answer[0]} XOR ${answer[1]} = <b>${P[1]}</b>, which is P[1].`] : ["Phần tử đầu tiên chính là P[0].", "The first element is P[0] itself."], { u: n - 1 });
    push(1, ["Dò từng giá trị rồi XOR lại từ đầu?", "Guess each value and re-XOR from the start?"], ["Mỗi lần XOR lại cả đoạn đầu thì tốn <b>O(n²)</b>, chưa kể việc dò.", "Re-XORing the whole beginning each time is <b>O(n²)</b>, guessing aside."], { u: -1 });
    push(2, ["XOR là phép ngược của chính nó", "XOR undoes itself"], ["x XOR x = 0. P[i − 1] và P[i] chỉ khác nhau <b>đúng một phần tử</b>, còn lại triệt tiêu hết.", "x XOR x = 0. P[i − 1] and P[i] differ by <b>one element</b>; all the rest cancels."], { u: -1 });
    if (sm) for (let i = 0; i < n; i++) push(2, i ? [`${P[i - 1]} XOR ${P[i]} = ${answer[i]}`, `${P[i - 1]} XOR ${P[i]} = ${answer[i]}`] : [`Số đầu tiên là ${P[0]}`, `The first number is ${P[0]}`], i ? ["Bit nào <b>khác nhau</b> thì kết quả là 1.", "Bits that <b>differ</b> give 1."] : ["Chưa có gì đứng trước nên A[0] = P[0].", "Nothing comes before it, so A[0] = P[0]."], { u: i, cur: i, lines: i ? [1, 2] : [0] }); else push(2, ["XOR từng cặp kề nhau", "XOR each neighbouring pair"], ["Một lượt là xong.", "One pass does it."], { lines: [0, 1, 2] });
    end(sm ? [`Mảng: <b>${answer.join(", ")}</b>.`, `The array: <b>${answer.join(", ")}</b>.`] : ["Đã khôi phục cả mảng.", "The whole array is rebuilt."], ["Một lượt: <b>O(n)</b>.", "One pass: <b>O(n)</b>."], ["Từ giá trị dồn về từng phần tử: <b>so hai giá trị kề nhau</b>.", "From running values back to elements: <b>compare neighbours</b>."], { u: n - 1, lines: [3] });
    return { answer, steps, P, A: answer, n, sm, B: sm ? Math.max(3, ...P.concat(answer).map((v) => v.toString(2).length)) : 0 };
  },

  draw(st, g, { P, A, n, sm, B }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng hay số quá lớn để vẽ)", "(array or numbers too large to draw)"]); else { const c = st.cur; note("pn", ["P: các XOR dồn", "P: the prefix XORs"], { size: 12.5 }); const C = cells("p", P, (_, i) => (c != null && (i === c || i === c - 1) ? "g0!" : "g0"), { max: 44, idx: false }); y += 26; const D = cells("a", A.map((v, i) => (i <= st.u ? String(v) : "")), (_, i) => (i > st.u ? "~" : i === c ? "g1!" : "g2"), { max: 44, idx: false }); for (let i = 0; i <= st.u; i++) { const on = i === c; if (i) g.line("d" + i, C.X(i - 1), C.y + C.h / 2 + 2, D.X(i) - 4, D.y - D.h / 2 - 2, { c: on ? "g1" : "soft", w: on ? 3 : 1.6 }); g.line("e" + i, C.X(i), C.y + C.h / 2 + 2, D.X(i) + (i ? 2 : 0), D.y - D.h / 2 - 2, { c: on ? "g1" : "soft", w: on ? 3 : 1.6 }); } note("an", ["A: mảng ban đầu", "A: the original array"], { size: 12.5 }); if (c) { const b = (v) => [...v.toString(2).padStart(B, "0")]; table("t", [b(P[c - 1]), b(P[c]), b(A[c])], (v, i) => (v === "1" ? (i === 2 ? "g1!" : "g0") : ""), { side: [String(P[c - 1]), String(P[c]), String(A[c])], sw: 26, max: 30, h: 24, size: 14 }); } }
    if (st.done) ans(sm ? A.join(", ") : ["xong", "done"]);
    g.text("floor", 0, y, "");
  },
};
