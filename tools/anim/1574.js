const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1574, Shortest Subarray to be Removed to Make Array Sorted. What stays is a start and an end of the array, each already in order. For every length of the start, find where the end may begin; that spot only ever moves right, so two pointers are enough. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 6, 9, 4, 3, 5, 7, 8]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3, 10, 4, 2, 3, 5]] },
    ex1: { name: ["Đang giảm dần cả", "Always going down"], input: [[5, 4, 3, 2, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const A = arr(r(1, 9), () => r(1, 9)); if (r(0, 1)) { const k = r(0, A.length); const p = A.slice(0, k).sort((x, z) => x - z), q = A.slice(k).sort((x, z) => x - z); return [p.concat(q)]; } return [A];
  },
  code: [
    ["trái = đi từ đầu khi còn không giảm,     hết mảng → trả về 0", "left = go from the start while not falling,     whole array → return 0"],
    ["phải = đi từ cuối về     khi còn không giảm", "right = go back from the end     while not falling"],
    ["ngắn nhất = min(bỏ hết sau trái,     bỏ hết trước phải)", "shortest = min(drop all after left,     drop all before right)"],
    ["với i = 0 … trái:", "for i = 0 … left:"],
    ["    tiến j (từ phải) tới khi số[j] ≥ số[i]", "    move j (from right) until nums[j] ≥ nums[i]"],
    ["    ngắn nhất = min(ngắn nhất, j − i − 1)", "    shortest = min(shortest, j − i − 1)"],
    ["trả về ngắn nhất", "return shortest"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length; let l = 0; while (l + 1 < n && A[l] <= A[l + 1]) l++; let q = n - 1; while (q > 0 && A[q - 1] <= A[q]) q--; let answer = 0, bs = null; const T = [], all = l === n - 1; if (!all) { answer = n - l - 1; bs = [l + 1, n - 1]; if (q < answer) { answer = q; bs = [0, q - 1]; } let j = q; for (let i = 0; i <= l; i++) { while (j < n && A[j] < A[i]) j++; const d = j - i - 1, up = d < answer; if (up) { answer = d; bs = [i + 1, j - 1]; } if (n <= 10) T.push({ i, j, d, up, best: answer }); } } const sm = n <= 10 && Math.max(...A) <= 999, b0 = Math.min(n - l - 1, q), S = (a, b) => (a > b ? "" : A.slice(a, b + 1).join(", ")), midBad = !all && q - l - 1 >= 0 && A[l] > A[q];
    push(0, ["Xóa một đoạn để hết giảm", "Remove a stretch so nothing falls"], ["Xóa <b>một đoạn liền</b>, ngắn nhất, sao cho phần còn lại <b>không giảm</b> từ trái sang phải.", "Remove <b>one consecutive stretch</b>, as short as possible, so what is left <b>never goes down</b>."], {});
    push(0, answer ? [`Xóa ít nhất ${num(answer)} số`, `Remove at least ${numE(answer)}`] : ["Không phải xóa gì", "Nothing to remove"], answer ? [n <= 10 ? `Xóa ${S(...bs)}.` : "Đó là đoạn ngắn nhất.", n <= 10 ? `Remove ${S(...bs)}.` : "That is the shortest stretch."] : ["Mảng đã không giảm sẵn.", "The array never goes down already."], { cut: answer ? bs : null, ok: true });
    push(1, ["Chỉ bỏ phần lộn xộn ở giữa?", "Drop only the messy middle?"], midBad && sm ? [`Giữ cả đoạn đầu tới ${A[l]} và đoạn cuối từ ${A[q]} thì vẫn hỏng: <b>${A[l]} > ${A[q]}</b>. Hai đoạn chưa chắc nối được với nhau.`, `Keeping the start up to ${A[l]} and the end from ${A[q]} still fails: <b>${A[l]} > ${A[q]}</b>. The two parts may not fit together.`] : ["Đoạn đầu và đoạn cuối đều đã đúng thứ tự, nhưng <b>chưa chắc nối được</b> với nhau.", "The start and end parts are each in order, but <b>may not fit together</b>."], midBad && sm ? { cut: [l + 1, q - 1], bad: [l, q] } : {});
    push(2, ["Còn lại = một khúc đầu + một khúc cuối", "What stays = a start + an end"], all ? ["Đi từ đầu tới hết mảng mà không giảm: xong luôn.", "Going from the start reaches the end without a fall: done."] : [`Khúc đầu nằm trong phần xanh (tới vị trí ${num(l)}), khúc cuối nằm trong phần tím (từ vị trí ${num(q)}). Chỉ giữ một bên thì phải xóa <b>${num(b0)}</b>.`, `The start lies in the blue part (up to ${numE(l)}), the end in the purple part (from ${numE(q)}). Keeping only one side removes <b>${numE(b0)}</b>.`], { z: true, lines: all ? [0] : [0, 1, 2] });
    if (sm && !all) T.forEach((t) => push(2, [`Giữ tới ${A[t.i]}: xóa ${t.d}`, `Keep up to ${A[t.i]}: remove ${t.d}`], t.j < n ? [`Khúc cuối phải bắt đầu từ số ≥ ${A[t.i]}: đó là ${A[t.j]}. ${t.up ? `Ngắn nhất giờ là <b>${t.best}</b>.` : `Không ngắn hơn ${t.best}.`}`, `The end must begin with a number ≥ ${A[t.i]}: that is ${A[t.j]}. ${t.up ? `The shortest is now <b>${t.best}</b>.` : `Not shorter than ${t.best}.`}`] : [`Không số nào ở khúc cuối ≥ ${A[t.i]}, phải bỏ hết phía sau. ${t.up ? `Ngắn nhất giờ là <b>${t.best}</b>.` : `Không ngắn hơn ${t.best}.`}`, `Nothing in the end part is ≥ ${A[t.i]}, so drop all after it. ${t.up ? `The shortest is now <b>${t.best}</b>.` : `Not shorter than ${t.best}.`}`], { z: true, cut: t.d ? [t.i + 1, t.j - 1] : null, i: t.i, j: t.j, lines: [3, 4, 5] })); else if (!all) push(2, ["Hai con trỏ cùng đi sang phải", "Two pointers moving right"], ["i tăng thì số[i] không giảm, nên j không bao giờ phải lùi.", "As i grows nums[i] never falls, so j never moves back."], { z: true, lines: [3, 4, 5] });
    end(answer ? [`Đoạn ngắn nhất dài <b>${num(answer)}</b>.`, `The shortest stretch has length <b>${numE(answer)}</b>.`] : ["Không cần xóa: <b>0</b>.", "Nothing to remove: <b>0</b>."], ["Mỗi con trỏ đi một lượt: <b>O(n)</b>.", "Each pointer goes once: <b>O(n)</b>."], ["Xóa một đoạn ở giữa? Hãy nghĩ về <b>khúc đầu và khúc cuối được giữ</b>.", "Removing a middle stretch? Think about the <b>start and end that stay</b>."], { cut: answer ? bs : null, ok: true, lines: [all ? 0 : 6] });
    return { answer, steps, A: sm ? A : [], l, q, n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, l, q, n, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const bars = (k, list, H, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, most = Math.max(1, o.top || 0, ...list), base = y + H + 2, size = sizeOf(list, c - 4, 16); list.forEach((v, i) => { const h = Math.max(3, v / most * H); g.box(k + i, X(i), base - h / 2, c - (c > 24 ? 8 : 3), h, { r: 3, ...look(f(v, i)) }); g.text(k + "v" + i, X(i), base + 13, v, { size, bold: true, c: "ink" }); if (o.idx) g.text(k + "i" + i, X(i), base + 30, i, { size: 12.5 }); }); y = base + (o.idx ? 42 : 26); return { X, c, base, Y: (v) => base - v / most * H }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá lớn để vẽ)", "(array too large to draw)"]); else { const inC = (i) => st.cut && i >= st.cut[0] && i <= st.cut[1]; bars("a", A, 130, (v, i) => (st.bad && st.bad.includes(i) ? "red!" : inC(i) ? "~" : st.i === i || st.j === i ? "g2!" : st.ok || st.cut ? "g2" : st.z ? (i <= l ? "g0" : i >= q ? "g3" : "") : "g0"), { idx: true, max: 40 }); }
    if (st.done) ans(answer ? [`xóa ${out} số`, `remove ${outE}`] : "0");
    g.text("floor", 0, y, "");
  },
};
