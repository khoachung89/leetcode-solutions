const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2027, Minimum Moves to Convert String. The leftmost X must be covered by some move, and the move that starts right at it reaches farthest. So scan from the left, jump three cells at an X and one cell at an O. Viewers play, pause, step or scrub, switch language, change speed and try random strings of 5 to 11 letters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["OXXOOXXXOX"] },
    ex1: { name: ["Chữ X đứng thưa", "Scattered X letters"], input: ["XOXOXOX"] },
    ex2: { name: ["Không có X", "No X at all"], input: ["OOOO"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(5, 11); return [arr(n, () => "XXO"[r(0, 2)]).join("")];
  },
  code: [
    ["i = 0,     bước = 0", "i = 0,     moves = 0"],
    ["khi i < n:", "while i < n:"],
    ["    nếu s[i] == \"X\":", "    if s[i] == \"X\":"],
    ["        bước += 1,     i += 3", "        moves += 1,     i += 3"],
    ["    không thì i += 1", "    else i += 1"],
    ["trả về bước", "return moves"],
  ],

  record([s]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, S = []; let answer = 0; const mv = []; for (let i = 0; i < n;) { if (s[i] === "X") { answer++; mv.push(i); S.push({ x: 1, i, to: Math.min(n, i + 3), mv: [...mv] }); i += 3; } else { let j = i; while (j < n && s[j] === "O") j++; S.push({ x: 0, i, to: j, mv: [...mv] }); i = j; } }
    const dp = [0]; for (let k = 1; k <= n; k++) dp[k] = s[k - 1] === "O" ? dp[k - 1] : 1 + dp[Math.max(0, k - 3)]; if (dp[n] !== answer) throw new Error("recorded run differs from the prefix table");
    const blocks = []; for (let i = 0; i < n; i += 3) if (s.slice(i, i + 3).includes("X")) blocks.push(i); const nb = blocks.length, xs = [...s].filter((c) => c === "X").length, none = { i: -1, to: 0, mv: [], cur: -1 };
    push(0, ["Mỗi bước biến ba ô liền nhau thành O", "One move turns three adjacent cells into O"], ["Cần <b>ít bước nhất</b> để chuỗi không còn chữ X nào. Ô đang là O thì bị phủ cũng không sao.", "Use the <b>fewest moves</b> to leave no X in the string. Covering a cell that is already O does no harm."], none);
    push(0, [`Đáp án: ${answer} bước`, `The answer: ${answer} move${es(answer)}`], answer ? [`Mỗi khung là một bước; ${answer} khung phủ hết ${xs} chữ X.`, `Each frame is one move; ${answer} frame${es(answer)} cover${answer === 1 ? "s" : ""} all ${xs} X letter${es(xs)}.`] : ["Chuỗi đã toàn O, không cần bước nào.", "The string is all O already, so no move is needed."], { ...none, mv });
    push(1, ["Cắt sẵn thành từng nhóm ba ô?", "Cut it into fixed groups of three?"], nb > answer ? [`Nhóm nào có X thì tốn một bước: hết <b>${nb}</b> bước, trong khi ${answer} là đủ. Khung cố định có thể <b>cắt đôi</b> một cụm X.`, `Every group with an X costs a move: <b>${nb}</b> moves, while ${answer} ${answer === 1 ? "is" : "are"} enough. Fixed frames can <b>cut a run</b> of X in two.`] : [`Ở đây cũng ra <b>${nb}</b>, nhưng khung cố định có thể <b>cắt đôi</b> một cụm X rồi tốn thừa bước.`, `Here that also gives <b>${nb}</b>, but fixed frames can <b>cut a run</b> of X in two and waste a move.`], { ...none, mv: blocks, bad: 1 });
    push(1, ["Nhìn chữ X đầu tiên bên trái", "Look at the leftmost X"], ["Phải có một bước phủ nó. Đặt khung <b>bắt đầu đúng tại nó</b> thì với xa nhất sang phải, không cách nào hơn.", "Some move must cover it. A frame <b>starting right at it</b> reaches farthest to the right, so nothing beats it."], none);
    for (const q of S) { const L = q.to - q.i, rng = L === 1 ? [`Ô ${q.i} là O`, `Cell ${q.i} is O`] : [`Ô ${q.i} đến ${q.to - 1} là O`, `Cells ${q.i} to ${q.to - 1} are O`], over = q.x && q.i + 3 > n, k = q.mv.length;
    push(2, q.x ? [`Ô ${q.i} là X: bước thứ ${k}`, `Cell ${q.i} is X: move ${k}`] : [`${rng[0]}: đi qua`, `${rng[1]}: walk past`], q.x ? (over ? ["Khung thò ra ngoài mép phải: chỉ việc <b>lùi khung sang trái</b>, vẫn là một bước.", "The frame sticks out on the right: just <b>slide it left</b>, it is still one move."] : [`Phủ ô ${q.i} đến ${q.i + 2}, rồi <b>nhảy 3 ô</b>.`, `Cover cells ${q.i} to ${q.i + 2}, then <b>jump 3 cells</b>.`]) : ["Không có gì để dọn, không tốn bước nào.", "Nothing to clear, so no move is spent."], { i: q.i, to: q.to, mv: q.mv, cur: q.x ? k - 1 : -1, x: q.x, g: 1, lines: q.x ? [1, 2, 3] : [1, 4] }); }
    end([`Số bước ít nhất: <b>${answer}</b>.`, `The fewest moves: <b>${answer}</b>.`], ["Mỗi ô nhìn nhiều nhất một lần: <b>O(n)</b> thời gian, O(1) bộ nhớ.", "Each cell is looked at once at most: <b>O(n)</b> time, O(1) memory."], ["Phủ các điểm bằng những khung dài bằng nhau: luôn đặt khung <b>bắt đầu tại điểm đầu tiên chưa phủ</b>.", "Covering points with frames of equal length: always <b>start a frame at the first uncovered point</b>."], { i: -1, to: n, mv, cur: -1, g: 1, lines: [5] });
    return { answer, steps, L: s.split(""), n };
  },

  draw(st, g, { L, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 6; const cov = (i) => st.mv.some((a) => i >= a && i < a + 3), R = cells("a", L.map((c, i) => (c === "X" && cov(i) && st.g ? "O" : c)), (v, i) => (st.g && i >= st.i && i < st.to && st.i >= 0 ? (st.x ? "g1#" : "soft") : cov(i) ? (st.bad ? (L[i] === "X" ? "red" : "g0") : "g2") : L[i] === "X" ? "red" : st.g && i < st.to ? "soft" : "g0"), { max: 48, h: 36 });
    st.mv.forEach((a, k) => { const b = Math.min(n, a + 3), z = R.c; g.box("m" + k, (R.X(a) + R.X(b - 1)) / 2, R.y, (b - a) * z - 1, 46, { t: "", r: 8, c: st.bad ? "red" : k === st.cur ? "g1" : "g2", fill: "none", on: true, layer: 0 }); }); y += 6;
    if (st.mv.length || st.g) { if (st.bad) note("n", [`khung cố định: ${st.mv.length} bước`, `fixed frames: ${st.mv.length} move${st.mv.length === 1 ? "" : "s"}`], { size: 15, bold: true, c: "red" }); else if (!st.done) note("n", [`số bước: ${st.mv.length}`, `moves: ${st.mv.length}`], { size: 16, bold: true, c: "g2" }); }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
