const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1391, Check if There is a Valid Path in a Grid. Two neighboring cells are joined only if both streets open toward each other. With the sides numbered 0 to 3, the opposite of d is d xor 1, and the rest is an ordinary search. Viewers play, pause, step or scrub, switch language, change speed and try random small street grids.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 3, 1, 3], [4, 5, 4, 3], [6, 1, 5, 2]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[2, 4, 3], [6, 5, 2]]] },
    ex1: { name: ["Đường không khớp nhau", "Streets that do not meet"], input: [[[1, 2, 1], [1, 2, 1]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(1, 3), n = r(2, 4), G = arr(m, () => arr(n, () => r(1, 6))), S = [1, 1, 1, 3]; if (r(0, 1)) for (let j = 0; j < n; j++) G[0][j] = j === n - 1 && m > 1 ? 3 : 1; if (m > 1 && r(0, 1)) for (let i = 1; i < m; i++) G[i][n - 1] = 2; return [G];
  },
  code: [
    ["bảng: loại đường → hai hướng nó mở ra     (0 trái, 1 phải, 2 lên, 3 xuống)", "table: street type → the two sides it opens     (0 left, 1 right, 2 up, 3 down)"],
    ["bắt đầu từ ô góc trên trái,     đánh dấu đã tới", "start at the top-left cell,     mark it reached"],
    ["với mỗi ô lấy ra,     mỗi hướng d nó mở:", "for each cell taken,     each side d it opens:"],
    ["    ô kề còn trong lưới, chưa tới, VÀ mở về hướng ngược lại (d xor 1):     đi sang", "    the neighbor is inside, not reached, AND opens back (d xor 1):     go there"],
    ["trả về: đã tới ô góc dưới phải chưa?", "return whether the bottom-right cell was reached"],
  ],

  record([Gr]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = Gr.length, n = Gr[0].length, DR = [0, 0, -1, 1], DC = [-1, 1, 0, 0], O = [[], [0, 1], [2, 3], [0, 3], [1, 3], [0, 2], [1, 2]], hv = ["sang trái", "sang phải", "lên trên", "xuống dưới"], he = ["left", "right", "up", "down"], sm = m * n <= 24 && n <= 7, seen = new Set([0]), par = {}, q = [0], log = []; let answer = false; while (q.length) { const z = q.pop(), r = Math.floor(z / n), c = z % n; const L = { z, go: [], no: [] }; if (z === m * n - 1) { answer = true; if (log.length < 40) log.push(L); break; } for (const d of O[Gr[r][c]]) { const a = r + DR[d], b = c + DC[d]; if (a < 0 || b < 0 || a >= m || b >= n) { L.no.push([d, 0]); continue; } const w = a * n + b; if (seen.has(w)) continue; if (!O[Gr[a][b]].includes(d ^ 1)) { L.no.push([d, 1, w]); continue; } seen.add(w); par[w] = z; q.push(w); L.go.push([d, w]); } if (log.length < 40) log.push(L); } const path = []; if (answer) for (let z = m * n - 1; z != null; z = par[z]) path.unshift(z); let mis = null; if (sm) for (let z = 0; z < m * n && !mis; z++) for (const d of O[Gr[Math.floor(z / n)][z % n]]) { const a = Math.floor(z / n) + DR[d], b = (z % n) + DC[d]; if (a < 0 || b < 0 || a >= m || b >= n) continue; if (!O[Gr[a][b]].includes(d ^ 1)) { mis = [z, a * n + b, d]; break; } } const at = (z) => `(${Math.floor(z / n)}, ${z % n})`;
    push(0, ["Có đi theo đường tới góc dưới phải được không?", "Can the streets take us to the bottom-right?"], ["Mỗi ô là một đoạn đường nối <b>hai cạnh</b> của ô. Không được xoay. Xuất phát ở ô trên cùng bên trái.", "Each cell holds a street joining <b>two of its sides</b>. Streets cannot be turned. We start at the top-left."], { ss: [] });
    push(0, answer ? ["Được", "Yes"] : ["Không được", "No"], answer ? [`Đường đi qua ${num(path.length)} ô.`, `The route passes ${numE(path.length)} cell${es(path.length)}.`] : ["Đường bị đứt trước khi tới nơi.", "The street breaks off before the goal."], { ss: [], pa: sm ? path : [] });
    push(1, ["Ô này mở sang đó thì đi được?", "It opens that way, so we can go?"], mis ? [`Ô ${at(mis[0])} mở ${hv[mis[2]]}, nhưng ô ${at(mis[1])} <b>không mở lại về phía nó</b>. Hai đoạn đường không thông nhau.`, `Cell ${at(mis[0])} opens ${he[mis[2]]}, but cell ${at(mis[1])} <b>does not open back</b>. The two streets do not meet.`] : ["Chưa đủ: ô bên kia cũng phải <b>mở lại về phía mình</b>.", "Not enough: the other cell must also <b>open back toward us</b>."], { ss: [], ms: mis });
    push(2, ["Hai ô thông nhau khi cả hai mở về phía nhau", "Two cells connect when both open to each other"], ["Đánh số hướng: 0 trái, 1 phải, 2 lên, 3 xuống. Hướng ngược của d là <b>d xor 1</b>. Còn lại là đi tìm như bình thường.", "Number the sides: 0 left, 1 right, 2 up, 3 down. The opposite of d is <b>d xor 1</b>. The rest is an ordinary search."], { ss: [0], lines: [0, 1] });
    if (sm) { const cur = [0]; log.forEach((l) => { const goal = l.z === m * n - 1; l.go.forEach((x) => cur.push(x[1])); const pv = l.go.map((x) => `đi ${hv[x[0]]}`).concat(l.no.map((x) => (x[1] ? `${hv[x[0]]} thì ô kia không mở lại` : `${hv[x[0]]} là ra ngoài lưới`))).join("; "), pe = l.go.map((x) => `go ${he[x[0]]}`).concat(l.no.map((x) => (x[1] ? `${he[x[0]]}: that cell does not open back` : `${he[x[0]]}: outside the grid`))).join("; "); push(2, goal ? [`Tới ô ${at(l.z)}: đích`, `Cell ${at(l.z)}: the goal`] : l.go.length ? [`Ô ${at(l.z)}`, `Cell ${at(l.z)}`] : [`Ô ${at(l.z)}: hết lối`, `Cell ${at(l.z)}: dead end`], goal ? ["Đã tới góc dưới phải.", "The bottom-right corner is reached."] : pv ? [pv[0].toUpperCase() + pv.slice(1) + ".", pe[0].toUpperCase() + pe.slice(1) + "."] : ["Không còn hướng mới nào.", "No new direction left."], { ss: [...cur], z: l.z, lines: goal ? [4] : [2, 3] }); }); } else push(2, ["Lan dần từ góc trên trái", "Spread from the top-left"], ["Mỗi ô thăm nhiều nhất một lần.", "Each cell is visited at most once."], { ss: [], lines: [2, 3] });
    end(answer ? ["<b>Được</b>.", "<b>Yes</b>."] : [`<b>Không được</b>: chỉ tới được ${num(seen.size)} ô.`, `<b>No</b>: only ${numE(seen.size)} cell${es(seen.size)} can be reached.`], ["Mỗi ô thăm nhiều nhất một lần: <b>O(m · n)</b>.", "Each cell visited at most once: <b>O(m · n)</b>."], ["Nối hai thứ với nhau? Kiểm tra <b>từ cả hai phía</b>.", "Joining two things? Check <b>from both sides</b>."], { ss: sm ? [...seen] : [], pa: sm ? path : [], lines: [4] });
    return { answer, steps, Gr: sm ? Gr : [], m, n, sm, answer };
  },

  draw(st, g, { Gr, m, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(lưới quá lớn để vẽ)", "(grid too large to draw)"]); else { const DR = [0, 0, -1, 1], DC = [-1, 1, 0, 0], O = [[], [0, 1], [2, 3], [0, 3], [1, 3], [0, 2], [1, 2]], u = Math.min(62, (W - 14) / n, 230 / m), x0 = W / 2 - (n * u) / 2, y0 = y + 4, X = (z) => x0 + ((z % n) + 0.5) * u, Y = (z) => y0 + (Math.floor(z / n) + 0.5) * u, pa = st.pa || [], bad = !answer && st.done; for (let z = 0; z < m * n; z++) { const on = st.z === z, rd = st.ss.includes(z), ip = pa.includes(z), mm = st.ms && (st.ms[0] === z || st.ms[1] === z), c = mm ? "red" : ip ? "g2" : on ? "g1" : rd ? "g0" : "soft", t = Gr[Math.floor(z / n)][z % n]; g.box("b" + z, X(z), Y(z), u - 4, u - 4, { t: "", r: 6, c: mm || ip || on || rd ? c : "line", fill: mm || ip || on || rd ? "tint" : "pane", on, dash: z === m * n - 1 && !ip && !rd, edge: z === m * n - 1 ? "g2" : undefined }); O[t].forEach((d, k) => g.line("r" + z + "_" + k, X(z), Y(z), X(z) + DC[d] * (u / 2 - 2), Y(z) + DR[d] * (u / 2 - 2), { c, w: 7, layer: 2 })); g.box("j" + z, X(z), Y(z), 7, 7, { t: "", r: 3.5, c, fill: "solid", layer: 2 }); } y = y0 + m * u + 8; }
    if (st.done) ans(answer ? ["được", "true"] : ["không được", "false"]);
    g.text("floor", 0, y, "");
  },
};
