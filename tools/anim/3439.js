const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3439, Reschedule Meetings for Maximum Free Time I. Stop looking at the meetings and look at the gaps. Pushing k neighboring meetings aside fuses k + 1 neighboring gaps, so the answer is the best window of that fixed size. Viewers play, pause, step or scrub, switch language, change speed and try random day plans.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [18, 2, [2, 5, 9, 13, 16], [4, 6, 11, 14, 18]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [10, 1, [0, 2, 9], [1, 4, 10]] },
    ex1: { name: ["Dời được tất cả", "Everything may move"], input: [10, 3, [1, 5], [2, 6]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    let t = 0; const s = [], e = []; for (let q = r(3, 5); q--;) { t += r(0, 3); s.push(t); t += r(1, 3); e.push(t); } return [t + r(0, 3), r(1, 2), s, e];
  },
  code: [
    ["trống[i] = khoảng trống trước cuộc họp i,   trống[n] = khoảng cuối ngày", "gap[i] = free time before meeting i,   gap[n] = the end of the day"],
    ["w = min(k + 1, n + 1)", "w = min(k + 1, n + 1)"],
    ["tổng = w khoảng trống đầu tiên,   tốt nhất = tổng", "sum = the first w gaps,   best = sum"],
    ["với i = w … n:", "for i = w … n:"],
    ["    tổng += trống[i] − trống[i − w]", "    sum += gap[i] − gap[i − w]"],
    ["    tốt nhất = max(tốt nhất, tổng)", "    best = max(best, sum)"],
  ],

  record([Z, k, S, E]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = S.length, G = Array.from({ length: n + 1 }, (_, i) => (i < n ? S[i] : Z) - (i ? E[i - 1] : 0)), w = Math.min(k + 1, n + 1), sm = n <= 7 && Z <= 30, T = []; let c = 0, answer = -1, bi = 0; for (let i = 0; i <= n; i++) { c += G[i]; if (i >= w) c -= G[i - w]; if (i >= w - 1) { const o = answer; if (c > answer) { answer = c; bi = i; } if (sm) { const a = i - w + 1, b = i, at = S.map((s) => s); let p = a ? E[a - 1] : 0; for (let x = a; x < b; x++) { at[x] = p; p += E[x] - S[x]; } T.push({ a, b, c, o, at, fr: [p, p + c], best: answer }); } } } const B = sm ? T.find((t) => t.b === bi) : null, tt = G.reduce((a, b) => a + b, 0), mg = Math.max(...G);
    push(0, [`Được dời tối đa ${num(k)} cuộc họp`, `Up to ${numE(k)} meeting${es(k)} may move`], ["Giữ độ dài, giữ <b>thứ tự</b>, không chồng nhau. Muốn khoảng trống liền dài nhất.", "Same length, same <b>order</b>, no overlaps. Make one free stretch as long as possible."], {});
    push(0, [`Trống liền dài nhất: ${num(answer)}`, `Longest free stretch: ${numE(answer)}`], [`Cả ngày có tổng cộng ${num(tt)} trống, nhưng bị <b>xé lẻ</b>.`, `The day has ${numE(tt)} free in total, but <b>in scraps</b>.`], { m: B });
    push(1, ["Thử mọi cách chọn và mọi vị trí?", "Try every choice and position?"], ["Số cách <b>bùng nổ</b> theo k.", "The number of ways <b>explodes</b> with k."], {});
    push(1, ["Bắt đầu từ khoảng trống rộng nhất?", "Start from the widest gap?"], [`Khoảng rộng nhất là ${num(mg)}, nhưng nhiều khoảng vừa <b>đứng cạnh nhau</b> có thể hơn.`, `The widest is ${numE(mg)}, yet several medium ones <b>side by side</b> may beat it.`], {});
    push(2, ["Hãy nhìn các khoảng trống", "Look at the gaps"], [`Đẩy sát một cuộc họp thì <b>hai khoảng nhập một</b>. Đẩy ${num(k)} cuộc liên tiếp thì nhập ${num(w)} khoảng.`, `Pushing one meeting aside <b>joins two gaps</b>. Pushing ${numE(k)} in a row joins ${numE(w)}.`], { gp: true, lines: [0, 1] });
    T.forEach((t, i) => push(2, [`Khoảng ${t.a} tới ${t.b}: tổng ${num(t.c)}`, `Gaps ${t.a} to ${t.b}: total ${numE(t.c)}`], i ? [`Thêm ${num(G[t.b])}, bỏ ${num(G[t.a - 1])}. ${t.c > t.o ? `Kỷ lục mới <b>${num(t.c)}</b>.` : `Không hơn ${num(t.o)}.`}`, `Add ${numE(G[t.b])}, drop ${numE(G[t.a - 1])}. ${t.c > t.o ? `A new record <b>${numE(t.c)}</b>.` : `Not above ${numE(t.o)}.`}`] : [`${G.slice(t.a, t.b + 1).map((v) => num(v)).join(" + ")} = <b>${num(t.c)}</b>. Dồn các cuộc họp ở giữa sang trái.`, `${G.slice(t.a, t.b + 1).map((v) => numE(v)).join(" + ")} = <b>${numE(t.c)}</b>. Push the meetings between to the left.`], { m: t, gp: true, b: t.best, lines: i ? [3, 4, 5] : [2] })); if (!sm) push(2, ["Trượt cửa sổ qua các khoảng trống", "Slide the window over the gaps"], [`Tốt nhất là <b>${num(answer)}</b>.`, `The best is <b>${numE(answer)}</b>.`], { lines: [3, 4, 5] });
    end([`Dài nhất: <b>${num(answer)}</b>.`, `The longest: <b>${numE(answer)}</b>.`], ["Cửa sổ trượt một lượt: <b>O(n)</b>.", "One sliding window pass: <b>O(n)</b>."], ["Dời các vật cản? Thử nhìn vào <b>khoảng trống giữa chúng</b>.", "Moving obstacles around? Try looking at <b>the spaces between them</b>."], { m: B, gp: true, lines: [5] });
    return { answer, steps, Z, S, E, G: sm ? G : [], sm };
  },

  draw(st, g, { Z, S, E, G, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(thời gian quá dài để vẽ)", "(times too long to draw)"]); else { const m = st.m, x0 = 12, u = (W - 24) / Z, X = (v) => x0 + v * u, co = ["g0", "g1", "g3", "g4"], inM = (i) => m && i >= m.a && i < m.b, seg = (k, a, b, v, h, o) => g.box(k, (X(a) + X(b)) / 2, v, Math.max(4, (b - a) * u - 2), h, { r: 5, size: 15, bold: true, ...o }), axis = (key, v) => g.line(key, x0, v + 21, X(Z), v + 21, { c: "line", w: 1.5 });
    note("h1", ["ban đầu:", "original:"], { size: 13 }); const v1 = y + 18; axis("a1", v1); S.forEach((s, i) => seg("s" + i, s, E[i], v1, 34, { t: i + 1, ...look(co[i % 4] + (inM(i) ? "!" : "")) })); y = v1 + 26; let lx = -99; [...new Set([0, Z, ...S, ...E])].sort((a, b) => a - b).forEach((v) => { if (X(v) - lx < 17) return; lx = X(v); g.text("t" + v, X(v), y + 6, v, { size: 12 }); }); y += 20;
    note("h2", ["sau khi dời:", "after moving:"], { size: 13 }); const v2 = y + 18; axis("a2", v2); if (m) { S.forEach((s, i) => seg("r" + i, m.at[i], m.at[i] + E[i] - s, v2, 34, { t: i + 1, ...look(co[i % 4] + (inM(i) ? "!" : "")) })); if (m.c) seg("f", m.fr[0], m.fr[1], v2, 26, { t: m.c * u > 14 ? m.c : "", ...look("g2~!") }); } y = v2 + 30;
    note("h3", ["các khoảng trống:", "the gaps:"], { size: 13 }); cells("g", G, (v, i) => (m && i >= m.a && i <= m.b ? "g2!" : m ? "-" : st.gp ? "g2" : ""), { max: 40, h: 32 }); if (st.b != null && !st.done) chips("z", [[`tốt nhất: ${st.b}`, `best: ${st.b}`]], () => "g4"); }
    if (st.done) ans([`dài ${answer}`, `length ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
