const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3714, Longest Balanced Substring II. With three letters a balanced part holds exactly one, two, or three different ones. Solve each case alone: a longest run, then equal prefix states for each pair, then equal prefix states for all three. Viewers play, pause, step or scrub, switch language, change speed and try random strings of a, b, c.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["cabbacc"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["abbac"] },
    ex1: { name: ["Chỉ hai loại chữ", "Two letters only"], input: ["ccccbbbb"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 9), () => "abc"[r(0, 2)]).join("")];
  },
  code: [
    ["một chữ:   tốt nhất = dãy chữ giống nhau liên tiếp dài nhất", "one letter:   best = longest run of equal letters"],
    ["hai chữ x, y  (vắng z),  cho cả ba cặp:", "two letters x, y  (no z),  for all three pairs:"],
    ["    trạng thái ở mỗi ranh giới = (số x − số y,  số z)", "    state at each border = (x's − y's,  z's)"],
    ["ba chữ:", "three letters:"],
    ["    trạng thái ở mỗi ranh giới = (số a − số b,  số b − số c)", "    state at each border = (a's − b's,  b's − c's)"],
    ["hai ranh giới cùng trạng thái  →  đoạn ở giữa cân bằng;   nhớ ranh giới đầu tiên của mỗi trạng thái", "equal states at two borders  →  the part between is balanced;   remember the first border of each state"],
    ["return tốt nhất", "return best"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, m = (v) => String(v).replace("-", "−"); let b = 0, bs = null; const upd = (a, z) => { if (z - a > b) { b = z - a; bs = [a, z]; return true; } return false; }; let r0 = 0, rb = [0, 0]; for (let i = 0; i < n; i++) { if (i && s[i] !== s[i - 1]) r0 = i; if (i + 1 - r0 > rb[1] - rb[0]) rb = [r0, i + 1]; } upd(...rb); const b1 = b; const pass = (f) => { const F = new Map([["0,0", 0]]), P = [[0, 0]], ev = [], c = { a: 0, b: 0, c: 0 }; let best = null; for (let i = 0; i < n; i++) { c[s[i]]++; const k = f(c); if (P.length < 40) P.push(k); const h = F.has(k + "") ? F.get(k + "") : -1; if (h < 0) F.set(k + "", i + 1); else if (!best || i + 1 - h > best[1] - best[0]) best = [h, i + 1]; if (ev.length < 12) ev.push([i + 1, k, h]); } return { P, ev, best }; };
    const PR = [["a", "b", "c"], ["a", "c", "b"], ["b", "c", "a"]].map(([x, y2, z]) => { const o = pass((c) => [c[x] - c[y2], c[z]]); const up = o.best ? upd(...o.best) : false; return { x, y: y2, z, ...o, up, b }; }); const b2 = b, T = pass((c) => [c.a - c.b, c.b - c.c]); let tb = b; const TE = T.ev.map(([i, k, h]) => { const up = h >= 0 && i - h > tb; if (up) tb = i - h; return { i, k, h, up, b: tb }; }); if (T.best) upd(...T.best); const answer = b, sb = s.slice(...bs), ks = [...new Set(sb)].sort();
    push(0, ["Mọi chữ có mặt xuất hiện bằng nhau", "All letters present appear equally often"], [`Đoạn <b>${sb.slice(0, 12)}${sb.length > 12 ? "…" : ""}</b>: mỗi chữ ${ks.join(", ")} có <b>${sb.length / ks.length}</b> lần.`, `In <b>${sb.slice(0, 12)}${sb.length > 12 ? "…" : ""}</b> each of ${ks.join(", ")} appears <b>${sb.length / ks.length}</b> time${es(sb.length / ks.length)}.`], { sg: bs });
    push(0, [`Dài nhất: ${num(answer)}`, `The longest: ${numE(answer)}`], ["Chữ <b>không có mặt</b> thì không cần quan tâm.", "Letters that are <b>absent</b> do not matter."], { sg: bs });
    push(1, ["Thử mọi đoạn?", "Try every part?"], ["100.000 chữ có <b>5 tỉ</b> đoạn.", "100,000 letters have <b>5 billion</b> parts."], {});
    push(1, ["Chỉ cần xét khi đủ cả ba chữ?", "Look only at parts with all three?"], ["Thiếu. Đoạn chỉ có <b>một hoặc hai</b> loại chữ cũng có thể cân bằng.", "Not enough. Parts with just <b>one or two</b> letters can be balanced too."], {});
    push(2, [`Trường hợp một chữ: ${num(b1)}`, `One letter: ${numE(b1)}`], ["Là <b>dãy giống nhau liên tiếp</b> dài nhất.", "It is the longest <b>run of equal letters</b>."], { sg: rb, b: num(b1), lines: [0] });
    PR.forEach((q, i) => push(2, [`Hai chữ ${q.x}, ${q.y}, không có ${q.z}`, `Two letters ${q.x}, ${q.y}, no ${q.z}`], q.best ? [`Trạng thái giống nhau ở ranh giới ${q.best.join(" và ")}: dài <b>${num(q.best[1] - q.best[0])}</b>${q.up ? ", tốt nhất tới giờ" : ""}.`, `Equal states at borders ${q.best.join(" and ")}: length <b>${numE(q.best[1] - q.best[0])}</b>${q.up ? ", the best so far" : ""}.`] : ["Không có hai ranh giới nào cùng trạng thái.", "No two borders share a state."], { P: q.P, h: [`${q.x} − ${q.y}`, q.z], sg: q.best, b: num(q.b), lines: [1, 2, 5] }));
    push(2, ["Ba chữ: đi từng bước", "Three letters: step by step"], ["Số a, b, c tăng <b>đều nhau</b> thì cả hai hiệu không đổi.", "If a, b, c grow <b>equally</b>, both differences stay the same."], { P: T.P.slice(0, 1), h: ["a − b", "b − c"], b: num(b2), lines: [3, 4] });
    TE.slice(0, 11).forEach((q) => push(2, [`Qua chữ ${s[q.i - 1]}: (${q.k.map(m).join(", ")})`, `Past ${s[q.i - 1]}: (${q.k.map(m).join(", ")})`], q.h >= 0 ? [`Đã gặp ở ranh giới ${q.h}: dài ${q.i} − ${q.h} = <b>${q.i - q.h}</b>${q.up ? ", tốt nhất tới giờ" : ""}.`, `Seen at border ${q.h}: length ${q.i} − ${q.h} = <b>${q.i - q.h}</b>${q.up ? ", the best so far" : ""}.`] : [`Trạng thái mới, <b>nhớ ranh giới ${q.i}</b>.`, `A new state: <b>remember border ${q.i}</b>.`], { P: T.P.slice(0, q.i + 1), h: ["a − b", "b − c"], at: q.i, sg: q.h >= 0 ? [q.h, q.i] : null, b: num(q.b), lines: [4, 5] }));
    end([`Dài nhất trong các trường hợp: <b>${num(answer)}</b>.`, `The longest over all cases: <b>${numE(answer)}</b>.`], ["Năm lượt quét với bảng băm: <b>thời gian tuyến tính</b>.", "Five scans with hash maps: <b>linear time</b>."], ["Bảng chữ cái nhỏ? <b>Chia trường hợp</b> theo tập chữ có mặt.", "A tiny alphabet? <b>Split into cases</b> by which letters are present."], { sg: bs, lines: [6] });
    return { answer, steps, s, n };
  },

  draw(st, g, { s, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const M = (v) => String(v).replace("-", "−"), sw = 44, c = Math.min(46, (W - sw - 4) / (n + 1)), x0 = (W - sw - c * (n + 1)) / 2 + sw, B = (i) => x0 + (i + 0.5) * c, sg = st.sg, y0 = y + 20;
    [...s].forEach((h, i) => { const inn = !sg || (i >= sg[0] && i < sg[1]); g.box("a" + i, (B(i) + B(i + 1)) / 2, y0, c - 5, 36, { t: h, size: Math.min(18, c * 0.55), bold: true, r: 6, ...look(st.at != null && i >= st.at ? "-" : inn ? { a: "g0", b: "g1", c: "g3" }[h] + (sg ? "!" : "") : "-") }); }); y = y0 + 26;
    if (st.P) { [0, 1].forEach((r) => { const yy = y + 15 + r * 32; g.text("rl" + r, x0 - 22, yy, st.h[r], { size: 13 }); for (let i = 0; i <= n; i++) { const p = st.P[i]; g.box(`s${r}_${i}`, B(i), yy, c - 5, 27, { t: p ? M(p[r]) : "", size: Math.min(15, c * 0.45), bold: true, r: 5, ...look(!p ? "~" : sg && sg.includes(i) ? "g2!" : i === st.at ? "g4!" : "g4") }); } }); y += 64; for (let i = 0; i <= n; i++) g.text("bi" + i, B(i), y + 7, i, { size: 12.5 }); y += 20; }
    if (st.b != null) chips("b", [[`tốt nhất = ${st.b}`, `best = ${st.b}`]], () => "g2"); if (st.done) ans([`độ dài ${answer}`, `length ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
