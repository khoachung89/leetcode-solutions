const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3537, Fill a Special Grid. \"Every number here is below every number there\" forces each quarter to take one consecutive range. Inside a quarter it is the same puzzle again, smaller and with another starting number. Viewers play, pause, step or scrub, switch language, change speed and try random sizes.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [1] },
    ex1: { name: ["Lớn hơn một bậc", "One level bigger"], input: [3] },
    ex2: { name: ["Chỉ một ô", "A single cell"], input: [0] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(1, 3)];
  },
  code: [
    ["điền(góc, cạnh, bắt đầu):", "fill(corner, side, start):"],
    ["    nếu cạnh = 1:   ô đó = bắt đầu,   xong", "    if side = 1:   that cell = start,   done"],
    ["    nửa = cạnh / 2,   khối = nửa²", "    half = side / 2,   block = half²"],
    ["    điền(trên phải, nửa, bắt đầu)", "    fill(top-right, half, start)"],
    ["    điền(dưới phải, nửa, bắt đầu + khối)", "    fill(bottom-right, half, start + block)"],
    ["    điền(dưới trái, nửa, bắt đầu + 2 · khối)", "    fill(bottom-left, half, start + 2 · block)"],
    ["    điền(trên trái, nửa, bắt đầu + 3 · khối)", "    fill(top-left, half, start + 3 · block)"],
    ["gọi điền(cả lưới, 2^N, 0)", "call fill(whole grid, 2^N, 0)"],
  ],

  record([N]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const S = 2 ** N, G = Array.from({ length: S }, () => Array(S).fill(0)), go = (a, b, s, v) => { if (s === 1) { G[a][b] = v; return; } const h = s / 2, q = h * h; go(a, b + h, h, v); go(a + h, b + h, h, v + q); go(a + h, b, h, v + 2 * q); go(a, b, h, v + 3 * q); }; go(0, 0, S, 0); const answer = G, tot = S * S, q = tot / 4, nv = ["trên phải", "dưới phải", "dưới trái", "trên trái"], ne = ["top-right", "bottom-right", "bottom-left", "top-left"];
    push(0, [`Điền các số 0 tới ${num(tot - 1)} vào lưới ${S} × ${S}`, `Put 0 to ${numE(tot - 1)} into a ${S} × ${S} grid`], ["Bốn góc phần tư tăng dần theo thứ tự: <b>trên phải, dưới phải, dưới trái, trên trái</b>.", "The quarters increase in this order: <b>top-right, bottom-right, bottom-left, top-left</b>."], { f: 0, b: Math.max(1, S / 2), ar: N > 0 });
    push(0, ["Lưới hoàn chỉnh", "The finished grid"], ["Mỗi góc phần tư <b>lại theo đúng luật đó</b>.", "Each quarter <b>follows the very same rule</b>."], { f: tot, b: 1 });
    push(1, ["Thử các cách xếp rồi kiểm tra?", "Try arrangements and test them?"], [`Có <b>${tot > 20 ? num(tot) + "!" : tot + "!"}</b> cách xếp ${num(tot)} số.`, `There are <b>${tot > 20 ? numE(tot) + "!" : tot + "!"}</b> ways to place ${numE(tot)} number${es(tot)}.`], { f: 0, b: Math.max(1, S / 2) });
    push(1, ["Có chỗ nào được chọn tùy ý không?", "Is there any free choice?"], ["Không. Góc nhỏ nhất phải nhận <b>đúng các số nhỏ nhất</b>, nên lưới là duy nhất.", "No. The smallest quarter must take <b>exactly the smallest numbers</b>, so the grid is unique."], { f: 0, b: Math.max(1, S / 2) });
    if (N === 0) push(2, ["Chỉ một ô: ghi 0", "A single cell: write 0"], ["Không còn gì để chia.", "Nothing left to split."], { f: 1, b: 1, lines: [0, 1] });
    else { push(2, ["Mỗi góc nhận một dải liền", "Each quarter takes one range"], [`Mỗi góc có <b>${num(q)}</b> ô, nên nhận ${num(q)} số liên tiếp.`, `Each has <b>${numE(q)}</b> cell${es(q)}, so it takes ${numE(q)} consecutive number${es(q)}.`], { f: 0, b: S / 2, rg: true, ar: true, lines: [0, 2] }); for (let b = S / 4; b > 1 && N < 5; b /= 2) push(2, [`Chia tiếp thành khối ${b} × ${b}`, `Split again into ${b} × ${b} blocks`], ["Bên trong mỗi góc là <b>cùng bài toán</b>, chỉ khác số bắt đầu.", "Inside each quarter is <b>the same puzzle</b> with another start."], { f: 0, b, rg: true, lines: [2, 3, 4, 5, 6] }); for (let i = 0; i < 4 && N < 5; i++) push(2, [`Điền góc ${nv[i]}`, `Fill the ${ne[i]} quarter`], [`Từ <b>${num(i * q)}</b> tới ${num((i + 1) * q - 1)}, theo đúng thứ tự bốn góc nhỏ.`, `From <b>${numE(i * q)}</b> to ${numE((i + 1) * q - 1)}, in the same order of small quarters.`], { f: (i + 1) * q, fr: i * q, b: N > 2 ? S / 4 : S / 2, rg: true, lines: [3 + i, 1] }); }
    end([`Xong lưới ${S} × ${S}.`, `The ${S} × ${S} grid is done.`], ["Mỗi ô ghi một lần: <b>O(4^N)</b>.", "Each cell is written once: <b>O(4^N)</b>."], ["Định nghĩa <b>gọi lại chính nó</b>? Viết luôn thành hàm đệ quy.", "A definition that <b>refers to itself</b>? Turn it straight into a recursive function."], { f: tot, b: 1, lines: [7] });
    return { answer, steps, N, S, G: N < 5 ? G : null };
  },

  draw(st, g, { N, S, G, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!G) note("b", ["(lưới quá lớn để vẽ)", "(grid too large to draw)"]); else { const w = Math.min(W - 12, S === 1 ? 70 : S === 2 ? 170 : 290), c = w / S, x0 = W / 2 - w / 2, y0 = y + 4, tot = S * S, q = Math.max(1, tot / 4), co = (v) => ["g0", "g2", "g4", "g1"][Math.floor(v / q) % 4]; for (let i = 0; i < S; i++) for (let j = 0; j < S; j++) { const v = G[i][j]; if (v < st.f) g.box(`c${i}_${j}`, x0 + (j + .5) * c, y0 + (i + .5) * c, c - (S > 4 ? 3 : 5), c - (S > 4 ? 3 : 5), { r: Math.min(7, c / 6), t: v, size: S > 8 ? 8 : Math.min(20, c * .42), bold: true, ...look(co(v) + (st.fr != null && v >= st.fr ? "!" : "")) }); }
    const b = st.b; if (st.f < tot) for (let i = 0; i < S; i += b) for (let j = 0; j < S; j += b) { let lo = Infinity; for (let a = i; a < i + b; a++) for (let e = j; e < j + b; e++) lo = Math.min(lo, G[a][e]); if (lo < st.f) continue; g.box(`k${i}_${j}`, x0 + (j + b / 2) * c, y0 + (i + b / 2) * c, b * c - 6, b * c - 6, { r: 8, t: st.rg ? (b === 1 ? lo : `${lo}–${lo + b * b - 1}`) : "", size: Math.min(18, b * c * .22), bold: true, ...look(st.rg ? co(lo) + "~" : "") }); }
    if (st.ar && S > 1) { const A = [[.75, .25], [.75, .75], [.25, .75], [.25, .25]].map(([a, z]) => [x0 + a * w, y0 + z * w]); for (let i = 0; i < 3; i++) { const [a, z] = A[i], [e, f] = A[i + 1], dx = Math.sign(e - a), dy = Math.sign(f - z), p = w * .16; g.line("ar" + i, a + dx * p, z + dy * p, e - dx * p, f - dy * p, { c: "g3", w: 4, arrow: true, layer: 2 }); } }
    y = y0 + w + 8; note("n", st.ar ? ["mũi tên: từ nhỏ tới lớn", "arrows: from small to large"] : ["mỗi màu một góc phần tư", "one color per quarter"], { size: 13 }); } if (st.done) ans(["xong", "done"]);
    g.text("floor", 0, y, "");
  },
};
