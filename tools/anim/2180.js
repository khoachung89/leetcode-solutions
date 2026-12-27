const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2180, Count Integers With Even Digit Sum. The limit is only 1000, so try every number, add up its digits and count the even sums. Viewers play, pause, step or scrub, switch language, change speed and try random limits from 5 to 50.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [30] },
    ex1: { name: ["Tổng chữ số của giới hạn chẵn", "The limit has an even digit sum"], input: [48] },
    ex2: { name: ["Chỉ có số 1", "Only the number 1"], input: [1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(5, 50)];
  },
  code: [
    "count = 0",
    "for x in range(1, num + 1):",
    "    s = 0",
    "    while x:",
    "        s += x % 10      # last digit",
    "        x //= 10         # drop it",
    "    if s % 2 == 0:",
    "        count += 1",
  ],

  record([N]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const ds = (x) => { let s = 0; while (x) { s += x % 10; x = Math.floor(x / 10); } return s; }, ev = (x) => ds(x) % 2 === 0, sum = (x) => String(x).split("").join(" + "), half = Math.floor(N / 2);
    let answer = 0; for (let x = 1; x <= N; x++) if (ev(x)) answer++;
    if (answer !== (ds(N) % 2 ? Math.floor((N - 1) / 2) : half)) throw new Error("recorded run differs from the formula");
    const upTo = (m) => { let c = 0; for (let x = 1; x <= m; x++) if (ev(x)) c++; return c; };
    push(0, [`Từ 1 tới ${num(N)}, bao nhiêu số có tổng chữ số chẵn?`, `From 1 to ${numE(N)}, how many digit sums are even?`], ["Cộng các chữ số của từng số lại. Chỉ đếm số có <b>tổng là số chẵn</b>.", "Add up the digits of each number. Count it only when <b>the sum is even</b>."], { m: 0 });
    push(0, [`Đáp án: ${num(answer)}`, `The answer: ${numE(answer)}`], answer ? ["Các ô màu xanh ngọc là những số được đếm.", "The teal cells are the numbers that count."] : ["Số 1 có tổng chữ số là 1, một số lẻ.", "The number 1 has digit sum 1, which is odd."], { m: N });
    push(1, ["Đếm các số chẵn là xong?", "Just count the even numbers?"], half !== answer ? [`Có ${num(half)} số chẵn, nhưng đáp án là ${num(answer)}. <b>Sai</b>: ${N >= 10 ? "10 là số chẵn mà 1 + 0 = 1 là <b>lẻ</b>" : "hai chuyện này khác nhau"}.`, `There are ${numE(half)} even numbers, but the answer is ${numE(answer)}. <b>Wrong</b>: ${N >= 10 ? "10 is even, yet 1 + 0 = 1 is <b>odd</b>" : "these are different things"}.`] : N >= 10 ? [`Cũng ra ${num(half)}, nhưng chỉ là tình cờ: 10 là số chẵn mà 1 + 0 = 1 là <b>lẻ</b>, còn 11 thì ngược lại.`, `It also gives ${numE(half)}, but only by luck: 10 is even, yet 1 + 0 = 1 is <b>odd</b>, and 11 is the other way round.`] : ["Với số có một chữ số thì đúng, vì tổng chữ số là chính nó. Từ 10 trở đi là <b>sai</b>: 1 + 0 = 1 là lẻ.", "It works for one-digit numbers, whose digit sum is the number itself. From 10 on it is <b>wrong</b>: 1 + 0 = 1 is odd."], { m: 0, par: true });
    push(1, ["Giới hạn chỉ tới 1.000: cứ thử hết", "The limit is only 1,000: try them all"], ["Mỗi số có nhiều nhất <b>4 chữ số</b>, nên cả thảy chỉ vài nghìn phép tính. Không cần mẹo gì.", "Each number has at most <b>4 digits</b>, so it is a few thousand operations in all. No trick is needed."], { m: 0 });
    push(2, ["Bộ đếm bằng 0", "The count starts at 0"], ["Lấy chữ số cuối bằng <b>x % 10</b>, bỏ nó đi bằng <b>x // 10</b>, cho tới khi hết.", "Take the last digit with <b>x % 10</b>, drop it with <b>x // 10</b>, until nothing is left."], { m: 0, cnt: 0, lines: [0] });
    const one = (x) => push(2, [`${num(x)}: ${x < 10 ? "tổng" : sum(x) + " ="} ${ds(x)}, ${ev(x) ? "chẵn" : "lẻ"}`, `${numE(x)}: ${x < 10 ? "sum" : sum(x) + " ="} ${ds(x)}, ${ev(x) ? "even" : "odd"}`], ev(x) ? [`Đếm nó, bộ đếm lên <b>${num(upTo(x))}</b>.`, `Count it: the count is now <b>${numE(upTo(x))}</b>.`] : ["Không đếm.", "Do not count it."], { m: x, now: [x, x], cnt: upTo(x), lines: ev(x) ? [1, 2, 3, 4, 5, 6, 7] : [1, 2, 3, 4, 5, 6] });
    for (let t = 0; t <= N; t += 10) {
      const a = Math.max(1, t), b = Math.min(N, t + 9), solo = t < 20 ? 2 : 1;
      if (t > 400) break;
      for (let x = a; x < a + solo && x <= b; x++) one(x);
      const f = a + solo; if (f > b) continue;
      if (f === b) { one(b); continue; }
      const got = upTo(b) - upTo(f - 1);
      push(2, [`Từ ${f} tới ${b}: chẵn lẻ xen kẽ`, `From ${f} to ${b}: they alternate`], [`Chữ số cuối tăng 1 thì tổng cũng tăng 1. Đoạn này đếm thêm ${got}, thành <b>${upTo(b)}</b>.`, `When the last digit goes up by 1, so does the sum. This part adds ${got}, making <b>${upTo(b)}</b>.`], { m: b, now: [f, b], cnt: upTo(b), lines: [1, 2, 3, 4, 5, 6, 7] });
    }
    end([`Có <b>${num(answer)}</b> số.`, `<b>${numE(answer)}</b> number${es(answer)}.`], ["Mỗi số tách từng chữ số: <b>O(n log n)</b>. Với n = 1.000 là không đáng kể.", "Split each number into digits: <b>O(n log n)</b>. For n = 1,000 that is nothing."], ["<b>Đọc giới hạn trước</b>: nhỏ thì cứ làm thẳng. Vì chẵn lẻ xen kẽ trong mỗi chục nên còn có công thức <b>O(1)</b>.", "<b>Read the limits first</b>: small ones allow the direct way. Since parity alternates within each ten, there is even an <b>O(1)</b> formula."], { m: N });
    return { answer, steps, N, E: Array.from({ length: Math.min(N, 200) + 1 }, (_, x) => ev(x)), as: [num(answer), numE(answer)] };
  },

  draw(st, g, { N, E, as }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const M = Math.min(N, 99), rows = []; for (let t = 0; t <= M; t += 10) rows.push(Array.from({ length: 10 }, (_, j) => (t + j >= 1 && t + j <= M ? t + j : null)));
    y += 6; table("t", rows, (v) => { const on = st.now && v >= st.now[0] && v <= st.now[1] ? "!" : ""; if (st.par) return v % 2 ? "line" : E[v] ? "g3" : "red#"; if (v > st.m) return "line"; return E[v] ? "g2#" + on : (on ? "g1" : "soft") + on; }, { max: 44, h: 34, size: 16 });
    y += 2;
    if (st.par) note("p", N >= 10 ? ["đỏ: số chẵn nhưng tổng chữ số lẻ", "red: even number, odd digit sum"] : ["tím: các số chẵn", "purple: the even numbers"], { bold: true, c: N >= 10 ? "red" : "g3" });
    if (st.cnt !== undefined) note("c", [`đếm được: ${st.cnt}`, `count: ${st.cnt}`], { size: 15, bold: true, c: "g2" });
    if (st.done) ans(as);
    g.text("floor", 0, y, "");
  },
};
