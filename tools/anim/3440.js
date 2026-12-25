const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3440, Reschedule Meetings for Maximum Free Time II. Moving a meeting always joins the two gaps beside it. If some other gap is wide enough to take the meeting away completely, its own length becomes free as well. Viewers play, pause, step or scrub, switch language, change speed and try random day plans.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [16, [2, 6, 10, 13], [4, 9, 11, 15]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [10, [0, 7, 9], [1, 8, 10]] },
    ex1: { name: ["Kín lịch", "A full day"], input: [5, [0, 1, 2, 3, 4], [1, 2, 3, 4, 5]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    let t = 0; const s = [], e = []; for (let q = r(3, 4); q--;) { t += r(0, 3); s.push(t); t += r(1, 3); e.push(t); } return [t + r(0, 3), s, e];
  },
  code: [
    ["trống[i] = khoảng trống trước cuộc họp i,   trống[n] = khoảng cuối ngày", "gap[i] = free time before meeting i,   gap[n] = the end of the day"],
    ["đầu[j] = max của trống[0 … j],   sau[j] = max của trống[j … n]", "pre[j] = max of gap[0 … j],   suf[j] = max of gap[j … n]"],
    ["với mỗi cuộc họp i dài d:", "for each meeting i of length d:"],
    ["    gộp = trống[i] + trống[i + 1]", "    merged = gap[i] + gap[i + 1]"],
    ["    nếu đầu[i − 1] ≥ d   hoặc   sau[i + 2] ≥ d:   gộp += d     (nhấc hẳn đi)", "    if pre[i − 1] ≥ d   or   suf[i + 2] ≥ d:   merged += d     (lift it out)"],
    ["    tốt nhất = max(tốt nhất, gộp)", "    best = max(best, merged)"],
  ],

  record([Z, S, E]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = S.length, G = Array.from({ length: n + 1 }, (_, i) => (i < n ? S[i] : Z) - (i ? E[i - 1] : 0)), pre = [], suf = Array(n + 2).fill(0); G.forEach((v, i) => pre.push(Math.max(v, i ? pre[i - 1] : 0))); for (let i = n; i >= 0; i--) suf[i] = Math.max(suf[i + 1], G[i]); let answer = 0, bi = 0; const T = [], sm = n <= 6 && Z <= 30; for (let i = 0; i < n; i++) { const d = E[i] - S[i], m = G[i] + G[i + 1], ok = (i >= 1 && pre[i - 1] >= d) || suf[i + 2] >= d, v = ok ? m + d : m, o = answer; if (v > answer) { answer = v; bi = i; } if (sm) { const a = i ? E[i - 1] : 0, b = i + 1 < n ? S[i + 1] : Z, j = ok ? G.findIndex((q, x) => x !== i && x !== i + 1 && q >= d) : -1, at = ok ? (j ? E[j - 1] : 0) : a; T.push({ i, d, m, ok, v, o, at, j, fr: ok ? [a, b] : [a + d, b], b: answer }); } } const B = sm ? T[bi] : null;
    push(0, ["Được dời tối đa một cuộc họp", "At most one meeting may move"], ["Giữ nguyên độ dài, dời tới <b>bất kỳ chỗ trống nào</b> đủ rộng.", "It keeps its length and goes to <b>any free place</b> that is wide enough."], {});
    push(0, [`Trống liền dài nhất: ${num(answer)}`, `Longest free stretch: ${numE(answer)}`], answer ? [`Đạt được khi dời cuộc họp <b>${bi + 1}</b>.`, `Reached by moving meeting <b>${bi + 1}</b>.`] : ["Lịch kín hết, không có chỗ trống.", "The day is full, with no free time."], answer ? { m: B } : {});
    push(1, ["Thử mọi vị trí mới?", "Try every new position?"], ["Mỗi cuộc họp thử mọi chỗ rồi đo lại: <b>O(n²)</b> trở lên.", "Every meeting in every place, measuring again: <b>O(n²)</b> or more."], {});
    push(1, ["Dời cuộc họp dài nhất?", "Move the longest meeting?"], ["Chưa chắc: có thể <b>không chỗ nào chứa nổi</b> nó.", "Not always: <b>no gap may be able to hold it</b>."], {});
    push(2, ["Hai cách dời", "Two ways to move"], ["<b>Đẩy sát</b> sang bên: hai khoảng hai bên nhập lại. <b>Nhấc hẳn</b> đi: được thêm cả độ dài của nó.", "<b>Push aside</b>: the gaps on both sides join. <b>Lift out</b>: its own length is gained too."], { lines: [0, 1] });
    T.forEach((t) => push(2, t.ok ? [`Cuộc họp ${t.i + 1}: nhấc hẳn đi, được ${num(t.v)}`, `Meeting ${t.i + 1}: lift it out, get ${numE(t.v)}`] : [`Cuộc họp ${t.i + 1}: chỉ đẩy sát, được ${num(t.v)}`, `Meeting ${t.i + 1}: push aside, get ${numE(t.v)}`], t.ok ? [`Có khoảng trống khác rộng ${num(G[t.j])} ≥ ${num(t.d)}. ${num(G[t.i])} + ${num(G[t.i + 1])} + ${num(t.d)} = <b>${num(t.v)}</b>.`, `Another gap has ${numE(G[t.j])} ≥ ${numE(t.d)}. ${numE(G[t.i])} + ${numE(G[t.i + 1])} + ${numE(t.d)} = <b>${numE(t.v)}</b>.`] : [`Không khoảng trống nào khác chứa nổi ${num(t.d)}. ${num(G[t.i])} + ${num(G[t.i + 1])} = <b>${num(t.v)}</b>.`, `No other gap can hold ${numE(t.d)}. ${numE(G[t.i])} + ${numE(G[t.i + 1])} = <b>${numE(t.v)}</b>.`], { m: t, b: t.b, lines: t.ok ? [2, 3, 4, 5] : [2, 3, 5] })); if (!sm) push(2, ["Xét từng cuộc họp", "Check every meeting"], [`Tốt nhất là <b>${num(answer)}</b>.`, `The best is <b>${numE(answer)}</b>.`], { lines: [2, 3, 4, 5] });
    end([`Dài nhất: <b>${num(answer)}</b>.`, `The longest: <b>${numE(answer)}</b>.`], ["Hai mảng max tính sẵn, mỗi cuộc họp O(1): <b>O(n)</b>.", "Two prepared max arrays, O(1) per meeting: <b>O(n)</b>."], ["Cần max của <b>mọi thứ trừ vài ô</b>? Dùng max đầu và max cuối.", "Need the max of <b>everything but a few</b>? Use prefix and suffix maximums."], answer ? { m: B, lines: [5] } : { lines: [5] });
    return { answer, steps, Z, S, E, G: sm ? G : [], sm };
  },

  draw(st, g, { Z, S, E, G, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(thời gian quá dài để vẽ)", "(times too long to draw)"]); else { const m = st.m, x0 = 12, u = (W - 24) / Z, X = (v) => x0 + v * u, co = ["g0", "g1", "g3", "g4"], n = S.length, seg = (k, a, b, v, h, o) => g.box(k, (X(a) + X(b)) / 2, v, Math.max(4, (b - a) * u - 2), h, { r: 5, size: 15, bold: true, ...o });
    const axis = (key, v) => { g.line(key, x0, v + 21, X(Z), v + 21, { c: "line", w: 1.5 }); }; note("h1", ["ban đầu (số xám: khoảng trống):", "original (grey numbers: gaps):"], { size: 13 }); const v1 = y + 18; axis("a1", v1); S.forEach((s, i) => seg("s" + i, s, E[i], v1, 34, { t: i + 1, ...look(co[i % 4] + (m ? (m.i === i ? "!" : "") : "")) })); G.forEach((q, i) => { if (q && q * u > 9) g.text("g" + i, X(i ? E[i - 1] : 0) + q * u / 2, v1, q, { size: 14, bold: !!m && (i === m.i || i === m.i + 1 || i === m.j), c: m && i === m.j ? "g2" : m && (i === m.i || i === m.i + 1) ? "ink" : undefined }); });
    y = v1 + 26; const ls = [...new Set([0, Z, ...S, ...E])].sort((a, b) => a - b); let lx = -99; ls.forEach((v) => { if (X(v) - lx < 17) return; lx = X(v); g.text("t" + v, X(v), y + 6, v, { size: 12 }); }); y += 20;
    note("h2", ["sau khi dời:", "after moving:"], { size: 13 }); const v2 = y + 18; axis("a2", v2); if (m) { S.forEach((s, i) => { const a = i === m.i ? m.at : s; seg("r" + i, a, a + E[i] - s, v2, 34, { t: i + 1, ...look(co[i % 4] + (i === m.i ? "!" : "")), layer: i === m.i ? 2 : undefined }); }); if (m.v) { seg("f", m.fr[0], m.fr[1], v2, 26, { t: m.v * u > 14 ? m.v : "", ...look("g2~!") }); } } y = v2 + 30;
    note("n", ["nét đứt xanh lá: khoảng trống mới", "dashed green: the new free stretch"], { size: 13 }); if (st.b != null && !st.done) chips("z", [[`tốt nhất: ${st.b}`, `best: ${st.b}`]], () => "g4"); }
    if (st.done) ans([`dài ${answer}`, `length ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
