const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3914, Minimum Operations to Make Array Non Decreasing. Look at the steps between neighbours. Each drop must be filled exactly once, and lifting the whole tail fills it without making a new one, so the answer is the sum of the drops. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 2, 5, 3, 4, 1]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 3, 2, 1]] },
    ex1: { name: ["Không có chỗ tụt", "No drop"], input: [[1, 2, 2, 5]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 8), () => r(1, 9))];
  },
  code: [
    ["tổng = 0", "total = 0"],
    ["với i = 1 → n − 1:", "for i = 1 → n − 1:"],
    ["    nếu nums[i − 1] > nums[i]:", "    if nums[i − 1] > nums[i]:"],
    ["        tổng += nums[i − 1] − nums[i]     (nâng cả đuôi từ i)", "        total += nums[i − 1] − nums[i]     (lift the tail from i)"],
    ["return tổng", "return total"],
  ],

  record([A]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, D = []; let B = [...A], sum = 0; for (let i = 1; i < n; i++) if (A[i - 1] > A[i]) { const x = A[i - 1] - A[i]; sum += x; B = B.map((v, j) => (j >= i ? v + x : v)); D.push({ i, x, B, sum }); }
    const answer = sum, top = Math.max(...B), f = D.find((d) => d.i < n - 1 && A[d.i - 1] > A[d.i + 1]), adds = D.map((d) => d.x).join(" + ");
    push(0, ["Nâng một đoạn liền nhau", "Lift a contiguous block"], ["Mỗi thao tác cộng x vào <b>mọi cột của một đoạn</b>, và tốn x dù đoạn dài hay ngắn.", "One operation adds x to <b>every column of a block</b> and costs x, however long the block is."], { B: A });
    push(0, ["Làm cho dãy không giảm", "Make the row never go down"], answer ? [`Tốn ít nhất <b>${answer}</b>.`, `It costs at least <b>${answer}</b>.`] : ["Dãy đã không giảm: <b>0</b>.", "It never goes down already: <b>0</b>."], { B });
    push(1, ["Nâng từng cột thấp một mình?", "Lift each low column alone?"], f ? [`Chỉ nâng cột ${f.i} lên ${A[f.i - 1]} thì nó <b>cao hơn cột bên phải</b> (${A[f.i + 1]}): lại sinh ra chỗ tụt mới.`, `Lift only column ${f.i} to ${A[f.i - 1]} and it is <b>higher than its right neighbour</b> (${A[f.i + 1]}): a new drop.`] : ["Nâng một mình một cột ở giữa có thể làm nó <b>cao hơn cột bên phải</b>, sinh ra chỗ tụt mới.", "Lifting one middle column alone may make it <b>higher than its right neighbour</b>: a new drop."], { B: f ? A.map((v, j) => (j === f.i ? v + f.x : v)) : A, bad: f ? f.i : -1 });
    push(1, ["Thử nhiều cách chọn đoạn?", "Try many ways to pick blocks?"], ["Có vô số cách chọn đoạn và x. Hãy nhìn <b>độ chênh giữa hai cột kề</b>.", "There are endless choices of block and x. Look at <b>the step between neighbours</b> instead."], { B: A });
    push(2, ["Nâng một đoạn đổi hai độ chênh", "A lift changes two steps"], ["Độ chênh ở <b>đầu đoạn tăng x</b>, ngay sau <b>cuối đoạn giảm x</b>. Bên trong giữ nguyên.", "The step at <b>the start rises by x</b>, the one after <b>the end falls by x</b>. Inside, nothing changes."], { B: A, df: true, lines: [0] });
    push(2, ["Nâng cả phần đuôi", "Lift the whole tail"], ["Kéo đoạn tới tận cuối thì <b>không có gì phía sau để tụt</b>. Mỗi chỗ tụt chỉ cần bù đúng một lần.", "Stretch the block to the very end and <b>nothing after it can drop</b>. Each drop is filled exactly once."], { B: A, df: true, lines: [1] });
    D.forEach((d, q) => push(2, [`Tụt ${d.x} tại vị trí ${d.i}`, `A drop of ${d.x} at place ${d.i}`], [`${A[d.i - 1]} xuống ${A[d.i]}: nâng mọi cột từ ${d.i} trở đi thêm <b>${d.x}</b>. Tổng: <b>${d.sum}</b>.`, `${A[d.i - 1]} down to ${A[d.i]}: lift every column from ${d.i} on by <b>${d.x}</b>. Total: <b>${d.sum}</b>.`], { B: d.B, at: d.i, df: true, sum: d.sum, lines: [2, 3] }));
    if (!D.length) push(2, ["Không có chỗ tụt nào", "No drop at all"], ["Mọi độ chênh đều không âm, <b>không phải làm gì</b>.", "No step is negative, so there is <b>nothing to do</b>."], { B, df: true, sum: 0, lines: [2] });
    end([answer ? (D.length > 1 ? `${adds} = <b>${answer}</b>.` : `Một chỗ tụt: <b>${answer}</b>.`) : "Không tốn gì: <b>0</b>.", answer ? (D.length > 1 ? `${adds} = <b>${answer}</b>.` : `One drop: <b>${answer}</b>.`) : "Nothing to pay: <b>0</b>."], ["Đi qua mảng <b>một lượt</b>, không cần nâng thật.", "<b>One pass</b>; no real lifting needed."], ["Thao tác trên một đoạn? Nhìn vào <b>hiệu hai phần tử kề</b>: chỉ hai đầu đoạn thay đổi.", "An operation on a block? Look at <b>neighbour differences</b>: only the two ends change."], { B, df: true, sum, lines: [4] });
    return { answer, steps, A, top, n };
  },

  draw(st, g, { A, top, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const bars = (k, list, H, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, most = Math.max(1, o.top || 0, ...list), base = y + H + 2, size = sizeOf(list, c - 4, 16); list.forEach((v, i) => { const h = Math.max(3, v / most * H); g.box(k + i, X(i), base - h / 2, c - (c > 24 ? 8 : 3), h, { r: 3, ...look(f(v, i)) }); g.text(k + "v" + i, X(i), base + 13, v, { size, bold: true, c: "ink" }); if (o.idx) g.text(k + "i" + i, X(i), base + 30, i, { size: 12.5 }); }); y = base + (o.idx ? 42 : 26); return { X, c, base, Y: (v) => base - v / most * H }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y = 6; const b = bars("a", st.B, 150, (v, i) => (st.bad === i ? "red!" : i === st.at ? "g0!" : "g0"), { top, idx: true, max: 50 });
    st.B.forEach((v, i) => { if (v > A[i]) { const h = b.Y(A[i]) - b.Y(v); g.box("u" + i, b.X(i), b.Y(v) + h / 2, b.c - (b.c > 24 ? 8 : 3), h, { r: 3, c: "g1", fill: "solid", layer: 2 }); } });
    if (st.df && n > 1) { note("dn", ["độ chênh so với cột trước (dãy gốc)", "step from the column before (original row)"], { size: 13 }); chips("d", A.slice(1).map((v, i) => (v - A[i] > 0 ? "+" : v < A[i] ? "−" : "") + Math.abs(v - A[i])), (v, i) => (A[i + 1] < A[i] ? (st.at === i + 1 ? "red!" : "red") : ""), { size: 14 }); }
    if (st.sum != null) chips("s", [[`tổng = ${st.sum}`, `total = ${st.sum}`]], () => "g1"); if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
