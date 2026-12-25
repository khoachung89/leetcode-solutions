const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3458, Select K Disjoint Special Substrings. A special piece starting at a letter must stretch until every letter inside is complete. That gives at most 26 smallest pieces, and picking the most disjoint ones is the usual earliest-end greedy. Viewers play, pause, step or scrub, switch language, change speed and try random short strings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["dabbaecec", 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["abcdbaefab", 2] },
    ex1: { name: ["Không đủ", "Not enough"], input: ["cdefdc", 3] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(6, 10), w = arr(n, () => "abcdef"[r(0, 5)]); return [w.join(""), r(1, 3)];
  },
  code: [
    ["k = 0:   trả về đúng", "k = 0:   return true"],
    ["với mỗi chữ c:   đầu = lần đầu của c,   cuối = lần cuối của c", "for each letter c:   start = first c,   end = last c"],
    ["    đi từ đầu tới cuối,   gặp chữ x:", "    walk from start to end,   at letter x:"],
    ["        x xuất hiện trước đầu:   loại đoạn này", "        x occurs before start:   discard this piece"],
    ["        cuối = max(cuối, lần cuối của x)", "        end = max(end, last x)"],
    ["    giữ đoạn nếu nó không phải cả chuỗi", "    keep the piece unless it is the whole string"],
    ["xếp các đoạn theo điểm cuối,   lấy đoạn nếu không đụng đoạn đã lấy", "sort pieces by end,   take one if it does not touch those taken"],
    ["trả về số đoạn lấy được ≥ k", "return number taken ≥ k"],
  ],

  record([s, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, fi = new Map(), la = new Map(); [...s].forEach((c, i) => { if (!fi.has(c)) fi.set(c, i); la.set(c, i); }); const I = [], T = []; for (const [c, a] of fi) { const e0 = la.get(c); let e = e0, bad = -1; for (let i = a; i <= e; i++) { if (fi.get(s[i]) < a) { bad = i; break; } e = Math.max(e, la.get(s[i])); } const full = bad < 0 && a === 0 && e === n - 1; if (bad < 0 && !full) I.push([a, e, c]); T.push({ c, a, e0, e, bad, full, I: I.map((q) => [...q]) }); } const O = [...I].sort((x, z) => x[1] - z[1] || x[0] - z[0]), tk = [], SL = []; let pe = -1; O.forEach((q, i) => { const o = pe, ok = q[0] > pe; if (ok) { tk.push(i); pe = q[1]; } SL.push({ i, ok, o, tk: [...tk] }); }); const cnt = tk.length, answer = k === 0 || cnt >= k, sm = n <= 13, w = (q) => s.slice(q[0], q[1] + 1);
    push(0, [`Tìm ${num(k)} đoạn đặc biệt rời nhau`, `Find ${numE(k)} separate special piece${es(k)}`], ["Đoạn đặc biệt: các chữ bên trong <b>không xuất hiện bên ngoài</b>. Cả chuỗi thì không tính.", "Special: its letters <b>never occur outside it</b>. The whole string does not count."], {});
    push(0, answer ? ["Làm được", "It can be done"] : ["Không làm được", "It cannot be done"], [`Lấy được nhiều nhất <b>${num(cnt)}</b> đoạn, cần ${num(k)}.`, `At most <b>${numE(cnt)}</b> fit; ${numE(k)} needed.`], { P: sm ? O : null, tk, fin: true });
    push(1, ["Thử mọi đoạn?", "Try every piece?"], ["Chuỗi 50.000 chữ có hơn <b>một tỉ</b> đoạn.", "A string of 50,000 letters has over <b>a billion</b> pieces."], {});
    push(1, ["Từ lần đầu tới lần cuối của một chữ?", "From a letter's first to its last?"], ["Chưa đủ: chữ khác nằm bên trong có thể <b>còn ở bên ngoài</b>.", "Not enough: another letter inside may <b>also occur outside</b>."], {});
    push(2, ["Mỗi chữ cho nhiều nhất một đoạn", "Each letter gives at most one piece"], ["Bắt đầu từ lần đầu của chữ đó, rồi <b>kéo dài</b> cho tới khi mọi chữ bên trong đều trọn vẹn.", "Start at its first place, then <b>stretch</b> until every letter inside is complete."], { lines: [1, 2] });
    if (sm) T.forEach((t) => push(2, t.bad >= 0 ? [`Chữ ${t.c}: bị loại`, `Letter ${t.c}: discarded`] : t.full ? [`Chữ ${t.c}: thành cả chuỗi`, `Letter ${t.c}: the whole string`] : [`Chữ ${t.c}: đoạn “${s.slice(t.a, t.e + 1)}”`, `Letter ${t.c}: piece “${s.slice(t.a, t.e + 1)}”`], t.bad >= 0 ? [`Bên trong có ${s[t.bad]}, mà ${s[t.bad]} đã xuất hiện <b>trước điểm đầu</b>.`, `Inside is ${s[t.bad]}, which already occurs <b>before the start</b>.`] : t.full ? ["Kéo ra hết cả chuỗi nên <b>không được tính</b>.", "It stretches over everything, so it <b>does not count</b>."] : t.e > t.e0 ? [`Kéo điểm cuối từ ${t.e0} tới <b>${t.e}</b> để ôm trọn các chữ bên trong.`, `The end moves from ${t.e0} to <b>${t.e}</b> to cover every letter inside.`] : ["Các chữ bên trong đã trọn vẹn.", "Every letter inside is already complete."], { P: t.I, cur: [t.a, t.bad >= 0 ? Math.max(t.bad, t.e0) : t.e], cb: t.bad >= 0 || t.full, bi: t.bad, lines: t.bad >= 0 ? [1, 2, 3] : t.full ? [1, 2, 4, 5] : [1, 2, 4, 5] }));
    if (sm) SL.forEach((l) => push(2, l.ok ? [`Lấy “${w(O[l.i])}”`, `Take “${w(O[l.i])}”`] : [`Bỏ “${w(O[l.i])}”`, `Skip “${w(O[l.i])}”`], l.ok ? ["Kết thúc sớm nhất trong các đoạn còn lại, <b>không đụng</b> đoạn đã lấy.", "Earliest end among those left, and it <b>touches nothing</b> taken."] : ["Nó <b>chồng lên</b> một đoạn đã lấy.", "It <b>overlaps</b> a piece already taken."], { P: O, tk: l.tk, sc: l.i, lines: [6] })); if (sm && !O.length) push(2, ["Không có đoạn đặc biệt nào", "No special piece at all"], ["Vậy chỉ làm được khi k = 0.", "So only k = 0 is possible."], { P: [], tk: [], lines: [6] });
    end(k === 0 ? ["k = 0 thì luôn <b>làm được</b>.", "k = 0 is always <b>possible</b>."] : [`${num(cnt)} đoạn, cần ${num(k)}: <b>${answer ? "được" : "không được"}</b>.`, `${numE(cnt)} piece${es(cnt)}, ${numE(k)} needed: <b>${answer ? "yes" : "no"}</b>.`], ["Mỗi chữ cái quét chuỗi nhiều nhất một lần: <b>O(26 · n)</b>.", "Each letter scans the string at most once: <b>O(26 · n)</b>."], ["Nhiều đoạn rời nhau nhất? Lấy đoạn <b>kết thúc sớm nhất</b> trước.", "Most disjoint intervals? Take <b>the earliest end</b> first."], { P: sm ? O : null, tk, fin: true, lines: [k === 0 ? 0 : 7] });
    return { answer, steps, s, k, sm, mx: Math.max(1, I.length) };
  },

  draw(st, g, { s, k, sm, mx, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { const S = [...s], P = st.P || [], cu = st.cur, tk = new Set(st.tk || []), inT = (i) => st.tk && P.some((q, x) => tk.has(x) && i >= q[0] && i <= q[1]), X = cells("s", S, (c, i) => (cu ? (i === st.bi ? "red!" : i >= cu[0] && i <= cu[1] ? (st.cb ? "red" : "g1!") : "-") : st.tk ? (inT(i) ? "g2" : "") : ""), { max: 44, h: 34 }); const h = 27, y0 = y + 2; P.forEach(([a, b, c], i) => { const nw = cu && !st.cb && i === P.length - 1; g.box("p" + i, (X.X(a) + X.X(b)) / 2, y0 + (i + .5) * h, X.X(b) - X.X(a) + X.c - 6, h - 5, { t: b - a > 1 || X.c > 30 ? s.slice(a, b + 1) : "", size: 13, bold: true, r: 5, ...look(st.tk ? (tk.has(i) ? "g2" + (st.sc === i ? "!" : "") : st.sc === i ? "red!" : st.fin || (st.sc != null && i < st.sc) ? "red~-" : "g0") : nw ? "g1!" : "g0") }); }); y = y0 + mx * h + 4; note("n", st.tk ? ["xếp theo điểm cuối; xanh lá: được lấy", "sorted by end; green: taken"] : ["các đoạn đặc biệt nhỏ nhất", "the smallest special pieces"], { size: 13 }); if (st.tk && !st.done) chips("z", [[`đã lấy ${tk.size}, cần ${k}`, `taken ${tk.size}, need ${k}`]], () => "g4"); }
    if (st.done) ans(answer ? ["được", "yes"] : ["không được", "no"]);
    g.text("floor", 0, y, "");
  },
};
