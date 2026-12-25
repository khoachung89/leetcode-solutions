const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3941, Password Strength. Every character walks up to a set and is asked whether it was counted already; only newcomers score, by their kind. Viewers play, pause, step or scrub, switch language, change speed and try random passwords.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["bbB1#1a#"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["aA1!"] },
    ex1: { name: ["Lặp lại mãi", "One character again and again"], input: ["$$$$"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 9), () => "abcABC019!@#$"[r(0, 12)]).join("")];
  },
  code: [
    ["đã_gặp = tập rỗng,  điểm = 0", "seen = empty set,  score = 0"],
    ["với mỗi ký tự c:", "for each character c:"],
    ["    nếu c có trong đã_gặp:   bỏ qua", "    if c is in seen:   skip"],
    ["    thêm c vào đã_gặp", "    add c to seen"],
    ["    điểm += 1 (thường), 2 (hoa), 3 (số) hoặc 5 (đặc biệt)", "    score += 1 (lower), 2 (upper), 3 (digit) or 5 (special)"],
    ["return điểm", "return score"],
  ],

  record([S]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const kind = (c) => (/[a-z]/.test(c) ? 0 : /[A-Z]/.test(c) ? 1 : /[0-9]/.test(c) ? 2 : 3), W1 = [1, 2, 3, 5], K = [["chữ thường", "a lowercase letter"], ["chữ hoa", "an uppercase letter"], ["chữ số", "a digit"], ["ký tự đặc biệt", "a special character"]], seen = []; let s = 0; const log = [...S].map((c, i) => { const old = seen.includes(c); if (!old) { seen.push(c); s += W1[kind(c)]; } return { i, c, old, s, seen: S.length < 40 ? [...seen] : [] }; }), answer = s, all = [...S].reduce((t, c) => t + W1[kind(c)], 0), dup = log.find((l) => l.old);
    push(0, ["Mỗi loại ký tự một mức điểm", "Each kind of character has a score"], ["Chữ thường 1, chữ hoa 2, chữ số 3, ký tự đặc biệt <b>5</b>.", "Lowercase 1, uppercase 2, digit 3, special <b>5</b>."], { leg: true });
    push(0, ["Ký tự lặp lại không cộng thêm", "Repeats add nothing"], [`Mật khẩu này được <b>${answer}</b> điểm.`, `This password scores <b>${answer}</b>.`], { leg: true });
    push(1, ["Cộng điểm mọi ký tự?", "Score every character?"], all > answer ? [`Vậy thì được ${all}, quá cao: ký tự ${dup.c} đã được tính <b>hơn một lần</b>.`, `That gives ${all}, too high: ${dup.c} was counted <b>more than once</b>.`] : ["Ở đây không có ký tự nào lặp. Nếu lặp thì sẽ bị <b>tính nhiều lần</b>.", "Nothing repeats here. If it did, it would be <b>counted several times</b>."], { leg: true });
    push(1, ["Dò lại phía trước mỗi lần?", "Look back each time?"], ["Mỗi ký tự dò lại mọi ký tự trước nó: 100.000 ký tự mất <b>5 tỉ</b> lần so sánh.", "Checking all earlier characters every time: 100,000 characters take <b>5 billion</b> comparisons."], {});
    push(2, ["Nhớ những ký tự đã gặp", "Remember what we have seen"], ["Một <b>tập hợp</b> trả lời \"đã gặp chưa?\" ngay lập tức. Nhiều nhất cũng chỉ 66 ký tự khác nhau.", "A <b>set</b> answers \"seen it?\" at once. There are at most 66 different characters."], { up: 0, seen: [], s: 0, lines: [0] });
    log.slice(0, 11).forEach((l) => push(2, l.old ? [`Ký tự ${l.c}: đã gặp`, `Character ${l.c}: seen before`] : [`Ký tự ${l.c}: thêm ${W1[kind(l.c)]} điểm`, `Character ${l.c}: add ${W1[kind(l.c)]}`], l.old ? [`Có trong tập rồi, <b>bỏ qua</b>. Điểm vẫn ${l.s}.`, `Already in the set, <b>skip</b>. The score stays ${l.s}.`] : [`Là ${K[kind(l.c)][0]} mới. Điểm <b>${l.s}</b>.`, `It is ${K[kind(l.c)][1]} not seen yet. Score <b>${l.s}</b>.`], { up: l.i + 1, cur: l.i, old: l.old, seen: l.seen, s: l.s, lines: l.old ? [1, 2] : [1, 3, 4] }));
    end([`Được <b>${answer}</b> điểm.`, `The score is <b>${answer}</b>.`], ["Mỗi ký tự hỏi tập hợp <b>một lần</b>: O(n).", "Each character asks the set <b>once</b>: O(n)."], ["Câu hỏi \"đã gặp chưa?\" gần như luôn cần một <b>tập hợp</b>.", "The question \"seen it already?\" almost always calls for <b>a set</b>."], { up: S.length, seen, s: answer, lines: [5] });
    return { answer, steps, S, W1, KD: [...S].map(kind) };
  },

  draw(st, g, { S, W1, KD, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const C = ["g0", "g1", "g3", "red"], kd = (c) => KD[[...S].indexOf(c)]; if (st.leg) table("k", [["a–z", "A–Z", "0–9", "!@#$"], W1], (v, i, j) => C[j], { max: 66, h: 34 });
    note("n", ["mật khẩu", "password"], { size: 13 }); const L = [...S], first = (i) => L.indexOf(L[i]) === i; cells("s", L, (v, i) => (st.up === undefined ? C[KD[i]] : i === st.cur ? C[KD[i]] + "!" : i < st.up ? (first(i) ? C[KD[i]] : "-") : ""), { idx: false, max: 44 });
    if (st.seen) { note("sn", ["tập đã gặp", "the set of seen characters"], { size: 13 }); if (st.seen.length) chips("t", st.seen.map((c) => `${c} +${W1[kd(c)]}`), (v, i) => C[kd(st.seen[i])] + (st.cur !== undefined && st.seen[i] === L[st.cur] ? "!" : "")); else chips("te", [["rỗng", "empty"]], () => "~"); }
    if (st.s !== undefined && !st.done) chips("c", [[`điểm ${st.s}`, `score ${st.s}`]], () => (st.s === answer ? "g2" : "")); if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
