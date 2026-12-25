const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4121, Minimum Cost to Make All Array Elements Equal. Copying a value left or right costs that value per cell written, so the cells never touched must form one run of equal values. Try each run and pay its value for every other cell. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 4, 4, 5, 4, 4, 4, 2]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 3, 3, 6, 3, 3]] },
    ex1: { name: ["Bẫy ở hai đầu", "The trap at the ends"], input: [[1, 9, 9, 7, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 9), () => r(1, 5))];
  },
  code: [
    ["với mỗi dãy số bằng nhau liền kề [l, r]:", "for each run of equal numbers [l, r]:"],
    ["    dài = r − l + 1", "    length = r − l + 1"],
    ["    nếu dài = 1 và nằm ở đầu hoặc cuối mảng: bỏ qua", "    if length = 1 and it is the first or last cell: skip"],
    ["    phí = giá_trị × (n − dài)", "    cost = value × (n − length)"],
    ["return phí nhỏ nhất", "return the smallest cost"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, runs = []; A.forEach((v, i) => { if (i && A[i - 1] === v) runs.at(-1).r = i; else runs.push({ v, l: i, r: i }); }); let answer = Infinity, win = null; runs.forEach((q) => { q.len = q.r - q.l + 1; q.out = q.len === 1 && (q.l === 0 || q.r === n - 1); q.cost = q.v * (n - q.len); if (!q.out && q.cost < answer) { answer = q.cost; win = q; } q.best = answer; });
    const mid = A[1], low = Math.min(...A), edge = runs.find((q) => q.out && q.cost < answer);
    push(0, ["Chép một số sang trái hoặc sang phải", "Copy a number left or right"], ["Chọn một ô <b>ở giữa</b> (không phải ô đầu hay cuối), chép số của nó đè lên <b>mọi ô bên trái</b> hoặc <b>mọi ô bên phải</b>.", "Pick a cell <b>in the middle</b> (not the first or last) and copy its number over <b>all cells to its left</b> or <b>all to its right</b>."], { src: 1, over: [2, n - 1] });
    push(0, ["Phí = số đó × số ô bị đè", "Cost = the number × cells written"], [`Chép số ${num(mid)} đè lên ${n - 2} ô bên phải tốn ${num(mid)} × ${n - 2} = <b>${num(mid * (n - 2))}</b>.`, `Copying ${numE(mid)} over ${n - 2} cell${es(n - 2)} on the right costs ${numE(mid)} × ${n - 2} = <b>${numE(mid * (n - 2))}</b>.`], { src: 1, over: [2, n - 1] });
    push(0, ["Làm mọi số bằng nhau, tốn ít nhất?", "Make all equal for the least cost"], [`Ít nhất là <b>${num(answer)}</b>.`, `The least is <b>${numE(answer)}</b>.`], { run: win, all: true });
    push(1, ["Cứ chọn số nhỏ nhất?", "Always pick the smallest number?"], edge ? [`Số ${num(edge.v)} chỉ tốn ${num(edge.cost)}, nhưng nó đứng <b>một mình ở đầu mảng</b>, không được làm ô nguồn.`, `The number ${numE(edge.v)} would cost only ${numE(edge.cost)}, but it stands <b>alone at an end</b> and may not be a source.`] : win.v !== low ? [`Số nhỏ nhất là ${num(low)}, nhưng dãy số ${num(win.v)} <b>dài hơn</b> nên phải đè ít ô hơn, và rẻ hơn.`, `The smallest is ${numE(low)}, but the run of ${numE(win.v)}s is <b>longer</b>, so fewer cells are written and it is cheaper.`] : ["Ở đây tình cờ đúng. Nhưng một dãy dài các số lớn hơn một chút có thể <b>rẻ hơn</b>, vì ít ô bị đè.", "It works here by luck. But a long run of a slightly larger number can be <b>cheaper</b>, as fewer cells are written."], edge ? { run: edge, bad: true } : { run: runs.find((q) => q.v === low), bad: win.v !== low });
    push(2, ["Nhìn những ô không bị đụng tới", "Look at the cells never touched"], ["Ô nào bị đè thì tốn ít nhất <b>v</b>. Những ô không bị đè là một đoạn liền, và phải <b>sẵn bằng v</b>. Vậy phí ít nhất là v × số ô còn lại.", "Each written cell costs at least <b>v</b>. The untouched cells form one stretch and must <b>already equal v</b>. So the cost is at least v × the other cells."], { run: win, all: true });
    push(2, ["Và làm được đúng như vậy", "And that is reachable"], ["Chép từ đầu dãy sang trái, từ cuối dãy sang phải: mỗi ô bên ngoài bị đè <b>đúng một lần</b>.", "Copy from the run's left end to the left and from its right end to the right: each outside cell is written <b>exactly once</b>."], { run: win, all: true, lines: [0] });
    runs.forEach((q) => push(2, q.out ? [`Số ${num(q.v)} đứng một mình ở đầu: bỏ qua`, `A lone ${numE(q.v)} at an end: skip`] : [`Dãy ${q.len} số ${num(q.v)}: phí ${num(q.cost)}`, `Run of ${q.len} × ${numE(q.v)}: cost ${numE(q.cost)}`], q.out ? ["Ô đầu và ô cuối không được làm ô nguồn.", "The first and last cells may not be a source."] : [`${num(q.v)} × (${n} − ${q.len}) = <b>${num(q.cost)}</b>. Rẻ nhất tới giờ: ${num(q.best)}.`, `${numE(q.v)} × (${n} − ${q.len}) = <b>${numE(q.cost)}</b>. Cheapest so far: ${numE(q.best)}.`], { run: q, all: !q.out, bad: q.out, best: q.best, lines: q.out ? [0, 1, 2] : [0, 1, 3] }));
    end([`Giữ dãy ${win.len} số ${num(win.v)}: phí <b>${num(answer)}</b>.`, `Keep the run of ${win.len} × ${numE(win.v)}: cost <b>${numE(answer)}</b>.`], ["Mỗi số thuộc đúng một dãy: <b>một lượt đi qua</b> là xong.", "Each number belongs to one run: <b>a single pass</b> is enough."], ["Đừng dò thứ tự thao tác. Hãy hỏi <b>mỗi ô phải trả ít nhất bao nhiêu</b>, rồi tìm cách đạt đúng mức đó.", "Do not search the order of operations. Ask <b>what each cell must cost at least</b>, then reach that bound."], { run: win, all: true, lines: [4] });
    return { answer, steps, A, n, runs };
  },

  draw(st, g, { A, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const q = st.run, hit = (i) => q && i >= q.l && i <= q.r, over = (i) => st.over ? i >= st.over[0] && i <= st.over[1] : st.all && !hit(i);
    y = 6; const c = cells("a", A, (v, i) => (hit(i) || i === st.src ? (st.bad ? "red!" : "g2!") : over(i) ? "g1" : ""));
    const arrow = (k, a, b) => { if (a !== b) g.line(k, c.X(a), y + 6, c.X(b), y + 6, { c: "g1", w: 3, arrow: true }); }; if (st.over) arrow("r", st.src, n - 1); else if (st.all) { arrow("l", q.l, 0); arrow("r", q.r, n - 1); } y += 18;
    const src = st.src !== undefined ? A[st.src] : q && !st.bad ? q.v : null; cells("b", A.map((v, i) => (src === null ? "" : over(i) || hit(i) || i === st.src ? src : v)), (v, i) => (src === null ? "-" : over(i) ? "g1" : hit(i) || i === st.src ? "g2" : ""), { idx: false }); note("bc", src === null ? ["không dùng được", "not usable"] : ["sau khi chép (cam: ô bị đè)", "after copying (orange: written cells)"]);
    if (q && !st.bad) chips("f", [[`${q.v} × ${n - q.len} ô = ${q.cost}`, `${q.v} × ${n - q.len} cells = ${q.cost}`], ...(st.best < Infinity ? [[`rẻ nhất ${st.best}`, `cheapest ${st.best}`]] : [])], (v, i) => (i ? "g2" : "g1"));
    if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
