const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1742, Maximum Number of Balls in a Box. The box number is the digit sum of the ball number, and no digit sum here is above 45, so 46 counters are enough. Drop each ball once and read off the fullest box. Viewers play, pause, step or scrub, switch language, change speed and try random ranges of 6 to 19 balls.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [5, 23] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [19, 28] },
    ex1: { name: ["Hai số rất lớn", "Two large numbers"], input: [99999, 100000] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const a = r(1, 20); return [a, a + r(5, 18)];
  },
  code: [
    "boxes = [0] * 46",
    "for x in range(lowLimit, highLimit + 1):",
    "    s = 0",
    "    while x:",
    "        s += x % 10",
    "        x //= 10",
    "    boxes[s] += 1",
    "return max(boxes)",
  ],

  record([lo, hi]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = hi - lo + 1, B = [], size = Array(50).fill(0); for (let x = lo; x <= hi; x++) { let s = 0; for (let t = x; t; t = Math.floor(t / 10)) s += t % 10; size[s]++; B.push([x, s, size[s]]); }
    const answer = Math.max(...size), cnt = {}; for (let x = lo; x <= hi; x++) { const s = [...String(x)].reduce((a, c) => a + +c, 0); cnt[s] = (cnt[s] || 0) + 1; }
    if (Math.max(...Object.values(cnt)) !== answer) throw new Error("fullest box differs");
    const win = size.indexOf(answer), ties = size.filter((v) => v === answer).length, mem = B.filter((b) => b[1] === win).map((b) => b[0]), sm = n <= 30, sum = (x, f) => [...String(x)].join(" + ") + " = " + B[x - lo][1];
    const used = size.map((v, s) => (v ? s : -1)).filter((s) => s >= 0), cols = used.at(-1) - used[0] > 11 ? used : Array.from({ length: used.at(-1) - used[0] + 1 }, (_, i) => used[0] + i), list = (f) => mem.slice(0, 6).map(f).join(", ") + (mem.length > 6 ? ", …" : "");
    push(0, ["Bóng số mấy thì vào hộp nào?", "Which ball goes into which box?"], [`Bóng ${num(lo)} tới ${num(hi)}. Mỗi quả vào hộp mang số bằng <b>tổng các chữ số</b> của nó. Hộp đầy nhất có mấy quả?`, `Balls ${numE(lo)} to ${numE(hi)}. Each goes into the box whose number is the <b>sum of its digits</b>. How many balls does the fullest box hold?`], { k: 0 });
    push(0, [`Đáp án: ${num(answer)} quả`, `The answer: ${numE(answer)} ball${es(answer)}`], ties > 1 ? [`Có ${ties} hộp cùng đầy nhất. Hộp ${win} chẳng hạn: ${list(num)}.`, `${ties} boxes tie for the fullest. Box ${win}, for one: ${list(numE)}.`] : [`Hộp ${win} đầy nhất: ${list(num)}.`, `Box ${win} is the fullest: ${list(numE)}.`], { k: n, show: 1 });
    push(1, ["Với từng hộp, dò lại mọi quả?", "For each box, look through all balls?"], [`46 hộp × ${num(n)} quả = <b>${num(46 * n)}</b> lần nhìn. Với 100.000 quả là 4,6 triệu.`, `46 boxes × ${numE(n)} ball${es(n)} = <b>${numE(46 * n)}</b> looks. With 100,000 balls that is 4.6 million.`], { k: 0 });
    push(1, ["Quả bóng tự biết hộp của nó", "A ball knows its own box"], ["Tính tổng chữ số là ra ngay hộp, <b>mỗi quả chỉ nhìn một lần</b>. Tổng lớn nhất là 45 (của 99.999), nên 46 bộ đếm là đủ.", "The digit sum gives the box at once, so <b>each ball is looked at once</b>. The largest sum is 45 (for 99,999), so 46 counters are enough."], { k: 0 });
    let max = 0;
    if (sm) for (let i = 0; i < n;) { const [x, s, c] = B[i], up = c > max; max = Math.max(max, c); push(2, [`Bóng ${num(x)} vào hộp ${s}`, `Ball ${numE(x)} goes into box ${s}`], [`${x > 9 ? `${sum(x)}. ` : ""}Hộp ${s} giờ có <b>${c}</b> quả.`, `${x > 9 ? `${sum(x)}. ` : ""}Box ${s} now holds <b>${c}</b>.`], { from: i, k: i + 1, max, lines: i ? [1, 2, 3, 4, 5, 6] : [0, 1, 2, 3, 4, 5, 6] }); let j = i + 1; while (j < n && B[j][0] % 10) { max = Math.max(max, B[j][2]); j++; } if (j > i + 1) push(2, j === i + 2 ? [`Bóng ${num(B[i + 1][0])} vào hộp ${B[i + 1][1]}`, `Ball ${numE(B[i + 1][0])} goes into box ${B[i + 1][1]}`] : [`Bóng ${num(B[i + 1][0])} tới ${num(B[j - 1][0])}: mỗi quả dịch một hộp`, `Balls ${numE(B[i + 1][0])} to ${numE(B[j - 1][0])}: one box further each`], ["Chữ số cuối tăng 1 thì tổng cũng <b>tăng 1</b>.", "When the last digit goes up by 1, the sum goes <b>up by 1</b> too."], { from: i + 1, k: j, max, lines: [1, 2, 3, 4, 5, 6] }); i = j; } else push(2, ["Thả lần lượt mọi quả", "Drop every ball in turn"], [`${num(n)} quả.`, `${numE(n)} balls.`], { from: 0, k: 0, lines: [1, 2, 3, 4, 5, 6] });
    end([`Hộp đầy nhất có <b>${num(answer)}</b> quả.`, `The fullest box holds <b>${numE(answer)}</b> ball${es(answer)}.`], ["Mỗi quả vài phép chia lấy chữ số: <b>O(n · số chữ số)</b>, chỉ 46 bộ đếm.", "A few divisions per ball to get its digits: <b>O(n · digits)</b>, with just 46 counters."], ["Đếm theo nhóm: tính <b>khóa</b> của từng phần tử rồi cộng vào ô đó. Khóa nhỏ thì dùng <b>mảng</b> thay bảng băm.", "Counting by group: compute the <b>key</b> of each element and add to that slot. If keys are small, use an <b>array</b> instead of a hash map."], { k: n, show: 1, lines: [7] });
    return { answer, steps, B: sm ? B : [], n, cols, size, sm };
  },

  draw(st, g, { B, n, cols, size, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều bóng để vẽ)", "(too many balls to draw)"]);
    else {
      const m = cols.length, c = Math.min(cols.length < 4 ? 74 : 48, (W - 8) / m), X = (s) => W / 2 + (cols.indexOf(s) - (m - 1) / 2) * c, bh = 26, base = y + Math.max(2, answer) * bh + 34;
      cols.forEach((s) => { const full = st.show && size[s] === answer; g.line("fl" + s, X(s) - c / 2 + 2, base, X(s) + c / 2 - 2, base, { w: 3, c: full ? "g2" : "soft" }); g.text("bx" + s, X(s), base + 14, String(s), { size: 14, bold: true, c: full ? "g2" : "ink" }); });
      B.forEach(([x, s, h], i) => { if (i >= st.k) return; const now = st.from !== undefined && i >= st.from; g.box("ball" + i, X(s), base - 3 - (h - .5) * bh, c - 4, bh - 3, { t: String(x), size: Math.min(15, (c - 8) / String(x).length * 1.7), bold: true, r: 11, from: [X(s), 14], ...look(st.show ? (size[s] === answer ? "g2#" : "line") : now ? "g1#" : "g0") }); });
      y = base + 26;
      note("lb", ["số hộp = tổng chữ số", "box number = digit sum"], { size: 13.5 });
      note("mx", st.max ? [`hộp đầy nhất tới giờ: ${st.max}`, `fullest so far: ${st.max}`] : [" ", " "], { size: 14.5, bold: true, c: "g2" });
    }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
