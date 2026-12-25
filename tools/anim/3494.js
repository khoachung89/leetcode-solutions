const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3494, Find the Minimum Amount of Time to Brew Potions. A potion never waits between wizards, so one number, its start time, fixes its whole schedule. Slide the staircase left until it touches some wizard's previous job; that wizard decides the start. Viewers play, pause, step or scrub, switch language, change speed and try random potion lines.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 1, 3], [2, 1, 3, 1]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3, 4], [1, 2]] },
    ex1: { name: ["Ai cũng như nhau", "Everyone equal"], input: [[1, 1, 1], [1, 1, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 4), () => r(1, 4)), arr(r(2, 4), () => r(1, 3))];
  },
  code: [
    ["P[i] = tổng kỹ năng của các phù thủy trước i,   xong[i] = 0", "P[i] = total skill of the wizards before i,   finish[i] = 0"],
    ["với mỗi lọ thuốc có độ khó m:", "for each potion of strength m:"],
    ["    bắt đầu = lớn nhất của xong[i] − P[i] · m trên mọi phù thủy i", "    start = largest finish[i] − P[i] · m over all wizards i"],
    ["    với mỗi i:   xong[i] = bắt đầu + P[i + 1] · m", "    for each i:   finish[i] = start + P[i + 1] · m"],
    ["đáp án = xong của phù thủy cuối", "answer = finish of the last wizard"],
  ],

  record([S, M]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = S.length, P = [0]; S.forEach((v) => P.push(P.at(-1) + v)); let F = Array(n).fill(0); const T = []; M.forEach((m, j) => { let t = 0, w = 0; F.forEach((f, i) => { if (f - P[i] * m > t) { t = f - P[i] * m; w = i; } }); const nv = j ? F[0] : 0, bad = F.map((f, i) => (nv + P[i] * m < f ? i : -1)).filter((i) => i >= 0); if (T.length < 6) T.push({ m, t, w, nv, bad, need: F[w] }); F = F.map((_, i) => t + P[i + 1] * m); }); const answer = F.at(-1), sm = n <= 5 && M.length <= 5 && answer <= 400, Z = M.length;
    push(0, [`${num(Z)} lọ thuốc đi qua ${num(n)} phù thủy`, `${numE(Z)} potion${es(Z)} pass ${numE(n)} wizard${es(n)}`], ["Thời gian mỗi việc = <b>kỹ năng × độ khó</b>. Xong là chuyền ngay, <b>không được chờ</b> giữa chừng.", "Each job takes <b>skill × strength</b>. A potion moves on at once, with <b>no waiting</b> in between."], { k: 1 });
    push(0, [`Xong hết sớm nhất lúc ${num(answer)}`, `All done by ${numE(answer)} at best`], ["Mỗi màu là <b>một lọ thuốc</b>, đi xuống như bậc thang.", "Each color is <b>one potion</b>, stepping down like stairs."], { k: Z });
    push(1, ["Người đầu rảnh là bắt đầu lọ mới?", "Start as soon as the first wizard is free?"], ["Lọ mới có thể tới một người <b>vẫn đang bận</b> ở phía sau.", "It may reach someone further down who is <b>still busy</b>."], T.length > 1 && T[1].bad.length ? { k: 1, gh: 1, gt: T[1].nv, bad: T[1].bad } : { k: 1 });
    push(1, ["Dời từng chút một cho tới khi vừa?", "Nudge it bit by bit until it fits?"], ["Thời gian có thể lên tới hàng <b>trăm nghìn tỉ</b>, không dời từng đơn vị được.", "Times can reach the <b>hundreds of trillions</b>; unit steps are out."], { k: 1 });
    if (sm) T.forEach((q, j) => { if (!j) { push(2, ["Lọ 1 bắt đầu lúc 0", "Potion 1 starts at 0"], [`Độ khó ${num(q.m)}. Chưa ai bận nên nó chạy thẳng một mạch.`, `Strength ${numE(q.m)}. Nobody is busy, so it runs straight through.`], { k: 1, cur: 0, lines: [0, 1, 2, 3] }); return; } if (q.bad.length) push(2, [`Lọ ${j + 1} bắt đầu lúc ${num(q.nv)}: bị đụng`, `Potion ${j + 1} at ${numE(q.nv)}: a clash`], [`Độ khó ${num(q.m)}. Phù thủy ${q.bad.map((i) => i + 1).join(", ")} <b>chưa xong lọ trước</b>.`, `Strength ${numE(q.m)}. Wizard${es(q.bad.length)} ${q.bad.map((i) => i + 1).join(", ")} <b>not done with the last one</b>.`], { k: j, gh: j, gt: q.nv, bad: q.bad, lines: [1, 2] }); push(2, [`Lọ ${j + 1} bắt đầu lúc ${num(q.t)}`, `Potion ${j + 1} starts at ${numE(q.t)}`], [`Phù thủy ${q.w + 1} quyết định: ${num(q.need)} − ${num(P[q.w])} · ${num(q.m)} = <b>${num(q.t)}</b>, lớn nhất trong mọi người.`, `Wizard ${q.w + 1} decides: ${numE(q.need)} − ${numE(P[q.w])} · ${numE(q.m)} = <b>${numE(q.t)}</b>, the largest of all.`], { k: j + 1, cur: j, wz: q.w, lines: [2, 3] }); }); else push(2, ["Mỗi lọ tính một lần giờ bắt đầu", "One start time per potion"], ["Lấy số lớn nhất của <b>xong[i] − P[i] · m</b>, rồi cập nhật giờ xong.", "Take the largest <b>finish[i] − P[i] · m</b>, then update the finish times."], { lines: [2, 3] });
    end([`Lọ cuối xong lúc <b>${num(answer)}</b>.`, `The last potion is done at <b>${numE(answer)}</b>.`], ["Mỗi lọ xét mọi phù thủy hai lần: <b>O(n · m)</b>.", "Each potion looks at every wizard twice: <b>O(n · m)</b>."], ["Lịch trình <b>bị khóa cứng</b>? Tìm một con số quyết định tất cả.", "A schedule that is <b>rigid</b>? Find the one number that decides it all."], { k: Z, lines: [4] });
    return { answer, steps, S, M, P, T, sm };
  },

  draw(st, g, { S, M, P, T, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(thời gian quá dài để vẽ)", "(times too long to draw)"]); else { const n = S.length, co = ["g0", "g1", "g2", "g3", "g4"], x0 = 80, u = (W - x0 - 34) / answer, X = (t) => x0 + t * u, rh = 38, y0 = y + 6, Y = (i) => y0 + 16 + i * rh, bx = (key, j, i, t, lk) => { const a = X(t + P[i] * M[j]), e = X(t + P[i + 1] * M[j]), w = Math.max(2, e - a - 1.5); g.box(key, (a + e) / 2, Y(i), w, 28, { t: w > 13 && st.gh == null ? j + 1 : "", size: 15, bold: true, r: Math.min(5, w / 3), ...look(lk) }); };
    S.forEach((s, i) => { g.text("w" + i, x0 - 8, Y(i), [`người ${i + 1} ×${s}`, `wiz. ${i + 1} ×${s}`], { size: 13, a: "end", bold: st.wz === i || (st.bad || []).includes(i), c: (st.bad || []).includes(i) ? "red" : st.wz === i ? "ink" : undefined }); g.line("r" + i, x0, Y(i) + rh / 2, X(answer) + 2, Y(i) + rh / 2, { c: "line", w: 1 }); });
    for (let j = 0; j < st.k; j++) for (let i = 0; i < n; i++) bx(`b${j}_${i}`, j, i, T[j].t, co[j % 5] + (st.cur === j ? "!" : ""));
    if (st.gh != null) for (let i = 0; i < n; i++) bx("g" + i, st.gh, i, st.gt, (st.bad.includes(i) ? "red" : co[st.gh % 5]) + "~!");
    const yb = Y(n - 1) + rh / 2 + 12, j = st.gh ?? st.cur ?? st.k - 1, t = st.gh != null ? st.gt : T[j].t; g.text("t0", X(t) + 3, yb, t, { size: 13, a: "end", bold: true }); g.text("t1", X(t + P[n] * M[j]) - 2, yb, t + P[n] * M[j], { size: 13, a: "start", bold: true }); g.line("u0", X(t), Y(0) - 16, X(t), yb - 9, { c: "ink", w: 1.5, dash: true, layer: 2 });
    y = yb + 14; note("n", ["trục ngang: thời gian; số trong ô: lọ thứ mấy", "time runs across; the number is the potion"], { size: 13 }); chips("z", M.map((m, i) => [`lọ ${i + 1}: khó ${m}`, `potion ${i + 1}: ${m}`]), (_, i) => (i < st.k || i === st.gh ? co[i % 5] + (i === (st.gh ?? st.cur) ? "!" : "") : "-"), { size: 13, h: 26 }); }
    if (st.done) ans([`${answer}`, `${answer}`]);
    g.text("floor", 0, y, "");
  },
};
