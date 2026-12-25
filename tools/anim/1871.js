const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1871, Jump Game VII. Ask where cell i can be reached from. The answer is a fixed-size stretch behind it, so one count of the reachable cells in that sliding window is enough. Viewers play, pause, step or scrub, switch language, change speed and try random short binary strings and jump ranges.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["0110001110", 2, 4] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["011010", 2, 3] },
    ex1: { name: ["Không tới được", "Out of reach"], input: ["01101110", 2, 3] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(2, 11), a = r(1, n - 1), s = "0" + arr(n - 1, () => (r(0, 9) < 5 ? "0" : "1")).join(""); return [s, a, Math.min(n - 1, a + r(0, 3))];
  },
  code: [
    ["tới[0] = đúng,     đếm = 0", "reach[0] = true,     count = 0"],
    ["với i = 1, 2, …, n − 1:", "for i = 1, 2, …, n − 1:"],
    ["    tới[i − gần]:     đếm + 1          (ô mới vào cửa sổ)", "    reach[i − min]:     count + 1          (enters the window)"],
    ["    tới[i − xa − 1]:     đếm − 1          (ô vừa ra)", "    reach[i − max − 1]:     count − 1          (leaves it)"],
    ["    tới[i] = ô i là 0 và đếm > 0", "    reach[i] = cell i is 0 and count > 0"],
    ["trả về tới[n − 1]", "return reach[n − 1]"],
  ],

  record([s, a, b]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, R = Array(n).fill(false), F = Array(n).fill(-1), T = []; R[0] = true; let c = 0; for (let i = 1; i < n; i++) { if (i - a >= 0 && R[i - a]) c++; if (i - b - 1 >= 0 && R[i - b - 1]) c--; R[i] = s[i] === "0" && c > 0; if (R[i] && n <= 12) for (let j = i - a; j >= Math.max(0, i - b); j--) if (R[j]) { F[i] = j; break; } if (n <= 12) T.push({ i, c, ok: R[i], z: s[i] === "0", lo: Math.max(0, i - b), hi: i - a }); } const answer = R[n - 1], sm = n <= 12, P = []; if (sm && answer) { let x = n - 1; while (x >= 0) { P.unshift(x); x = F[x]; } } const G = [0]; if (sm) for (;;) { const x = G[G.length - 1]; let y = -1; for (let j = Math.min(n - 1, x + b); j >= x + a; j--) if (s[j] === "0") { y = j; break; } if (y < 0 || x === n - 1) break; G.push(y); } const stuck = sm && answer && G[G.length - 1] !== n - 1;
    push(0, ["Nhảy tới ô cuối được không?", "Can we jump to the last cell?"], [`Bắt đầu ở ô 0. Mỗi lần nhảy tới <b>${num(a)}${a === b ? "" : ` đến ${num(b)}`}</b> ô về phía trước, và chỉ được đáp xuống ô <b>0</b>.`, `Start at cell 0. Each jump goes <b>${numE(a)}${a === b ? "" : ` to ${numE(b)}`}</b> cell${es(b)} forward and may land only on a <b>0</b>.`], { k: 0 });
    push(0, answer ? ["Tới được", "Yes, it is reachable"] : ["Không tới được", "No, it is out of reach"], answer ? [sm ? `Một đường đi: ${P.join(" → ")}.` : "Có một đường đi.", sm ? `One way: ${P.join(" → ")}.` : "There is a way."] : ["Không đường nào chạm ô cuối.", "No path lands on the last cell."], { k: n, P });
    push(1, ["Lần nào cũng nhảy xa nhất?", "Always jump as far as possible?"], stuck ? [`Kẹt ở ô <b>${G[G.length - 1]}</b>, dù vẫn có đường khác. Còn thử mọi bước từ mọi ô thì có thể tới <b>10¹⁰</b> lần.`, `Stuck at cell <b>${G[G.length - 1]}</b>, though another way exists. And trying every jump from every cell may take <b>10¹⁰</b> steps.`] : ["Nhảy xa nhất có thể đưa vào <b>chỗ kẹt</b>. Còn thử mọi bước từ mọi ô thì có thể tới <b>10¹⁰</b> lần.", "The farthest jump may lead to <b>a dead end</b>. And trying every jump from every cell may take <b>10¹⁰</b> steps."], { k: 0, P: stuck ? G : [], bad: true });
    push(2, ["Hỏi ngược: tới ô i từ đâu?", "Turn it round: reach cell i from where?"], [`Từ một ô tới được trong đoạn <b>i − ${num(b)} đến i − ${num(a)}</b>. Khi i tăng 1, đoạn này cũng trượt 1 ô.`, `From a reachable cell in the stretch <b>i − ${numE(b)} to i − ${numE(a)}</b>. When i grows by 1, the stretch slides by 1.`], { k: 1, lines: [0] });
    if (sm) T.forEach((t) => push(2, t.ok ? [`Ô ${t.i}: tới được`, `Cell ${t.i}: reachable`] : [`Ô ${t.i}: không`, `Cell ${t.i}: no`], !t.z ? ["Ô này là 1, không được đáp xuống.", "This cell is a 1; landing is not allowed."] : t.hi < 0 ? ["Quá gần điểm xuất phát.", "Too close to the start."] : [`Trong cửa sổ có <b>${t.c}</b> ô tới được${t.c ? "" : ", nên không nhảy tới được"}.`, `The window holds <b>${t.c}</b> reachable cell${es(t.c)}${t.c ? "" : ", so there is no way here"}.`], { k: t.i + 1, i: t.i, w: t.hi >= 0 ? [t.lo, t.hi] : null, c: t.c, lines: [1, 2, 3, 4] })); else push(2, ["Trượt cửa sổ qua từng ô", "Slide the window cell by cell"], ["Chỉ giữ một biến đếm.", "Just one counter."], { k: n, lines: [1, 2, 3, 4] });
    end(answer ? ["Tới được ô cuối: <b>đúng</b>.", "The last cell is reachable: <b>true</b>."] : ["Không tới được ô cuối: <b>sai</b>.", "The last cell is out of reach: <b>false</b>."], ["Mỗi ô vào và ra cửa sổ một lần: <b>O(n)</b>.", "Each cell enters and leaves the window once: <b>O(n)</b>."], ["“Từ đây đi được tới đâu” quá nhiều? Hỏi <b>“tới đây được từ đâu”</b>.", "“Where can I go from here” too costly? Ask <b>“where can this be reached from”</b>."], { k: n, P, lines: [5] });
    return { answer, steps, s: sm ? s : "", R: sm ? R : [], n, sm, answer };
  },

  draw(st, g, { s, R, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { const u = Math.min(38, (W - 12) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * u, yc = y + 66; [...s].forEach((c, i) => { const ok = R[i] && i < st.k, now = st.i === i, b0 = st.bad && st.P && st.P.includes(i); g.box("s" + i, X(i), yc, u - 5, 34, { t: c, size: 17, bold: c === "0", r: 6, c: b0 ? "red" : now ? (ok ? "g2" : "g1") : ok ? "g2" : c === "1" ? "soft" : "g0", fill: ok || b0 ? "tint" : c === "1" ? "tint" : "pane", on: now }); g.text("i" + i, X(i), yc + 27, String(i), { size: 13, bold: now, c: now ? "ink" : "soft" }); }); if (st.P) for (let q = 1; q < st.P.length; q++) g.line("p" + q, X(st.P[q - 1]), yc - 18, X(st.P[q]), yc - 18, { c: st.bad ? "red" : "g2", w: 2.4, bend: Math.min(38, 14 + (st.P[q] - st.P[q - 1]) * 5), arrow: true }); y = yc + 40; if (st.w) { const [a, b] = st.w; g.box("w", (X(a) + X(b)) / 2, yc + 4, (b - a + 1) * u + 1, 66, { t: "", r: 8, c: "g3", fill: "none", on: true, layer: 0 }); g.line("wa", X(b), yc - 32, X(st.i), yc - 20, { c: "g3", w: 2, arrow: true, dash: true }); } if (st.c != null) chips("c", [[`trong cửa sổ: ${st.c}`, `in the window: ${st.c}`]], () => (st.c ? "g2" : "red"), { size: 14, h: 27 }); }
    if (st.done) ans(answer ? ["tới được", "true"] : ["không tới được", "false"]);
    g.text("floor", 0, y, "");
  },
};
