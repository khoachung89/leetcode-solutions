const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2682, Find the Losers of the Circular Game. Simulate the ball. Pass number i moves it i times k seats around the circle, and a table of who has held it stops the game at the first repeat. Every pass before that reaches a new friend, so there are at most n passes. Viewers play, pause, step or scrub, switch language, change speed and try random circles and step sizes.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [7, 2] },
    ex1: { name: ["Bóng về ngay người 1", "Straight back to friend 1"], input: [4, 4] },
    ex2: { name: ["Không ai thua", "Nobody loses"], input: [2, 1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(3, 11); return [n, r(1, n)];
  },
  code: [
    "got = [False] * n",
    "pos, step = 0, 1",
    "while not got[pos]:",
    "    got[pos] = True",
    "    pos = (pos + step * k) % n",
    "    step += 1",
    "return [i + 1 for i in range(n) if not got[i]]",
  ],

  record([n, k]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const H = [], S = []; let p = 0, i = 1; while (!H.includes(p)) { H.push(p); const to = (p + i * k) % n; S.push({ p, to, i, H: [...H], rep: H.includes(to) }); p = to; i++; }
    const answer = Array.from({ length: n }, (_, q) => q + 1).filter((q) => !H.includes(q - 1)), last = S.at(-1).to;
    { const seen = new Set(); let t = 0; while (!seen.has(t * (t + 1) / 2 * k % n)) { seen.add(t * (t + 1) / 2 * k % n); t++; } if (seen.size !== n - answer.length) throw new Error("the closed form visits other friends"); }
    const fix = [0]; for (let q = k % n; q !== 0; q = (q + k) % n) fix.push(q); const fl = Array.from({ length: n }, (_, q) => q + 1).filter((q) => !fix.includes(q - 1)), ls = (a, w) => (a.length ? a.length > 1 ? a.slice(0, -1).join(", ") + w + a.at(-1) : String(a[0]) : ""), la = [ls(answer, " và "), ls(answer, " and ")], st1 = (x) => `${x} seat${es(x)}`, same = String(fl) === String(answer);
    push(0, ["Trò chơi chuyền bóng", "A game of passing the ball"], [`${n} người ngồi thành vòng tròn, người 1 cầm bóng trước. Lần chuyền thứ i, bóng đi <b>i × ${k}</b> ghế theo chiều kim đồng hồ.`, `${n} friends sit in a circle and friend 1 starts with the ball. Pass number i moves it <b>i × ${k}</b> seats clockwise.`], { H: [], p: 0 });
    push(0, answer.length ? [`Người thua: ${la[0]}`, `The loser${es(answer.length)}: ${la[1]}`] : ["Không ai thua", "Nobody loses"], [`Trò chơi dừng khi có người nhận bóng <b>lần thứ hai</b>. Ai chưa từng cầm bóng là thua.`, `The game stops when someone gets the ball <b>a second time</b>. Whoever never held it loses.`], { H, fin: 1 });
    push(1, ["Bẫy: lần nào cũng đi k ghế", "The trap: k seats every time"], [`Đi đều ${k} ghế thì ${fl.length ? `người thua là ${ls(fl, " và ")}` : "không ai thua"}${same ? ", ở đây trùng kết quả chỉ nhờ may" : ": sai"}. Bước chuyền phải <b>dài dần</b>: ${k}, ${2 * k}, ${3 * k}…`, `With a steady ${st1(k)}, ${fl.length ? `the loser${es(fl.length)} would be ${ls(fl, " and ")}` : "nobody would lose"}${same ? ", which matches here only by luck" : ": wrong"}. The passes must <b>grow</b>: ${k}, ${2 * k}, ${3 * k}…`], { H: fix, bad: 1 });
    push(1, ["Mô phỏng có lâu không?", "Can the game last long?"], [`Khi chưa dừng, mỗi lần chuyền tới một người <b>mới</b>. Chỉ có ${n} người, nên nhiều nhất ${n} lần là phải dừng.`, `Until it stops, each pass reaches a <b>new</b> friend. There are only ${n}, so it ends within ${n} pass${n === 1 ? "" : "es"}.`], { H: [], p: 0 });
    push(2, ["Người 1 cầm bóng", "Friend 1 holds the ball"], ["Đánh dấu người 1. Vòng tròn tính bằng <b>chia lấy dư cho n</b>.", "Mark friend 1. The circle is handled by the <b>remainder modulo n</b>."], { H: [0], p: 0, lines: [0, 1, 2, 3] });
    S.forEach((s, j) => push(2, [`Lần ${s.i}: đi ${s.i * k} ghế tới người ${s.to + 1}`, `Pass ${s.i}: ${st1(s.i * k)}, to friend ${s.to + 1}`], s.rep ? [`Từ người ${s.p + 1}. Người ${s.to + 1} <b>đã cầm bóng rồi</b>: dừng trò chơi.`, `From friend ${s.p + 1}. Friend ${s.to + 1} <b>has held it before</b>: the game stops.`] : [`Từ người ${s.p + 1}. Người ${s.to + 1} chưa cầm bóng lần nào: đánh dấu.`, `From friend ${s.p + 1}. Friend ${s.to + 1} has not held it yet: mark it.`], { H: s.rep ? s.H : [...s.H, s.to], p: s.to, rep: s.rep ? 1 : 0, m: j, lines: s.rep ? [4, 5, 2] : [4, 5, 2, 3] }));
    push(2, ["Ai chưa có dấu?", "Who has no mark?"], answer.length ? [`Còn ${la[0]} chưa từng cầm bóng.`, `${la[1]} never held the ball.`] : ["Mọi người đều đã cầm bóng, danh sách rỗng.", "Everyone has held the ball, so the list is empty."], { H, fin: 1, lines: [6] });
    end([answer.length ? `Người thua: <b>${la[0]}</b>.` : "Không ai thua: <b>danh sách rỗng</b>.", answer.length ? `The loser${es(answer.length)}: <b>${la[1]}</b>.` : "Nobody loses: <b>an empty list</b>."], ["Nhiều nhất n lần chuyền: <b>O(n)</b> thời gian và bộ nhớ.", "At most n passes: <b>O(n)</b> time and memory."], ["Đi vòng tròn thì dùng <b>chia lấy dư</b>. Dừng khi gặp lại thì dùng <b>mảng đánh dấu</b>.", "For moving around a circle use <b>the remainder</b>. For stopping at a repeat use <b>an array of marks</b>."], { H, fin: 1 });
    return { answer, steps, n, S };
  },

  draw(st, g, { n, S, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ring = (k, list, f = () => "", o = {}) => { const n = list.length, R = o.R || 84, r = o.r || Math.min(18, Math.PI * R / n * .82), cy = y + R + r + 4, at = (i, q = R) => { const a = -Math.PI / 2 + (i + .5 * (o.half || 0)) * 2 * Math.PI / n; return [(o.x || W / 2) + Math.cos(a) * q, cy + Math.sin(a) * q]; }; list.forEach((v, i) => { const [a, b] = at(i); g.box(k + i, a, b, 2 * r, 2 * r, { t: v, size: Math.min(16, sizeOf([v], 2 * r - 6, 16)), bold: true, r, ...look(f(v, i)) }); }); y = cy + R + r + 8; return { at, cy, r, R }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const R = ring("r", Array.from({ length: n }, (_, i) => i + 1), (v, i) => (st.fin ? (st.H.includes(i) ? "g0" : "g2#") : i === st.p ? (st.rep ? "red#" : "g1#") : st.H.includes(i) ? "g0" : "line"), { R: 86, r: Math.min(20, 86 * Math.PI / n * .8) });
    const arrow = (k, a, b, c, w, bend = 0) => { if (a === b) return; const [x1, y1] = R.at(a), [x2, y2] = R.at(b), d = Math.hypot(x2 - x1, y2 - y1), q = R.r + 4; g.line(k, x1 + (x2 - x1) / d * q, y1 + (y2 - y1) / d * q, x2 - (x2 - x1) / d * q, y2 - (y2 - y1) / d * q, { c, w, bend, arrow: true }); };
    if (st.m !== undefined) for (let j = 0; j <= st.m; j++) arrow("m" + j, S[j].p, S[j].to, j === st.m ? (st.rep ? "red" : "g1") : "soft", j === st.m ? 3.4 : 1.6, S.slice(0, j).some((q) => q.p === S[j].to && q.to === S[j].p) ? 26 : 0);
    y += 6;
    if (st.fin) note("k", [answer.length ? "ô tô đặc: chưa từng cầm bóng" : "ai cũng đã cầm bóng", answer.length ? "solid: never held the ball" : "everyone has held the ball"], { size: 13.5 }); else note("k", st.bad ? ["viền xanh: người được cầm bóng nếu bước không đổi", "blue: who would hold the ball with steady passes"] : st.rep ? ["đỏ: nhận bóng lần thứ hai, xanh dương: đã cầm", "red: gets the ball a second time, blue: held it before"] : ["cam: đang cầm bóng, xanh dương: đã cầm", "orange: has the ball now, blue: held it before"], { size: 13.5 });
    if (st.done) ans("[" + answer.join(", ") + "]");
    g.text("floor", 0, y, "");
  },
};
