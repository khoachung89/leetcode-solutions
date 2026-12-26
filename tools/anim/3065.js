const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3065, Minimum Operations to Exceed Threshold Value I. Removing the smallest number again and again removes exactly the numbers below k, so just count them. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 4 to 8 numbers and a threshold.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[7, 2, 11, 10, 1, 3], 10] },
    ex1: { name: ["Không cần xóa gì", "Nothing to remove"], input: [[1, 1, 2, 4, 9], 1] },
    ex2: { name: ["Chỉ giữ lại số lớn nhất", "Only the largest stays"], input: [[1, 1, 2, 4, 9], 9] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const A = arr(r(4, 8), () => r(1, 20)); return [A, r(1, Math.max(...A))];
  },
  code: [
    "count = 0",
    "for x in nums:",
    "    if x < k:",
    "        count += 1",
    "return count",
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, low = A.filter((v) => v < k), answer = low.length; let left = [...A].sort((a, b) => a - b), plain = 0, looks = n; while (left.length && left[0] < k) { left.shift(); plain++; looks += left.length; }
    if (plain !== answer) throw new Error("recorded run differs from removing the smallest one by one");
    const eq = A.includes(k);
    push(0, [`Xóa số nhỏ nhất tới khi mọi số ≥ ${num(k)}`, `Remove the smallest until all are ≥ ${numE(k)}`], [`Mỗi lượt xóa <b>một</b> số, luôn là số nhỏ nhất đang có. Hỏi cần mấy lượt?`, `Each turn removes <b>one</b> number, always the smallest one there. How many turns are needed?`], { i: -1 });
    push(0, [`Đáp án của ví dụ này: ${answer} lượt`, `This example's answer: ${answer} turn${es(answer)}`], answer ? [`Các số bị xóa: <b>${low.slice().sort((a, b) => a - b).slice(0, 9).map(num).join(", ")}</b>.`, `Removed: <b>${low.slice().sort((a, b) => a - b).slice(0, 9).map(numE).join(", ")}</b>.`] : [`Ngay từ đầu không số nào dưới ${num(k)}.`, `Nothing is below ${numE(k)} to begin with.`], { i: n, all: 1 });
    push(1, ["Xóa thật từng số một?", "Really remove them one by one?"], answer ? [`Lượt nào cũng phải tìm lại số nhỏ nhất: tổng cộng <b>${looks}</b> lần nhìn cho <b>${n}</b> số. Mảng càng dài càng phí.`, `Every turn searches for the smallest again: <b>${looks}</b> looks in total for <b>${n}</b> number${es(n)}. The longer the array, the bigger the waste.`] : ["Ở đây thì xong ngay. Nhưng khi phải xóa nhiều, lượt nào cũng tìm lại số nhỏ nhất, tốn tới <b>O(n²)</b>.", "Here it ends at once. But with many removals, every turn searches for the smallest again, up to <b>O(n²)</b>."], { i: -1 });
    push(1, ["Thứ tự xóa không quan trọng", "The order of removal does not matter"], [`Số nào dưới ${num(k)} thì sớm muộn cũng bị xóa. Khi số nhỏ nhất đã đạt ${num(k)} thì dừng, nên số từ ${num(k)} trở lên <b>không bao giờ bị động tới</b>.`, `Anything below ${numE(k)} goes sooner or later. Once the smallest reaches ${numE(k)} we stop, so numbers of ${numE(k)} or more are <b>never touched</b>.`], { i: -1 });
    push(2, [`Chỉ cần đếm các số dưới ${num(k)}`, `Just count the numbers below ${numE(k)}`], ["Đi qua mảng một lượt, không cần sắp xếp.", "Walk through the array once, with no sorting."], { i: -1, cnt: 0, lines: [0] });
    let cnt = 0;
    A.forEach((v, i) => { const yes = v < k; if (yes) cnt++; push(2, [`${num(v)} ${yes ? "<" : v === k ? "=" : ">"} ${num(k)}: ${yes ? "phải xóa" : "giữ lại"}`, `${numE(v)} ${yes ? "<" : v === k ? "=" : ">"} ${numE(k)}: ${yes ? "has to go" : "stays"}`], yes ? [`Số lượt tăng lên <b>${cnt}</b>.`, `The count goes up to <b>${cnt}</b>.`] : [v === k ? `Bằng đúng ${num(k)} là <b>đủ rồi</b>, không đếm. Số lượt vẫn là ${cnt}.` : `Đã đủ lớn, không đếm. Số lượt vẫn là ${cnt}.`, v === k ? `Exactly ${numE(k)} is <b>enough</b>, so it is not counted. The count stays ${cnt}.` : `Large enough, so it is not counted. The count stays ${cnt}.`], { i, cnt, lines: yes ? [1, 2, 3] : [1, 2] }); });
    end([`Cần <b>${answer}</b> lượt xóa.`, `It takes <b>${answer}</b> removal${es(answer)}.`], ["Mỗi số nhìn một lần: <b>O(n)</b>, không thêm bộ nhớ.", "One look at each number: <b>O(n)</b>, no extra memory."], ["Đề bảo mô phỏng thì hãy hỏi <b>kết quả cuối cùng gồm những gì</b>. Có khi chỉ cần đếm. Bài 3066 mới thật sự cần heap.", "When told to simulate, ask <b>what the final result consists of</b>. Counting may be enough. Problem 3066 is the one that really needs a heap."], { i: n, all: 1, lines: [4] });
    return { answer, steps, A, k, n };
  },

  draw(st, g, { A, k, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const bars = (k, list, H, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, most = Math.max(1, o.top || 0, ...list), base = y + H + 2, size = sizeOf(list, c - 4, 16); list.forEach((v, i) => { const h = Math.max(3, v / most * H); g.box(k + i, X(i), base - h / 2, c - (c > 24 ? 8 : 3), h, { r: 3, ...look(f(v, i)) }); g.text(k + "v" + i, X(i), base + 13, v, { size, bold: true, c: "ink" }); if (o.idx) g.text(k + "i" + i, X(i), base + 30, i, { size: 12.5 }); }); y = base + (o.idx ? 42 : 26); return { X, c, base, Y: (v) => base - v / most * H }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 8;
    const lab = 52, R = bars("a", A, 170, (v, i) => (i < st.i || st.all ? (v < k ? "red" : "g2") : i === st.i ? (v < k ? "red#" : "g2#") : "g0"), { w: W - 14 - lab, x: (W - lab) / 2, top: k, max: 50 });
    const x0 = R.X(0) - R.c / 2, x1 = R.X(n - 1) + R.c / 2, ky = R.Y(k);
    g.line("k", x0, ky, x1 + 4, ky, { c: "g1", w: 2.6, dash: true, layer: 2 });
    g.text("kt", x1 + 8, ky, "k = " + k, { size: 14.5, bold: true, c: "g1", a: "start" });
    y += 4;
    if (st.i >= 0) note("lg", ["đỏ: dưới k, phải xóa; xanh ngọc: giữ lại", "red: below k, removed; green: stays"], { size: 13.5 });
    if (st.cnt !== undefined) note("c", [`số lượt xóa: ${st.cnt}`, `removals: ${st.cnt}`], { size: 16, bold: true, c: "red" });
    if (st.done) ans([`${answer} lượt`, `${answer} removal${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
