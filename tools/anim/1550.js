const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1550, Three Consecutive Odds. Keep the length of the odd run that ends here. An even number resets it to 0, and reaching 3 answers yes. Viewers play, pause, step or scrub, switch language, change speed and try random 4 to 9 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 3, 2, 5, 7, 4]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 34, 3, 4, 5, 7, 23, 12]] },
    ex1: { name: ["Mảng quá ngắn", "Too short"], input: [[1, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 9), () => (r(0, 2) ? 2 * r(0, 9) + 1 : 2 * r(1, 9)))];
  },
  code: [
    "run = 0",
    "for x in arr:",
    "    run = run + 1 if x % 2 else 0",
    "    if run == 3: return True",
    "return False",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, toy = n <= 10, S = []; let run = 0, hit = -1; for (let i = 0; i < n && hit < 0; i++) { const o = run; run = A[i] % 2 ? run + 1 : 0; S.push({ i, run, o }); if (run === 3) hit = i; }
    const answer = hit >= 0, odd = A.filter((x) => x % 2).length, bad = odd >= 3 && !answer; if (A.some((x, i) => i + 2 < n && x % 2 && A[i + 1] % 2 && A[i + 2] % 2) !== answer) throw new Error("differs from testing each window of 3");
    push(0, ["Có ba số lẻ đứng liền nhau không?", "Are there three odd numbers in a row?"], ["Ba số lẻ phải <b>kề nhau</b>, không có số chẵn chen vào.", "The three must be <b>neighbours</b>, with no even number in between."]);
    push(0, answer ? ["Có", "Yes"] : ["Không", "No"], answer ? [`Đó là ${num(A[hit - 2])}, ${num(A[hit - 1])}, ${num(A[hit])}.`, `They are ${numE(A[hit - 2])}, ${numE(A[hit - 1])}, ${numE(A[hit])}.`] : ["Không chỗ nào có đủ ba số lẻ liền nhau.", "Nowhere do three odd numbers stand together."], { hit });
    push(1, ["Đếm xem có từ ba số lẻ không?", "Just count three odd numbers?"], bad ? [`Có tới <b>${num(odd)}</b> số lẻ, tưởng là được. Nhưng số chẵn <b>chen vào giữa</b>, nên trả lời “có” là sai.`, `There are <b>${numE(odd)}</b> odd numbers, which looks enough. But an even one <b>breaks them up</b>, so “yes” is wrong.`] : ["Ở đây không sao, nhưng 1, 3, 2, 5 có ba số lẻ mà <b>không liền nhau</b>.", "It does no harm here, but 1, 3, 2, 5 has three odd numbers that are <b>not together</b>."], bad ? { all: true } : {});
    push(1, ["Đếm chuỗi số lẻ đang nối dài", "Count the odd run as it grows"], ["Gặp số lẻ thì <b>cộng 1</b>. Gặp số chẵn thì <b>về 0</b>. Chạm 3 là xong.", "An odd number <b>adds 1</b>. An even number <b>resets to 0</b>. Reaching 3 ends it."], { run: 0 });
    if (toy) { S.forEach((e) => push(2, A[e.i] % 2 ? [`${num(A[e.i])} lẻ: chuỗi dài ${num(e.run)}`, `${numE(A[e.i])} is odd: the run is ${numE(e.run)}`] : [`${num(A[e.i])} chẵn: về 0`, `${numE(A[e.i])} is even: back to 0`], e.run === 3 ? ["Đủ ba, <b>dừng ngay</b>.", "That makes three, <b>stop here</b>."] : A[e.i] % 2 ? [`Cần thêm ${num(3 - e.run)} số lẻ liền sau.`, `${numE(3 - e.run)} more must follow at once.`] : [e.o ? `Chuỗi ${num(e.o)} số lẻ trước đó bị đứt.` : "Chưa có chuỗi nào để đứt.", e.o ? `The run of ${numE(e.o)} is broken.` : "There was no run to break."], { i: e.i, run: e.run, lines: e.run === 3 ? [1, 2, 3] : [1, 2] }));
      if (!answer) push(2, ["Hết mảng mà chưa chạm 3", "The array ends before 3"], ["Trả về sai.", "Return false."], { run, lines: [4] }); }
    else push(2, ["Đi qua từng số", "Go through the numbers"], [`${num(n)} số.`, `${numE(n)} numbers.`], { lines: [1, 2, 3] });
    end(answer ? ["<b>Đúng</b>.", "<b>True</b>."] : ["<b>Sai</b>.", "<b>False</b>."], ["Một lượt, nhớ một số: <b>O(n)</b> thời gian, <b>O(1)</b> bộ nhớ.", "One pass, one number: <b>O(n)</b> time, <b>O(1)</b> memory."], ["“k phần tử <b>liền nhau</b> thỏa điều kiện”? Dùng bộ đếm <b>về 0 khi hỏng</b>. Bài 485 cũng vậy.", "“k <b>neighbours</b> that satisfy something”? Use a counter that <b>resets on failure</b>. Problem 485 is the same."], { hit });
    return { answer, steps, A, n, toy };
  },

  draw(st, g, { A, n, toy, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!toy) note("b", ["(mảng dài, không vẽ)", "(array too long to draw)"]); else {
      y += 4; const h = st.hit >= 0 ? st.hit : -9, R = cells("a", A, (v, i) => (i <= h && i > h - 3 ? "g2#" : st.all && v % 2 ? "red#" : i === st.i ? (v % 2 ? "g1#" : "red") : st.i !== undefined && i < st.i && i > st.i - st.run ? "g1" : st.i !== undefined && i > st.i ? "line" : v % 2 ? "g0" : "line"), { h: 38, max: 50 });
      y += 12;
      if (st.run !== undefined) { note("h", ["chuỗi số lẻ đang có", "current odd run"], { size: 13.5 }); for (let k = 0; k < 3; k++) g.box("d" + k, W / 2 + (k - 1) * 46, y + 20, 38, 34, { t: k < st.run ? k + 1 : "", size: 16, bold: true, r: 17, ...look(k < st.run ? (st.run === 3 ? "g2#" : "g1#") : "line~") }); y += 46; } else y += 24;
    }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
