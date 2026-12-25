const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4113, Game of Divisible Sums. Two players take one or two numbers from the front, and the turn passes only when the sum taken is divisible by 3. Working from the back, one number per position holds the best lead of whoever moves. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 3, 2, 6, 1, 5]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 6, 4]] },
    ex1: { name: ["Người đi trước thua", "The first player loses"], input: [[3, 3, 4, 5]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 7), () => r(1, 9))];
  },
  code: [
    ["hơn[n] = 0        # hết số", "lead[n] = 0       # no numbers left"],
    ["với i từ cuối về đầu:", "for i from the last position to the first:"],
    ["    với mỗi cách lấy 1 hoặc 2 số, tổng s, còn lại từ j:", "    for taking 1 or 2 numbers, sum s, rest starts at j:"],
    ["        s chia hết cho 3 (đổi lượt): s − hơn[j]", "        s divisible by 3 (turn passes): s − lead[j]"],
    ["        ngược lại (đi tiếp):         s + hơn[j]", "        otherwise (move again):         s + lead[j]"],
    ["    hơn[i] = cách lớn hơn", "    lead[i] = the larger option"],
    ["return hơn[0]", "return lead[0]"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, D = Array(n + 2).fill(0), O = [], f = (x) => String(x).replace("-", "−"), par = (x) => (x < 0 ? `(${f(x)})` : x); for (let i = n - 1; i >= 0; i--) { const o = []; for (let k = 1, s = 0; k <= 2 && i + k <= n; k++) { s += A[i + k - 1]; o.push({ k, s, pass: s % 3 === 0, v: s % 3 ? s + D[i + k] : s - D[i + k], j: i + k }); } const b = o.reduce((x, y) => (y.v > x.v ? y : x)); D[i] = b.v; O[i] = { o, b }; }
    const answer = D[0], who = []; let sc = [0, 0], g = 0, gs = [0, 0]; if (n < 40) { for (let i = 0, p = 0; i < n;) { const { b } = O[i]; for (let q = i; q < b.j; q++) who[q] = p; sc[p] += b.s; if (b.pass) p ^= 1; i = b.j; } for (let i = 0, p = 0; i < n;) { let s = A[i], j = i + 1; if (j < n) s += A[j++]; gs[p] += s; if (s % 3 === 0) p ^= 1; i = j; } }
    push(0, ["Lấy 1 hoặc 2 số ở đầu dãy", "Take 1 or 2 numbers from the front"], ["Tổng vừa lấy <b>chia hết cho 3</b> thì đến lượt người kia. Không thì chính người đó <b>được đi tiếp</b>.", "If the sum just taken is <b>divisible by 3</b>, the turn passes. Otherwise the same player <b>moves again</b>."], {});
    push(0, ["Người đi trước hơn bao nhiêu điểm?", "How far ahead is the first player?"], [`Cả hai đều chơi hay nhất: ${n < 40 ? `${num(sc[0])} − ${num(sc[1])} = ` : ""}<b>${num(answer)}</b>.`, `With best play by both: ${n < 40 ? `${numE(sc[0])} − ${numE(sc[1])} = ` : ""}<b>${numE(answer)}</b>.`], { who });
    push(1, ["Lúc nào cũng lấy 2 số cho nhiều?", "Always grab two?"], n < 40 && gs[0] - gs[1] !== answer ? [`Nếu cả hai cứ lấy 2 số thì hiệu là <b>${f(gs[0] - gs[1])}</b>. Nhưng có lúc nên lấy ít để <b>giữ lượt</b>: đúng là <b>${f(answer)}</b>.`, `If both always take 2, the difference is <b>${f(gs[0] - gs[1])}</b>. But sometimes taking less <b>keeps the turn</b>: it is <b>${f(answer)}</b>.`] : ["Ở đây tình cờ đúng. Nhưng có lúc lấy ít hơn lại <b>giữ được lượt</b> và lời hơn.", "It works here by luck. But taking less sometimes <b>keeps the turn</b> and pays more."], {});
    push(1, ["Thử mọi ván chơi?", "Play out every game?"], ["Mỗi lượt có 2 cách, nên số ván tăng <b>gấp đôi liên tục</b>.", "Two options per move, so the number of games <b>keeps doubling</b>."], {});
    push(2, ["Đo điểm hơn của người đang đi", "Measure the mover's lead"], ["Với phần dãy còn lại từ i, chỉ ghi một số: người <b>đang đi</b> hơn người kia nhiều nhất bao nhiêu. Không cần nhớ đó là ai.", "For the rest of the row from i, keep one number: the best lead of <b>whoever moves now</b>. No need to remember who that is."], { i: n, lines: [0] });
    for (let i = n - 1; i >= 0 && i > n - 26; i--) { const { o, b } = O[i], w = (q, L) => `${L ? "take" : "lấy"} ${q.k}: ${q.s} ${q.pass ? "−" : "+"} ${par(D[q.j])} = ${q === b ? `<b>${f(q.v)}</b>` : f(q.v)}`; push(2, [`Từ vị trí ${i}: hơn ${f(D[i])}`, `From position ${i}: lead ${f(D[i])}`], [`${o.map((q) => w(q, 0)).join("; ").replace("l", "L")}. ${b.pass ? "Tổng chia hết cho 3, đổi lượt nên <b>trừ</b>." : "Tổng không chia hết cho 3, được đi tiếp nên <b>cộng</b>."}`, `${o.map((q) => w(q, 1)).join("; ").replace("t", "T")}. ${b.pass ? "The sum is divisible by 3, the turn passes, so <b>subtract</b>." : "The sum is not divisible by 3, we move again, so <b>add</b>."}`], { i, b, o, lines: [1, 2, b.pass ? 3 : 4, 5] }); }
    end([`Hiệu điểm là <b>${num(answer)}</b>.`, `The difference is <b>${numE(answer)}</b>.`], ["Mỗi vị trí hai phép tính: <b>O(n)</b>, chỉ nhớ hai số gần nhất.", "Two calculations per position: <b>O(n)</b>, remembering only the last two values."], ["Trò chơi hai người: ghi <b>điểm hơn của người đang đi</b>. Đổi lượt thì đổi dấu, không đổi lượt thì giữ dấu.", "Two-player games: store <b>the lead of the player to move</b>. Flip the sign when the turn passes, keep it when it does not."], { who, i: 0, lines: [6] });
    return { answer, steps, A, D, n };
  },

  draw(st, g, { A, D, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const f = (x) => String(x).replace("-", "−"), run = st.i !== undefined;
    note("cap", ["dãy số", "the numbers"]); cells("a", A, (v, i) => (st.who && st.who.length ? (st.who[i] ? "g1" : "g0") : st.b ? (i < st.i ? "-" : i < st.b.j ? (st.b.pass ? "g1!" : "g2!") : "") : ""));
    if (st.who && st.who.length) note("w", ["xanh: người đi trước, cam: người đi sau", "blue: first player, orange: second player"]);
    if (run) { note("dc", ["điểm hơn của người đang đi, từ mỗi vị trí", "the mover's lead from each position"]); cells("d", [...A, 0].map((_, i) => (i >= st.i ? f(D[i]) : "")), (v, i) => (v === "" ? "-" : i === st.i ? "g3!" : st.b && !st.done && i === st.b.j ? (st.b.pass ? "g1!" : "g2!") : ""), {}); }
    if (st.o) chips("o", st.o.map((q) => [`lấy ${q.k}: tổng ${q.s}, ${q.pass ? "đổi lượt" : "đi tiếp"}`, `take ${q.k}: sum ${q.s}, ${q.pass ? "turn passes" : "move again"}`]), (v, i) => (st.o[i].k === st.b.k ? (st.b.pass ? "g1!" : "g2!") : ""), { size: 14 });
    if (st.done) ans([`đáp án ${f(answer)}`, `answer ${f(answer)}`]);
    g.text("floor", 0, y, "");
  },
};
