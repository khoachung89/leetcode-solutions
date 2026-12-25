const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2191, Sort the Jumbled Numbers. Work out the translated value of every number once, then sort the original numbers by it with a stable sort. Leading zeros vanish, which is where equal keys come from. Viewers play, pause, step or scrub, switch language, change speed and try random a random digit table and numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 7, 0, 5, 1, 9, 2, 8, 4, 6], [52, 27, 11, 7, 20]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[8, 9, 4, 0, 2, 1, 3, 5, 7, 6], [991, 338, 38]] },
    ex1: { name: ["Số 0 cũng được đổi", "Zero is translated too"], input: [[9, 8, 7, 6, 5, 4, 3, 2, 1, 0], [0, 9, 10, 99]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const p = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]; for (let i = 9; i > 0; i--) { const j = r(0, i); [p[i], p[j]] = [p[j], p[i]]; } return [p, arr(r(1, 7), () => (r(0, 3) ? r(0, 99) : r(0, 999)))];
  },
  code: [
    ["khoá(x) = thay từng chữ số của x qua bảng          (số 0 ở đầu tự biến mất)", "key(x) = replace every digit of x using the table          (leading zeros vanish)"],
    ["tính khoá một lần cho mỗi số", "compute the key of each number once"],
    ["sắp xếp các số theo khoá,     bằng nhau thì giữ thứ tự cũ", "sort the numbers by key,     keep the old order on ties"],
    ["trả về các số gốc", "return the original numbers"],
  ],

  record([M, A]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const tr = (x) => [...String(x)].map((d) => M[+d]).join(""), n = A.length, Kt = A.map(tr), Ky = Kt.map(Number), od = A.map((_, i) => i).sort((a, b) => Ky[a] - Ky[b] || a - b), answer = od.map((i) => A[i]), sm = n <= 7 && Math.max(...A) < 10000, pl = [...A].sort((a, b) => a - b), id = A.map((_, i) => i), df = pl.some((v, i) => v !== answer[i]); let tie = null; for (let z = 1; z < n && !tie; z++) if (Ky[od[z]] === Ky[od[z - 1]] && A[od[z]] !== A[od[z - 1]]) tie = [od[z - 1], od[z]]; const po = A.map((_, i) => i).sort((a, b) => A[a] - A[b] || a - b);
    push(0, ["Sắp xếp theo giá trị sau khi đổi", "Sort by the translated value"], ["Bảng đổi mỗi chữ số thành chữ số khác. So các số theo <b>giá trị sau khi đổi</b>, nhưng trả về <b>số gốc</b>.", "The table turns each digit into another. Compare by the <b>translated value</b>, but return the <b>original numbers</b>."], { o: id, k: 0 });
    push(0, ["Kết quả", "The result"], ["Dòng dưới là giá trị sau khi đổi.", "The lower row is the translated value."], { o: od, k: n });
    push(1, ["Sắp theo chính các số?", "Sort by the numbers themselves?"], df ? ["Sai: phải nhìn <b>giá trị sau khi đổi</b>, ở đây chúng không tăng dần.", "Wrong: the <b>translated values</b> matter, and here they are not ascending."] : ["Lần này trùng, nhưng thứ tự do <b>giá trị sau khi đổi</b> quyết định.", "It agrees here, but the <b>translated values</b> decide."], { o: po, k: n, bad: df });
    push(2, ["Tính khoá một lần cho mỗi số", "One key per number"], ["Tính sẵn rồi mới sắp xếp, để không phải đổi lại trong <b>mỗi lần so sánh</b>.", "Compute first, sort later, so nothing is translated again in <b>every comparison</b>."], { o: id, k: 0, lines: [0] });
    if (sm) A.forEach((v, i) => push(2, [`${v} đổi thành ${Ky[i]}`, `${v} becomes ${Ky[i]}`], [`${[...String(v)].map((d) => `${d} → ${M[+d]}`).join(", ")}.${Kt[i].length > String(Ky[i]).length ? ` “${Kt[i]}” bỏ số 0 ở đầu còn <b>${Ky[i]}</b>.` : ""}`, `${[...String(v)].map((d) => `${d} → ${M[+d]}`).join(", ")}.${Kt[i].length > String(Ky[i]).length ? ` “${Kt[i]}” without leading zeros is <b>${Ky[i]}</b>.` : ""}`], { o: id, k: i + 1, i, ds: [...String(v)].map(Number), lines: [0, 1] })); else push(2, ["Đổi từng số", "Translate every number"], ["Mỗi số tối đa 9 chữ số.", "At most 9 digits each."], { lines: [0, 1] });
    push(2, ["Sắp xếp theo khoá", "Sort by key"], tie && sm ? [`${A[tie[0]]} và ${A[tie[1]]} cùng khoá ${Ky[tie[0]]}: <b>giữ thứ tự cũ</b>. Sắp xếp ổn định lo việc đó.`, `${A[tie[0]]} and ${A[tie[1]]} share the key ${Ky[tie[0]]}: <b>keep the old order</b>. A stable sort does that.`] : ["Khoá bằng nhau thì <b>giữ thứ tự cũ</b>: dùng sắp xếp ổn định.", "Equal keys <b>keep their old order</b>: use a stable sort."], { o: od, k: n, tie, lines: [2] });
    end(sm ? [`[${answer.join(", ")}].`, `[${answer.join(", ")}].`] : ["Đã sắp xếp xong.", "Sorted."], ["Tính khoá rồi sắp xếp: <b>O(n log n)</b>.", "Keys, then sorting: <b>O(n log n)</b>."], ["Thứ tự do một hàm quyết định? <b>Tính khoá trước</b>, sắp theo khoá.", "Order given by a function? <b>Compute keys first</b>, sort by them."], { o: od, k: n, lines: [3] });
    return { answer, steps, M, A: sm ? A : [], Ky: sm ? Ky : [], sm, answer };
  },

  draw(st, g, { M, A, Ky, sm, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    { const sw = 40, cw = Math.min(30, (W - sw - 6) / 10), x0 = W / 2 - (sw + cw * 10) / 2 + sw, a = y + 16, b = a + 34; g.text("l0", x0 - sw / 2, a, ["số", "digit"], { size: 12.5, c: "soft" }); g.text("l1", x0 - sw / 2, b, ["đổi", "to"], { size: 12.5, c: "soft" }); M.forEach((v, d) => { const on = st.ds && st.ds.includes(d), X = x0 + (d + 0.5) * cw; g.box("d" + d, X, a, cw - 3, 27, { t: String(d), size: 14, bold: true, r: 5, c: on ? "g1" : "line", fill: on ? "tint" : "pane", on }); g.box("m" + d, X, b, cw - 3, 27, { t: String(v), size: 14, bold: true, r: 5, c: on ? "g3" : "line", fill: on ? "tint" : "pane", on }); }); y = b + 32; }
    if (!sm) note("b", ["(quá nhiều số để vẽ)", "(too many numbers to draw)"]); else { const n = A.length, sw = 44, cw = Math.min(56, (W - sw - 6) / n), x0 = W / 2 - (sw + cw * n) / 2 + sw, a = y + 18, b = a + 40; g.text("n0", x0 - sw / 2, a, ["số", "num"], { size: 12.5, c: "soft" }); g.text("n1", x0 - sw / 2, b, ["khoá", "key"], { size: 12.5, c: "soft" }); st.o.forEach((i, z) => { const X = x0 + (z + 0.5) * cw, cur = st.i === i, tw = st.tie && st.tie.includes(i), on = i < st.k; g.box("a" + i, X, a, cw - 5, 34, { t: String(A[i]), size: A[i] > 999 ? 12 : 16, bold: true, r: 6, c: cur ? "g1" : "g0", fill: "tint", on: cur || tw }); g.box("k" + i, X, b, cw - 5, 30, { t: on ? String(Ky[i]) : "", size: Ky[i] > 999 ? 12 : 15, bold: true, r: 6, c: on ? (st.bad ? "red" : tw ? "g1" : "g3") : "line", fill: on ? "tint" : "none", dash: !on, on: cur || tw }); }); y = b + 26; }
    if (st.done) ans(sm ? `[${answer.join(", ")}]` : ["xong", "done"]);
    g.text("floor", 0, y, "");
  },
};
