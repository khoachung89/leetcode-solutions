const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1764, Form Array by Concatenating Subarrays of Another Array. Placing each group at its earliest match leaves the most room for the rest. One pointer slides right by one on a mismatch and jumps past the group on a match. Viewers play, pause, step or scrub, switch language, change speed and try random groups and an array.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 2], [2, 1]], [1, 1, 2, 2, 2, 1, 3]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, -1, -1], [3, -2, 0]], [1, -1, 0, 1, -1, -1, 3, -2, 0]] },
    ex1: { name: ["Hai nhóm phải chồng nhau", "The groups would overlap"], input: [[[1, 2, 3], [3, 4]], [7, 1, 2, 3, 4, 7]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const G = arr(r(1, 3), () => arr(r(1, 3), () => r(1, 2))); return [G, r(0, 1) ? arr(r(1, 9), () => r(1, 2)) : G.flatMap((x) => [...arr(r(0, 1), () => r(1, 2)), ...x])];
  },
  code: [
    ["chỗ = 0", "pos = 0"],
    ["với từng nhóm:", "for each group:"],
    ["    khi nhóm chưa khớp tại chỗ:     chỗ + 1", "    while the group does not match at pos:     pos + 1"],
    ["    hết mảng mà chưa khớp:     trả về sai", "    ran out of the array:     return false"],
    ["    khớp:     chỗ + độ dài nhóm", "    match:     pos + group length"],
    ["trả về đúng", "return true"],
  ],

  record([K, A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, run = (jump) => { let p = 0; const T = [], P = []; for (let q = 0; q < K.length; q++) { const L = K[q]; for (;;) { if (p + L.length > n) { T.push({ q, p, out: true, P: P.slice() }); return { ok: false, T, P }; } const bad = L.findIndex((v, i) => A[p + i] !== v); if (bad < 0) { P.push(p); T.push({ q, p, hit: true, P: P.slice() }); p += L.length; break; } if (T.length < 40) T.push({ q, p, bad, P: P.slice() }); p += jump ? L.length : 1; } } return { ok: true, T, P }; }; const { ok: answer, T, P } = run(false), nv = run(true).ok, sm = n <= 10 && K.length <= 4 && T.length <= 13 && Math.max(...A.map((v) => String(v).length)) <= 3;
    push(0, ["Tìm các nhóm theo đúng thứ tự", "Find the groups in order"], ["Mỗi nhóm phải là <b>một đoạn liền</b> trong mảng, đúng thứ tự các nhóm và <b>không chồng lên nhau</b>. Có làm được không?", "Each group must be <b>one stretch</b> of the array, in the given order and <b>without overlaps</b>. Is it possible?"], { P: [] });
    push(0, answer ? ["Được", "Yes"] : ["Không được", "No"], answer ? ["Mỗi màu là chỗ của một nhóm.", "Each colour shows where a group goes."] : [`Mới đặt được ${num(P.length)} trên ${num(K.length)} nhóm.`, `Only ${numE(P.length)} of ${numE(K.length)} group${es(K.length)} placed.`], { P });
    push(1, ["Lệch thì nhảy qua cả nhóm?", "On a mismatch, jump a whole group?"], answer && !nv ? ["Nhảy cả nhóm thì <b>bỏ lỡ chỗ khớp</b> nằm vắt qua hai bước. Lệch chỉ được dời <b>một ô</b>.", "Jumping a whole group <b>misses a match</b> lying across two steps. On a mismatch move just <b>one cell</b>."] : ["Có thể <b>bỏ lỡ chỗ khớp</b> nằm vắt qua hai bước. Lệch chỉ được dời <b>một ô</b>.", "It may <b>miss a match</b> lying across two steps. On a mismatch move just <b>one cell</b>."], { P: [], jump: true });
    push(2, ["Khớp càng sớm càng tốt", "The earliest match is best"], ["Đặt nhóm ở chỗ sớm nhất thì <b>còn nhiều chỗ nhất</b> cho các nhóm sau. Không cần thử lại.", "Placing a group as early as possible <b>leaves the most room</b> for later ones. No backtracking."], { P: [], lines: [0] });
    if (sm) T.forEach((t) => { const nm = `(${K[t.q].join(", ").replace(/-/g, "−")})`; push(2, t.hit ? [`Nhóm ${t.q + 1} khớp tại chỗ ${t.p}`, `Group ${t.q + 1} matches at ${t.p}`] : t.out ? [`Nhóm ${t.q + 1}: hết chỗ`, `Group ${t.q + 1}: out of room`] : [`Nhóm ${t.q + 1} tại chỗ ${t.p}: lệch`, `Group ${t.q + 1} at ${t.p}: mismatch`], t.hit ? [`Đủ ${nm}. Nhóm sau bắt đầu từ chỗ <b>${t.p + K[t.q].length}</b>.`, `All of ${nm}. The next group starts from <b>${t.p + K[t.q].length}</b>.`] : t.out ? [`Từ chỗ ${t.p} chỉ còn ${Math.max(0, n - t.p)} ô, nhóm cần ${K[t.q].length}.`, `From ${t.p} only ${Math.max(0, n - t.p)} cell${es(Math.max(0, n - t.p))} remain, the group needs ${K[t.q].length}.`] : [`Cần ${num(K[t.q][t.bad])} nhưng gặp ${num(A[t.p + t.bad])}. Dời sang phải <b>một ô</b>.`, `It needs ${numE(K[t.q][t.bad])} but finds ${numE(A[t.p + t.bad])}. Slide right by <b>one</b>.`], { P: t.P, q: t.q, p: t.p, bad: t.bad, hit: t.hit, out: t.out, lines: [t.hit ? 4 : t.out ? 3 : 2] }); }); else push(2, ["Một con trỏ đi một chiều", "One pointer, one direction"], ["Lệch thì + 1, khớp thì nhảy qua nhóm.", "Mismatch: + 1. Match: jump past the group."], { P, lines: [1, 2, 3, 4] });
    end(answer ? ["<b>Được</b>: mọi nhóm đều có chỗ.", "<b>Yes</b>: every group has its place."] : [`<b>Không</b>: nhóm ${P.length + 1} không có chỗ.`, `<b>No</b>: group ${P.length + 1} has no place.`], ["Với m là nhóm dài nhất: <b>O(n · m)</b>.", "With m the longest group: <b>O(n · m)</b>."], ["Đặt các đoạn theo thứ tự? <b>Khớp sớm nhất</b> không bao giờ thiệt.", "Placing pieces in order? <b>The earliest match</b> never hurts."], { P, lines: [answer ? 5 : 3] });
    return { answer, steps, K: sm ? K : [], A: sm ? A : [], n, sm, answer };
  },

  draw(st, g, { K, A, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá dài để vẽ)", "(array too long to draw)"]); else { const C = ["g0", "g1", "g3", "g4"], neg = (v) => String(v).replace("-", "−"), u = Math.min(44, (W - 12) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * u, own = Array(n).fill(-1); st.P.forEach((p, q) => K[q].forEach((_, i) => { own[p + i] = q; })); const y0 = y + 20; A.forEach((v, i) => { const o = own[i], c = o >= 0 ? C[o] : "line"; g.box("a" + i, X(i), y0, u - 5, 36, { t: neg(v), size: 17, bold: true, r: 6, c, fill: o >= 0 ? "tint" : "pane", dim: st.p != null && o < 0 && i < st.p }); g.text("i" + i, X(i), y0 + 27, String(i), { size: 12, c: "soft" }); }); const y1 = y0 + 62; if (st.p != null) { K[st.q].forEach((v, i) => { const x = X(st.p + i); if (st.p + i >= n) { if (x < W - 14) g.box("m" + i, x, y1, u - 5, 32, { t: neg(v), size: 16, bold: true, r: 6, c: "red", fill: "none", dash: true }); return; } const c = st.hit ? C[st.q] : st.bad === i || st.out ? "red" : C[st.q]; g.box("m" + i, x, y1, u - 5, 32, { t: neg(v), size: 16, bold: true, r: 6, c, fill: "tint", on: st.hit || st.bad === i }); }); } if (st.jump) { const L = K[0].length; for (let p = 0, j = 0; p + L <= n; p += L, j++) { g.line("j" + j, X(p) - u / 2 + 4, y0 + 40, X(p + L - 1) + u / 2 - 4, y0 + 40, { c: "red", w: 3 }); } } y = y1 + 26; const rows = K.map((L) => `(${L.map(neg).join(", ")})`); chips("g", rows, (v, i) => (i < st.P.length ? C[i] + "#" : st.q === i ? C[i] + "!" : C[i]), { size: 14, h: 27 }); }
    if (st.done) ans(answer ? ["được", "true"] : ["không được", "false"]);
    g.text("floor", 0, y, "");
  },
};
