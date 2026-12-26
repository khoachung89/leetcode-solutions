const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 172, Factorial Trailing Zeroes. Every trailing zero needs a 2 and a 5, and fives are the scarce ones. Count the multiples of 5, then of 25, then of 125. Viewers play, pause, step or scrub, switch language, change speed and try random values of n up to 60.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [30] },
    ex1: { name: ["Hai số góp hai lần", "Two numbers count twice"], input: [55] },
    ex2: { name: ["Chưa có số 0 nào", "No zero yet"], input: [4] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(0, 60)];
  },
  code: [
    "count = 0",
    "while n > 0:",
    "    n //= 5",
    "    count += n",
    "return count",
  ],

  record([N]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const lv = []; for (let x = Math.floor(N / 5); x > 0; x = Math.floor(x / 5)) lv.push(x);
    const answer = lv.reduce((a, b) => a + b, 0), toy = N <= 60, M = toy ? Array.from({ length: Math.floor(N / 5) }, (_, i) => (i + 1) * 5) : [], fives = (x) => { let k = 0; while (x % 5 === 0) { x /= 5; k++; } return k; };
    // Independent check: the real factorial when it is small, else the fives of every number.
    let tail = ""; if (N <= 200) { let f = 1n; for (let i = 2n; i <= BigInt(N); i++) f *= i; const s = String(f), z = s.length - s.replace(/0+$/, "").length; if (z !== answer) throw new Error("differs from the factorial"); tail = s.length > 16 ? "…" + s.slice(-Math.min(s.length, answer + 5)) : s; }
    else { let k = 0; for (let i = 5; i <= N; i += 5) k += fives(i); if (k !== answer) throw new Error("differs from counting fives"); }
    const two = M.filter((x) => fives(x) > 1), m1 = lv[0] || 0;
    push(0, [`${num(N)}! có mấy số 0 ở cuối?`, `How many zeros end ${numE(N)}!?`], [`${num(N)}! là tích ${N < 2 ? "rỗng, bằng 1" : `1 × 2 × … × ${num(N)}`}. Đếm số 0 mà <b>không tính tích đó</b>.`, `${numE(N)}! is ${N < 2 ? "an empty product, equal to 1" : `1 × 2 × … × ${numE(N)}`}. Count the zeros <b>without computing it</b>.`], { lv: 0 });
    push(0, [`Có ${num(answer)} số 0`, `There ${answer === 1 ? "is" : "are"} ${numE(answer)} zero${es(answer)}`], tail ? [`${num(N)}! = ${tail}`, `${numE(N)}! = ${tail}`] : ["Số này quá dài để viết ra.", "The number is too long to write out."], { lv: 0 });
    push(1, ["Đếm các bội của 5 là xong?", "Just count the multiples of 5?"], two.length ? [`Mỗi số 0 cần một cặp 2 × 5, mà số 5 hiếm hơn. Nhưng đếm bội của 5 chỉ ra <b>${num(m1)}</b>, thiếu: ${two.map(num).join(", ")} có <b>hai</b> số 5.`, `Each zero needs a pair 2 × 5, and fives are rarer. But counting multiples of 5 gives only <b>${numE(m1)}</b>: ${two.map(numE).join(", ")} ${two.length > 1 ? "have" : "has"} <b>two</b> fives.`] : ["Mỗi số 0 cần một cặp 2 × 5, mà số 5 hiếm hơn. Ở đây đếm vậy là đủ, nhưng từ 25 trở đi thì <b>thiếu</b>: 25 = 5 × 5.", "Each zero needs a pair 2 × 5, and fives are rarer. Here that is enough, but from 25 on it <b>falls short</b>: 25 = 5 × 5."], { lv: 1, two: true });
    push(1, ["Đếm theo từng tầng", "Count level by level"], ["Tầng 1: mọi bội của 5. Tầng 2: bội của 25 góp <b>thêm một</b> số 5. Tầng 3: bội của 125 thêm nữa.", "Level 1: every multiple of 5. Level 2: multiples of 25 give <b>one more</b> five. Level 3: multiples of 125 again."], { lv: 0 });
    push(2, ["Bắt đầu đếm từ 0", "Start counting at 0"], [`n = ${num(N)}.`, `n = ${numE(N)}.`], { lv: 0, sum: 0, lines: [0] });
    let x = N, sum = 0; for (let i = 0; i < lv.length; i++) { sum += lv[i]; push(2, [`${num(x)} : 5 = ${num(lv[i])}, cộng ${num(lv[i])}`, `${numE(x)} : 5 = ${numE(lv[i])}, add ${numE(lv[i])}`], [`Có ${num(lv[i])} bội của ${num(5 ** (i + 1))}. Tổng là <b>${num(sum)}</b>.`, `There ${lv[i] === 1 ? "is" : "are"} ${numE(lv[i])} multiple${es(lv[i])} of ${numE(5 ** (i + 1))}. The total is <b>${numE(sum)}</b>.`], { lv: i + 1, now: i + 1, sum, lines: [1, 2, 3] }); x = lv[i]; }
    push(2, x ? [`${num(x)} : 5 = 0: dừng`, `${numE(x)} : 5 = 0: stop`] : ["n = 0: dừng ngay", "n = 0: stop at once"], [x ? `Không có bội nào của ${num(5 ** (lv.length + 1))}.` : "Không có gì để chia.", x ? `There is no multiple of ${numE(5 ** (lv.length + 1))}.` : "There is nothing to divide."], { lv: lv.length, sum, lines: [1, 4] });
    end([`<b>${num(answer)}</b> số 0 ở cuối.`, `<b>${numE(answer)}</b> trailing zero${es(answer)}.`], ["Mỗi vòng n nhỏ đi 5 lần: <b>O(log n)</b>.", "n shrinks five times each round: <b>O(log n)</b>."], ["Hỏi về số 0 ở cuối hay chia hết? Nghĩ tới <b>thừa số nguyên tố hiếm nhất</b>. Bài 793 hỏi ngược lại.", "Trailing zeros or divisibility? Think of the <b>scarcest prime factor</b>. Problem 793 asks it backwards."], { lv: lv.length, sum: answer });
    return { answer, steps, N, M, toy, lv: lv.length, F: M.map(fives) };
  },

  draw(st, g, { N, M, toy, lv, F, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!toy) note("b", ["(n lớn, không vẽ)", "(n is large, not drawn)"]); else if (!M.length) { y += 20; note("b", ["không có bội nào của 5", "no multiple of 5"], { size: 16 }); y += 20; } else {
      note("h", [`các bội của 5 tới ${N}`, `multiples of 5 up to ${N}`], { size: 13 });
      const R = cells("a", M, (v, i) => (st.two && F[i] > 1 ? "red#" : st.now && F[i] >= st.now ? "g1#" : "g0"), { idx: false, h: 34, max: 50 }), h = 32;
      y += 4;
      M.forEach((v, i) => { for (let k = 0; k < F[i]; k++) { const on = k < st.lv, miss = st.two && k >= 1; g.box("f" + i + "_" + k, R.X(i), y + 14 + k * h, Math.min(30, R.c - 5), 27, { t: on || miss ? "5" : "", size: 15, bold: true, r: 6, ...look(miss ? "red~" : on ? (st.now === k + 1 ? "g2#" : "g2") : "line-") }); } });
      y += 14 + lv * h;
      note("k", ["mỗi ô 5 là một thừa số 5", "each 5 is one factor of 5"], { size: 13 });
    }
    if (st.sum !== undefined && !st.done) { y += 2; note("s", [`đếm được: ${st.sum}`, `count: ${st.sum}`], { size: 16, bold: true, c: "g2" }); }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
