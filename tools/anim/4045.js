const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4045, Count Robot Groups. Robots drive right at their own speeds and merge into the group ahead when they come close enough. Drawn as lines of position against time, each robot from right to left asks who leads ahead of it, using a stack of leaders. Viewers play, pause, step or scrub, switch language, change speed and try random robots.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 4, 7, 12, 15], [6, 3, 2, 4, 3], 1] },
    ex1: { name: ["Nhập ngay từ đầu", "Close from the start"], input: [[2, 5, 12], [4, 2, 3], 3] },
    ex2: { name: ["Không ai đuổi kịp", "Nobody catches up"], input: [[1, 5, 9], [1, 2, 3], 1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    let p = 0; const n = r(3, 5); return [arr(n, () => (p += r(2, 5))), arr(n, () => r(1, 6)), r(1, 2)];
  },
  code: [
    ["xét robot từ phải sang trái, ngăn = các robot dẫn đầu phía trước", "go through robots from right to left, stack = leaders ahead"],
    ["với robot i:", "for robot i:"],
    ["    j = đỉnh ngăn, j dẫn đầu tới lúc T[j]", "    j = top of the stack, leading until T[j]"],
    ["    đã đủ gần, hoặc i đuổi kịp j trước lúc T[j]: T[i] = lúc đó, xong", "    close enough already, or i reaches j before T[j]: T[i] = that time, done"],
    ["    không kịp: j biến mất trước, bỏ j, xét robot kế trong ngăn", "    too late: j is gone first, pop it, try the next leader"],
    ["    hết ngăn: T[i] = ∞, i dẫn đầu một nhóm", "    stack empty: T[i] = ∞, i leads a group"],
    ["return số robot có T = ∞", "return number of robots with T = ∞"],
  ],

  record([P, V, d]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = P.length, T = Array(n).fill(null), le = (a, b) => b === null || (a !== null && a[0] * b[1] <= b[0] * a[1]), val = (t) => (t === null ? Infinity : Number(t[0]) / Number(t[1])), B = (x) => BigInt(x), log = [], who = Array(n).fill(-1); let st = [];
    for (let i = n - 1; i >= 0; i--) { let s = [0n, 1n], hit = null; const tr = []; while (st.length) { const j = st.at(-1), e = T[j], g0 = B(P[j]) - B(P[i]) - B(d), dv = B(V[j]) - B(V[i]); if (g0 * s[1] + dv * s[0] <= 0n) hit = s; else if (dv < 0n && le([g0, -dv], e)) hit = [g0, -dv]; if (hit) { who[i] = j; if (e !== null && le(e, hit)) st.pop(); break; } if (n < 12) tr.push(j); st.pop(); s = e; if (s === null) break; } T[i] = hit; if (!hit) st = []; st.push(i); if (n < 12) log.push({ i, t: val(hit), j: who[i], gone: tr, S: [...st] }); }
    const answer = T.filter((t) => t === null).length, tt = T.map(val), two = (x) => String(+x.toFixed(2)), dot = (x) => two(x).replace(".", ","), lead = tt.map((t, i) => (t === Infinity ? i : -1)).filter((i) => i >= 0);
    push(0, ["Robot chạy sang phải", "Robots driving right"], [`Mỗi đường là một robot: đi xuống là thời gian trôi, đi ngang là vị trí. Cách nhau không quá <b>${num(d)}</b> thì nhập nhóm, và nhóm chạy theo <b>robot ngoài cùng bên phải</b>.`, `Each line is a robot: down is time, across is position. Within <b>${numE(d)}</b> of each other they merge, and the group follows its <b>rightmost robot</b>.`], { k: n });
    push(0, ["Cuối cùng còn mấy nhóm?", "How many groups remain?"], [`Còn <b>${answer}</b> nhóm.`, `<b>${answer}</b> group${es(answer)} remain${answer === 1 ? "s" : ""}.`], { k: n, lead: true });
    push(1, ["Chỉ so vận tốc với robot kế bên?", "Compare only with the next robot?"], ["Chưa đủ: robot kế bên có thể <b>đã nhập nhóm và biến mất</b> trước khi ta tới. Lúc đó ta phải đuổi robot dẫn đầu mới.", "Not enough: the next robot may <b>have merged and vanished</b> before we arrive. Then we are chasing a new leader."], { k: n });
    push(1, ["Mô phỏng từng lần nhập nhóm?", "Simulate every merge?"], ["Làm được, nhưng phải luôn tìm lần gặp nhau sớm nhất và xử lý nhiều lần nhập <b>cùng lúc</b>.", "Possible, but we must keep finding the earliest meeting and handle several merges <b>at once</b>."], { k: n });
    push(2, ["Bên trái không ảnh hưởng bên phải", "The left never affects the right"], ["Robot bên trái chỉ bị nuốt vào nhóm phía trước, <b>không đổi đường đi</b> của nhóm đó. Vậy xét từ phải sang trái.", "A robot on the left is only swallowed by the group ahead and <b>never changes its path</b>. So go from right to left."], { k: 0, lines: [0] });
    log.forEach((l, q) => push(2, l.t === Infinity ? [`Robot ${l.i}: dẫn đầu một nhóm`, `Robot ${l.i}: leads a group`] : [`Robot ${l.i}: nhập nhóm lúc ${dot(l.t)}`, `Robot ${l.i}: merges at ${two(l.t)}`], [`${l.gone.length && l.t < Infinity ? `Không kịp robot ${l.gone.join(", ")} (biến mất trước). ` : ""}${l.t === Infinity ? (q ? "Không đuổi kịp ai phía trước." : "Phía trước không còn ai.") : `Tới gần robot <b>${l.j}</b> lúc ${dot(l.t)}, khi nó còn dẫn đầu.`}`, `${l.gone.length && l.t < Infinity ? `Too late for robot ${l.gone.join(", ")} (gone first). ` : ""}${l.t === Infinity ? (q ? "It catches nobody ahead." : "Nobody is ahead.") : `It gets close to robot <b>${l.j}</b> at ${two(l.t)}, while that one still leads.`}`], { k: q + 1, l, lines: l.t === Infinity ? [1, ...(q ? [4] : []), 5] : [1, 2, ...(l.gone.length ? [4] : []), 3] }));
    end([`Còn <b>${num(answer)}</b> nhóm${n < 12 ? `, dẫn đầu bởi robot ${lead.join(", ")}` : ""}.`, `<b>${numE(answer)}</b> group${es(answer)}${n < 12 ? `, led by robot ${lead.join(", ")}` : ""}.`], ["Mỗi robot vào và ra ngăn xếp nhiều nhất một lần: <b>O(n)</b>. So sánh thời gian bằng phân số để không bị sai số.", "Each robot enters and leaves the stack at most once: <b>O(n)</b>. Times are compared as fractions to avoid rounding."], ["Tìm <b>chiều mà ảnh hưởng chỉ đi một phía</b>. Ở đây bên phải quyết định bên trái, nên xét từ phải sang.", "Find the <b>direction in which influence flows</b>. Here the right decides the left, so go right to left."], { k: n, lead: true, lines: [6] });
    return { answer, steps, P, V, tt, who, n };
  },

  draw(st, g, { P, V, tt, who, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const fin = tt.filter((t) => t < Infinity), end = Math.min(12, (fin.length ? Math.max(...fin) : 1.6) * 1.3 + .4), far = Math.max(...P.map((p, i) => p + V[i] * Math.min(end, tt[i]))), H = 190, X = (p) => 18 + (p - P[0]) / (far - P[0]) * (W - 36), top = 36, Yt = (t) => top + t / end * H, l = st.l, on = (i) => i >= n - st.k;
    P.forEach((p, i) => { const e = Math.min(end, tt[i]), cur = l && l.i === i, hue = "g" + i % 5, alive = tt[i] === Infinity; g.box("r" + i, X(p), top - 13, 22, 20, { t: i, size: 13, bold: true, r: 10, ...look(hue + (on(i) ? (cur ? "!" : "") : "-")) }); g.line("l" + i, X(p), top, X(p + V[i] * e), Yt(e), { c: hue, w: cur || (st.lead && alive) ? 5 : 2.5, dim: !on(i) }); if (on(i) && !alive) { const j = who[i], xj = P[j] + V[j] * tt[i]; g.line("m" + i, X(p + V[i] * e), Yt(e), X(xj), Yt(e), { c: "red", w: 3 }); g.box("o" + i, X(p + V[i] * e), Yt(e), 9, 9, { r: 5, c: "red", fill: "solid", layer: 2 }); } });
    y = top + H + 10; note("lg", ["ngang: vị trí, xuống: thời gian, đỏ: lúc nhập nhóm", "across: position, down: time, red: merging"]);
    if (l) { note("sn", ["ngăn xếp, đỉnh bên trái", "the stack, top on the left"]); chips("s", [...l.S].reverse().map((i) => [`robot ${i}: ${tt[i] === Infinity ? "∞" : String(+tt[i].toFixed(2)).replace(".", ",")}`, `robot ${i}: ${tt[i] === Infinity ? "∞" : +tt[i].toFixed(2)}`]), (v, q) => "g" + [...l.S].reverse()[q] % 5, { size: 14 }); }
    if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
