const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 911, Online Election. The leader can change only when a vote comes in. Write down the leader after every vote once, and a question about any moment is a binary search over the vote times. Viewers play, pause, step or scrub, switch language, change speed and try random a few votes and a few questions.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["TopVotedCandidate", "q", "q", "q"], [[[0, 1, 1, 0, 2, 0], [1, 3, 6, 8, 11, 15]], [4], [8], [13]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["TopVotedCandidate", "q", "q", "q", "q"], [[[0, 1, 1, 0, 0, 1, 0], [0, 5, 10, 15, 20, 25, 30]], [3], [12], [25], [15]]] },
    ex1: { name: ["Một phiếu", "A single vote"], input: [["TopVotedCandidate", "q", "q"], [[[0], [2]], [2], [100]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 7), T = []; let t = r(0, 3); for (let i = 0; i < n; i++) { T.push(t); t += r(1, 6); } const o = ["TopVotedCandidate"], a = [[arr(n, () => r(0, Math.min(3, n - 1))), T]]; for (let q = r(1, 4); q--;) { o.push("q"); a.push([r(T[0], T[n - 1] + 5)]); } return [o, a];
  },
  code: [
    ["khởi tạo:     với mỗi phiếu bầu cho p:", "start:     for each vote for p:"],
    ["    phiếu[p] += 1", "    votes[p] += 1"],
    ["    phiếu[p] ≥ phiếu của người dẫn đầu:     p dẫn đầu", "    votes[p] ≥ the leader's votes:     p leads"],
    ["    ghi lại người dẫn đầu sau phiếu này", "    write down the leader after this vote"],
    ["q(t):     tìm nhị phân phiếu cuối cùng có thời điểm ≤ t", "q(t):     binary search the last vote with time ≤ t"],
    ["    trả về người dẫn đầu đã ghi ở phiếu đó", "    return the leader written there"],
  ],

  record([ops, args]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const [P, T] = args[0], n = P.length, v = {}, B = [], S = [], answer = [null]; let ld = -1; P.forEach((p, i) => { v[p] = (v[p] || 0) + 1; const o = ld, e = ld >= 0 && ld !== p ? v[ld] : 0; const w = ld < 0 || v[p] >= v[ld]; if (w) ld = p; B.push(ld); if (n <= 9) S.push({ i, p, o, e, w, ld, c: v[p], v: { ...v } }); }); const Q = []; for (let q = 1; q < ops.length; q++) { const t = args[q][0]; let lo = 0, hi = n; while (lo < hi) { const m = (lo + hi) >> 1; if (T[m] <= t) lo = m + 1; else hi = m; } answer.push(B[lo - 1]); Q.push({ t, i: lo - 1, a: B[lo - 1] }); } const ids = [...new Set(P)].sort((a, b) => a - b), sm = n <= 9 && ids.length <= 6 && Q.length <= 6 && T[n - 1] < 100000;
    push(0, ["Ai đang dẫn đầu lúc t?", "Who leads at time t?"], ["Mỗi phiếu bầu cho một người, vào một thời điểm. <b>q(t)</b> hỏi: tính mọi phiếu tới lúc t, ai nhiều phiếu nhất? Bằng phiếu thì <b>người vừa được bầu gần nhất</b> thắng.", "Each vote is for one person at one time. <b>q(t)</b> asks: counting all votes up to t, who has the most? On a tie <b>the most recently voted</b> wins."], { k: 0 });
    push(0, Q.length <= 6 ? [`q trả về: ${Q.map((q) => q.a).join(", ")}`, `q returns: ${Q.map((q) => q.a).join(", ")}`] : [`${num(Q.length)} câu hỏi`, `${numE(Q.length)} questions`], [`${num(n)} phiếu, ${num(Q.length)} câu hỏi.`, `${numE(n)} vote${es(n)}, ${numE(Q.length)} question${es(Q.length)}.`], { k: 0 });
    push(1, ["Mỗi câu hỏi lại đếm phiếu từ đầu?", "Recount the votes for every question?"], ["5.000 phiếu và 10.000 câu hỏi là <b>50 triệu</b> lần đếm, trong khi các phiếu chẳng hề thay đổi.", "5,000 votes and 10,000 questions make <b>50 million</b> counts, though the votes never change."], { k: 0 });
    push(2, ["Ghi sẵn người dẫn đầu sau mỗi phiếu", "Write the leader down after each vote"], ["Người dẫn đầu <b>chỉ đổi khi có phiếu mới</b>, và chỉ người vừa được bầu mới vượt lên được. Dấu <b>≥</b> lo luôn trường hợp bằng phiếu.", "The leader <b>changes only when a vote comes</b>, and only the one just voted for can move up. The sign <b>≥</b> takes care of ties."], { k: 0, v: {}, lines: [0] });
    if (sm) { S.forEach((s) => push(2, [`Phiếu lúc ${num(T[s.i])} cho người ${s.p}: ${s.w ? (s.o === s.p ? "vẫn dẫn đầu" : "lên dẫn đầu") : `${s.ld} vẫn dẫn`}`, `Vote at ${numE(T[s.i])} for ${s.p}: ${s.w ? (s.o === s.p ? "still leads" : "takes the lead") : `${s.ld} still leads`}`], [s.e ? `Người ${s.p} có ${s.c}, người ${s.o} có ${s.e}${s.c === s.e ? ": bằng nhau, người mới được bầu thắng" : ""}.` : `Người ${s.p} có ${s.c} phiếu.`, s.e ? `${s.p} has ${s.c}, ${s.o} has ${s.e}${s.c === s.e ? ": a tie, the newer vote wins" : ""}.` : `${s.p} has ${s.c} vote${es(s.c)}.`], { k: s.i + 1, u: s.i, v: s.v, lines: s.w ? [1, 2, 3] : [1, 3] })); Q.forEach((q) => push(2, [`q(${num(q.t)}) → ${q.a}`, `q(${numE(q.t)}) → ${q.a}`], [`Phiếu cuối cùng không muộn hơn ${num(q.t)} là lúc <b>${num(T[q.i])}</b>. Lúc đó người <b>${q.a}</b> dẫn đầu.`, `The last vote not later than ${numE(q.t)} came at <b>${numE(T[q.i])}</b>. Then <b>${q.a}</b> was leading.`], { k: n, q: q.i, t: q.t, lines: [4, 5] })); } else push(2, ["Ghi sẵn, rồi tra", "Write down, then look up"], [`${num(n)} phiếu.`, `${numE(n)} votes.`], { k: 0, lines: [0, 1, 2, 3, 4, 5] });
    end([Q.length <= 6 ? `Các câu trả lời: <b>${Q.map((q) => q.a).join(", ")}</b>` : `Xong ${num(Q.length)} câu hỏi.`, Q.length <= 6 ? `The answers: <b>${Q.map((q) => q.a).join(", ")}</b>` : `${numE(Q.length)} questions done.`], ["Chuẩn bị O(n), mỗi câu hỏi <b>O(log n)</b>.", "Preparation O(n), each question <b>O(log n)</b>."], ["Dữ liệu không đổi mà hỏi nhiều lần? <b>Tính sẵn ở những lúc có thay đổi</b>, rồi tìm nhị phân.", "Fixed data, many questions? <b>Precompute at the moments of change</b>, then binary search."], { k: n });
    return { answer, steps, P: sm ? P : [], T: sm ? T : [], B: sm ? B : [], ids: sm ? ids : [], n, sm, tx: Q.length <= 6 ? Q.map((q) => q.a).join(", ") : "✓", answer };
  },

  draw(st, g, { P, T, B, ids, n, sm, tx }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(quá nhiều phiếu để vẽ)", "(too many votes to draw)"]); else { const K = ["g0", "g1", "g3", "g4", "red", "soft"], co = (p) => K[ids.indexOf(p)]; table("t", [T.map(String), P.map(String), B.map((p, i) => (i < st.k ? String(p) : ""))], (v, i, j) => i === 0 ? (st.q === j ? "g2!" : "") : i === 1 ? co(P[j]) + (st.u === j ? "!" : "") : v === "" ? "line" : "g2" + (st.u === j || st.q === j ? "!" : ""), { side: [["lúc", "time"], ["bầu cho", "vote for"], ["dẫn đầu", "leader"]], sw: 66, max: 46, h: 34, size: 15 }); if (st.v) chips("v", ids.map((p) => g.t(["người ", "person "]) + p + ": " + (st.v[p] || 0)), (v, i) => K[i] + (st.u != null && P[st.u] === ids[i] ? "!" : ""), { size: 13.5, h: 26 }); if (st.t != null) note("q", [`hỏi lúc ${st.t}`, `asked at ${st.t}`], { size: 14, bold: true, c: "g2" }); }
    if (st.done) ans([tx, tx]);
    g.text("floor", 0, y, "");
  },
};
