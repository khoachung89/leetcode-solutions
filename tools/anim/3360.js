const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3360, Stone Removal Game. Nobody ever chooses anything: the takes are 10, 9, 8 and so on. Just play it out and see who is stuck. Viewers play, pause, step or scrub, switch language, change speed and try random piles of 1 to 50 stones.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [35] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [12] },
    ex1: { name: ["Kẹt ngay lượt đầu", "Stuck at once"], input: [9] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(1, 50)];
  },
  code: [
    "take = 10",
    "alice_turn = True",
    "while take > 0 and n >= take:",
    "    n -= take",
    "    take -= 1",
    "    alice_turn = not alice_turn",
    "return not alice_turn",
  ],

  record([n0]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    let n = n0, take = 10, al = true; const T = [], who = (a) => (a ? "Alice" : "Bob"), S = [];
    while (take > 0 && n >= take) { n -= take; T.push(take); S.push({ take, n, al }); take--; al = !al; }
    const answer = !al; let turns = 0; while ((turns + 1) * (20 - turns) / 2 <= n0 && turns < 10) turns++; if (answer !== (turns % 2 === 1)) throw new Error("differs from the closed form");
    const free = n0 % 11 !== 0;
    push(0, ["Bốc 10, rồi 9, rồi 8…", "Take 10, then 9, then 8…"], [`Đống có ${n0} viên, Alice đi trước. Mỗi lượt phải bốc <b>ít hơn lượt trước đúng 1 viên</b>. Ai không đủ sỏi để bốc thì thua.`, `The pile has ${n0} stone${es(n0)} and Alice starts. Each turn takes <b>exactly one stone fewer</b> than the last. Whoever cannot take enough loses.`], { k: 0 });
    push(0, answer ? ["Alice thắng: true", "Alice wins: true"] : ["Alice thua: false", "Alice loses: false"], [`Sau ${T.length} lượt còn ${n} viên, tới phiên <b>${who(al)}</b> mà không bốc được nữa.`, `After ${T.length} turn${es(T.length)}, ${n} stone${es(n)} remain${n === 1 ? "s" : ""}. It is <b>${who(al)}</b>'s turn and there is no move.`], { k: T.length, stuck: al });
    push(1, ["Tính nước đi hay nhất?", "Look for the best move?"], [`Nếu được chọn bốc từ 1 đến 10 viên thì ai để lại bội số của 11 sẽ thắng. ${n0} ${free ? "không" : ""} chia hết cho 11, nên ${free ? "Alice" : "Bob"} thắng. Nhưng <b>đó là trò khác</b>${free === answer ? ", chỉ tình cờ trùng kết quả" : ": kết quả sai"}.`, `If players could choose 1 to 10 stones, leaving a multiple of 11 would win. ${n0} is ${free ? "not " : ""}one, so ${free ? "Alice" : "Bob"} would win. But <b>that is another game</b>${free === answer ? ", and it only happens to agree" : ", and its answer is wrong here"}.`], { k: 0 });
    push(1, ["Không ai được chọn gì cả", "Nobody gets to choose"], ["Số sỏi mỗi lượt đã định sẵn, nên ván chơi chỉ có <b>một diễn biến</b>. Chơi thử đúng một lần là biết.", "Every take is fixed in advance, so the game can go only <b>one way</b>. Play it once and see."], { k: 0 });
    push(2, ["Bắt đầu: Alice phải bốc 10", "Start: Alice must take 10"], [`Trong đống có ${n0} viên.`, `The pile holds ${n0} stone${es(n0)}.`], { k: 0, need: 10, al: true, lines: [0, 1] });
    S.forEach((q, i) => push(2, [`${who(q.al)} bốc ${q.take}, còn ${q.n}`, `${who(q.al)} takes ${q.take}, leaving ${q.n}`], q.take > 1 ? [`Lượt sau <b>${who(!q.al)}</b> phải bốc ${q.take - 1}.`, `Next, <b>${who(!q.al)}</b> must take ${q.take - 1}.`] : ["Lượt sau phải bốc 0 viên: hết nước đi.", "The next take would be 0: no more moves."], { k: i + 1, need: take && q.take - 1, al: !q.al, lines: [2, 3, 4, 5] }));
    push(2, [`${who(al)} cần ${take}, chỉ còn ${n}: kẹt`, `${who(al)} needs ${take}, only ${n} left: stuck`], [`<b>${who(al)}</b> thua, <b>${who(!al)}</b> thắng.`, `<b>${who(al)}</b> loses, so <b>${who(!al)}</b> wins.`], { k: T.length, need: take, al, stuck: al, lines: [2, 6] });
    end(answer ? ["Bob hết nước đi, Alice thắng: <b>true</b>.", "Bob has no move, so Alice wins: <b>true</b>."] : ["Alice hết nước đi nên thua: <b>false</b>.", "Alice has no move and loses: <b>false</b>."], ["Nhiều nhất 10 lượt: thời gian và bộ nhớ đều <b>O(1)</b>.", "At most 10 turns: <b>O(1)</b> time and memory."], ["Thấy chữ “trò chơi”, hãy hỏi trước: người chơi có <b>quyền chọn</b> không? Không thì chỉ cần <b>mô phỏng</b>.", "When you see a “game”, first ask: do players really <b>choose</b>? If not, just <b>simulate</b>."], { k: T.length, stuck: al, lines: [6] });
    return { answer, steps, n0, T };
  },

  draw(st, g, { n0, T, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const c = Math.min(30, (W - 16) / 10), own = []; T.slice(0, st.k).forEach((t, i) => { for (let q = 0; q < t; q++) own.push(i); });
    note("h", [`còn trong đống: ${n0 - own.length}`, `left in the pile: ${n0 - own.length}`], { size: 15, bold: true });
    for (let q = 0; q < n0; q++) { const o = own[q], s = o === undefined; g.box("s" + q, W / 2 + (q % 10 - 4.5) * c, y + c / 2 + 2 + Math.floor(q / 10) * c, c - 6, c - 6, { t: "", r: c / 2, c: s ? "g4" : o % 2 ? "g1" : "g0", fill: s ? "solid" : "tint", dim: s ? 0 : .55 }); }
    y += Math.ceil(n0 / 10) * c + 14;
    note("t", ["số viên phải bốc ở từng lượt", "stones to take on each turn"], { size: 13.5 });
    cells("k", [10, 9, 8, 7, 6, 5, 4, 3, 2, 1], (v, i) => (i < st.k ? (i % 2 ? "g1#" : "g0#") : i === st.k && st.stuck !== undefined ? "red!" : i === st.k && st.need ? (i % 2 ? "g1!" : "g0!") : "line"), { idx: false, max: 44, h: 32 });
    g.box("la", W / 2 - 62, y + 10, 16, 16, { t: "", c: "g0", fill: "solid", r: 4 }); g.text("lat", W / 2 - 49, y + 10, "Alice", { size: 14, a: "start", bold: true }); g.box("lb", W / 2 + 22, y + 10, 16, 16, { t: "", c: "g1", fill: "solid", r: 4 }); g.text("lbt", W / 2 + 35, y + 10, "Bob", { size: 14, a: "start", bold: true }); y += 28;
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
