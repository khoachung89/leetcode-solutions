const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3692, Majority Frequency Characters. Count twice: first how often each letter appears, then how many letters share each count. The count shared by the most letters wins, and a tie goes to the larger count. Viewers play, pause, step or scrub, switch language, change speed and try random strings of 6 to 11 letters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["abacadbaec"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["aaabbbccdddde"] },
    ex1: { name: ["Mọi chữ chung một nhóm", "All letters in one group"], input: ["abcd"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(6, 11), () => "aaabbbccdefg"[r(0, 11)]).join("")];
  },
  code: [
    "freq = Counter(s)",
    "groups = {}",
    "for ch in sorted(freq):",
    "    groups.setdefault(freq[ch], []).append(ch)",
    "best = max(groups, key=lambda f: (len(groups[f]), f))",
    "return \"\".join(groups[best])",
  ],

  record([s]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const A = [...s], n = A.length, f = {}; A.forEach((c) => { f[c] = (f[c] || 0) + 1; });
    const letters = Object.keys(f).sort(), gm = new Map(); letters.forEach((c) => gm.has(f[c]) ? gm.get(f[c]).push(c) : gm.set(f[c], [c]));
    const G = [...gm], S = []; let b = -1; G.forEach(([q, l], i) => { const old = b, tie = old >= 0 && l.length === G[old][1].length, up = old < 0 || l.length > G[old][1].length || (tie && q > G[old][0]); if (up) b = i; S.push({ i, q, l, old, tie, up, b }); });
    const answer = G[b][1].join(""), sorted = [...G].sort((x, z) => z[1].length - x[1].length || z[0] - x[0])[0]; if (sorted[1].join("") !== answer) throw new Error("recorded run differs from sorting the groups");
    const top = Math.max(...G.map((x) => x[0])), topL = gm.get(top), bf = G[b][0], bl = G[b][1], trap = top !== bf, tm = (q) => `${q} time${es(q)}`, lt = (q) => `${q} letter${es(q)}`;
    push(0, ["Nhóm chữ có cùng số lần xuất hiện", "Letters that appear equally often"], ["Các chữ xuất hiện <b>cùng số lần</b> thì chung một nhóm. Tìm nhóm có <b>nhiều chữ nhất</b>; hòa thì lấy nhóm xuất hiện nhiều lần hơn.", "Letters that appear <b>equally often</b> form a group. Find the group with <b>the most letters</b>; on a tie, take the one that appears more often."]);
    push(0, [`Đáp án của ví dụ này là "${answer}"`, `The answer here is "${answer}"`], [`${bl.length > 1 ? `Có ${bl.length} chữ cùng` : "Chỉ một chữ"} xuất hiện ${bf} lần. Thứ tự các chữ trong đáp án tùy ý.`, `${lt(bl.length)} appear${bl.length === 1 ? "s" : ""} ${tm(bf)}${bl.length > 1 ? " each" : ""}. The letters may come in any order.`], { win: bl });
    push(1, trap ? [`Lấy chữ xuất hiện nhiều nhất: "${topL.join("")}", sai`, `Take the most frequent letter: "${topL.join("")}", wrong`] : ["Đếm một lần là chưa đủ", "Counting once is not enough"], trap ? [`Xuất hiện ${top} lần, nhưng nhóm này chỉ có <b>${topL.length} chữ</b>. Đề hỏi nhóm <b>đông chữ</b>, không hỏi chữ xuất hiện nhiều.`, `It appears ${tm(top)}, but that group has only <b>${lt(topL.length)}</b>. The question is about the <b>largest group</b>, not the most frequent letter.`] : ["Biết mỗi chữ có mấy lần vẫn chưa biết <b>nhóm nào đông</b>.", "Knowing each letter's count does not yet say <b>which group is largest</b>."], trap ? { bad: topL } : {});
    push(1, ["Đếm hai tầng", "Count on two levels"], ["Tầng một: mỗi <b>chữ</b> xuất hiện mấy lần. Tầng hai: mỗi <b>số lần</b> có những chữ nào.", "Level one: how often does each <b>letter</b> appear? Level two: which letters share each <b>count</b>?"]);
    push(2, ["Tầng một: đếm từng chữ", "Level one: count each letter"], [`${n} chữ cái, ${letters.length} chữ khác nhau.`, `${n} character${es(n)}, ${letters.length} different letter${es(letters.length)}.`], { lv: 1, lines: [0] });
    push(2, ["Tầng hai: gom theo số lần", "Level two: group by count"], [`Có ${G.length} nhóm. Giờ so các nhóm với nhau.`, `${G.length} group${es(G.length)}. Now compare them.`], { lv: 2, b: -1, lines: [1, 2, 3] });
    S.forEach((q) => { const o = q.old >= 0 ? G[q.old] : null; push(2, q.up ? [`Nhóm ${q.q} lần: ${q.l.length} chữ, đang dẫn đầu`, `Group of ${q.q}: ${lt(q.l.length)}, now leading`] : [`Nhóm ${q.q} lần: ${q.l.length} chữ, không hơn`, `Group of ${q.q}: ${lt(q.l.length)}, not better`], !o ? ["Nhóm đầu tiên nên tạm giữ.", "The first group, so keep it for now."] : q.tie ? [`Hòa ${q.l.length} chữ. Xét số lần: ${q.q} ${q.up ? ">" : "<"} ${o[0]}, nên <b>${q.up ? "đổi" : "giữ nguyên"}</b>.`, `A tie at ${lt(q.l.length)}. Compare counts: ${q.q} ${q.up ? ">" : "<"} ${o[0]}, so <b>${q.up ? "switch" : "keep the old one"}</b>.`] : [`${q.l.length} ${q.up ? ">" : "<"} ${o[1].length} chữ, nên <b>${q.up ? "đổi" : "giữ nguyên"}</b>. Chưa cần xét số lần.`, `${q.l.length} ${q.up ? ">" : "<"} ${lt(o[1].length)}, so <b>${q.up ? "switch" : "keep the old one"}</b>. The counts do not matter yet.`], { lv: 2, at: q.i, b: q.b, lines: [4] }); });
    end([`Nhóm đông nhất: <b>"${answer}"</b>, mỗi chữ ${bf} lần.`, `The largest group: <b>"${answer}"</b>, ${tm(bf)} each.`], ["Đếm một lượt; sau đó chỉ còn tối đa 26 chữ: <b>O(n)</b> thời gian.", "One pass to count; after that at most 26 letters remain: <b>O(n)</b> time."], ["Câu hỏi về \"cùng số lần\"? <b>Đảo bảng đếm</b>: từ số lần ra danh sách chữ. Hai tiêu chí thì so theo <b>cặp</b>.", "A question about \"equally often\"? <b>Invert the counts</b>: from count to letters. With two criteria, compare <b>pairs</b>."], { lv: 2, b, win: bl, lines: [5] });
    return { answer, steps, A, f, letters, G };
  },

  draw(st, g, { A, f, letters, G, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 4; const W2 = st.win, cur = st.at >= 0 ? G[st.at][1] : [];
    cells("a", A, (v) => (W2 ? (W2.includes(v) ? "g2#" : "line") : st.bad ? (st.bad.includes(v) ? "red#" : "line") : cur.includes(v) ? "g1#" : "g0"), { idx: false, max: 44 }); y += 6;
    if (st.lv === 1) { note("h1", ["mỗi chữ mấy lần", "how often each letter appears"], { size: 13.5, c: "soft" }); chips("c", letters.map((c) => `${c} × ${f[c]}`), () => "g0", { min: 56 }); }
    if (st.lv === 2) { note("h2", ["số lần → các chữ", "count → letters"], { size: 13.5, c: "soft" }); table("t", G.map((q) => q[1]), (v, i) => (i === st.b ? "g2#" : i === st.at ? "g1#" : "g0"), { side: G.map((q) => [`${q[0]} lần`, `${q[0]} ×`]), sw: 52, max: 44, h: 38 }); if (!st.done) note("m", st.b >= 0 ? [`dẫn đầu: ${G[st.b][1].length} chữ, ${G[st.b][0]} lần`, `leading: ${G[st.b][1].length} letter${G[st.b][1].length > 1 ? "s" : ""}, ${G[st.b][0]} ×`] : [" ", " "], { size: 14.5, bold: true, c: "g2" }); }
    if (st.done) ans(`"${answer}"`);
    g.text("floor", 0, y, "");
  },
};
