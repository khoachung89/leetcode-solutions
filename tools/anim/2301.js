const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2301, Match Substring After Replacement. Slide the pattern along the text and let a table say which letters may stand in for which. Viewers play, pause, step or scrub, switch language, change speed and try random strings. It reads like a string matching visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["fool3e7bar", "leet", [["e", "3"], ["t", "7"], ["t", "8"]]] },
    no: { name: ["Không đổi ngược được", "No swapping back"], input: ["fooleetbar", "f00l", [["o", "0"]]] },
    once: { name: ["Mỗi chữ đổi một lần", "One swap per letter"], input: ["abcab", "bb", [["b", "c"], ["c", "a"]]] },
  },
  random() { const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), w = (n, z) => Array.from({ length: n }, () => z[R(0, z.length - 1)]).join(""), M = [["a", "0"], ["a", "1"], ["b", "0"], ["b", "1"], ["b", "a"]].filter(() => Math.random() < 0.45); return [w(R(6, 9), "ab01"), w(R(3, 4), "ab"), M]; },
  code: [
    ["đổi[c] = các ký tự mà c được đổi thành", "swap[c] = characters that c may become"],
    ["với mỗi vị trí bắt đầu i trong s:", "for each start i in s:"],
    ["    với mỗi j: x = s[i + j], c = sub[j]", "    for each j: x = s[i + j], c = sub[j]"],
    ["        cần x = c, hoặc x nằm trong đổi[c]", "        need x = c, or x in swap[c]"],
    ["    khớp hết: return true", "    all fit: return true"],
    ["return false", "return false"],
  ],

  record([s, sub, maps]) {
    const n = s.length, m = sub.length, can = {}; for (const [a, b] of maps) (can[a] = can[a] || new Set()).add(b); const ok = (c, x) => (c === x ? 1 : can[c]?.has(x) ? 2 : 0), small = n <= 11 && m <= 6 && maps.length <= 6, log = []; let at = -1; for (let i = 0; i + m <= n && at < 0; i++) { const r = []; for (let j = 0; j < m; j++) { const k = ok(sub[j], s[i + j]); r.push(k); if (!k) break; } if (small) log.push({ i, r }); if (r.at(-1)) at = i; } const ans = at >= 0; let vr = 1; for (const c of sub) vr *= 1 + [...(can[c] || [])].filter((x) => x !== c).length;
    if (small && vr <= 5000) { let all = [""]; for (const c of sub) all = all.flatMap((p) => [c, ...(can[c] || [])].map((x) => p + x)); if (all.some((w) => s.includes(w)) !== ans) throw new Error("trying every rewritten pattern disagrees"); }
    const steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), f = (x) => String(x).replace(/\B(?=(\d{3})+$)/g, "\u00a0"), e = (x) => String(x).replace(/\B(?=(\d{3})+$)/g, ",");
    push(0, ["Tìm mẫu, được đổi chữ", "Find a pattern, letters may change"], ["Mẫu sub có xuất hiện <b>liền một đoạn</b> trong s không? Mỗi chữ của sub được đổi <b>nhiều nhất một lần</b>, theo bảng cho trước.", "Does the pattern sub appear in s as <b>one unbroken stretch</b>? Each letter of sub may change <b>at most once</b>, by the given table."], small ? { mp: true } : {});
    push(1, ["Viết ra mọi mẫu đổi được?", "Write out every changed pattern?"], small && vr > 1 ? [`Ở đây mẫu đổi được thành <b>${vr} chuỗi</b>. Mỗi chữ có 2 lựa chọn thì mẫu 20 chữ đã hơn <b>một triệu</b>.`, `This pattern has <b>${vr} versions</b>. With 2 choices per letter, 20 letters already give over <b>a million</b>.`] : ["Mỗi chữ có 2 lựa chọn thì mẫu 20 chữ đã có hơn <b>một triệu</b> phiên bản.", "With 2 choices per letter, a pattern of 20 has over <b>a million</b> versions."], small ? { mp: true } : {});
    push(2, ["Hỏi từng cặp chữ", "Ask letter by letter"], ["Không cần viết mẫu mới. Đặt sub lên s, từng cột chỉ hỏi: <b>giống nhau</b>, hoặc <b>bảng cho đổi</b>?", "No need to rewrite anything. Lay sub on s and ask each column: <b>equal</b>, or <b>allowed by the table</b>?"], small ? { mp: true, lines: [0, 2, 3] } : { lines: [0, 2, 3] });
    if (small) log.forEach((l) => { const k = l.r.length - 1, good = l.r[k] > 0, sw = l.r.filter((x) => x === 2).length, c = sub[k], x = s[l.i + k]; push(2, [`Đặt mẫu ở vị trí ${l.i}`, `Pattern at position ${l.i}`], good ? [`<b>Khớp cả ${m} cột</b>` + (sw ? `, trong đó đổi ${sw} chữ.` : ", không phải đổi chữ nào."), `<b>All ${m} columns fit</b>` + (sw ? `, with ${sw} ${sw === 1 ? "letter" : "letters"} changed.` : ", with nothing changed.")] : [`Cột ${k + 1} hỏng: <b>${c} khác ${x}</b> và bảng không cho đổi ${c} thành ${x}. Dời sang phải.`, `Column ${k + 1} fails: <b>${c} is not ${x}</b>, and the table has no ${c} to ${x}. Move right.`], { mp: true, at: l.i, r: l.r, lines: good ? [1, 2, 3, 4] : [1, 2, 3] }); });
    else push(2, ["Trượt mẫu dọc theo s", "Slide the pattern along s"], ["Hỏng một cột là <b>dời ngay</b> sang vị trí sau.", "One bad column and the pattern <b>moves on</b>."], { lines: [1, 2, 3, 4] });
    const F = small ? { mp: true, end: true, ...(ans ? { at, r: log.at(-1).r } : {}) } : {}; push(3, ans ? ["Kết quả: true", "Result: true"] : ["Kết quả: false", "Result: false"], ans ? [`Mẫu nằm vừa ở vị trí <b>${f(at)}</b>.`, `The pattern fits at position <b>${e(at)}</b>.`] : ["Không vị trí nào <b>khớp hết</b>.", "No position <b>fits all the way</b>."], ans ? { ...F, lines: [4] } : { ...F, lines: [5] });
    push(3, ["Chi phí", "Cost"], ["Nhiều nhất <b>độ dài s × độ dài sub</b> phép so, mỗi phép tra bảng một lần.", "At most <b>length of s × length of sub</b> checks, one table look-up each."], F);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi được phép đổi chữ, <b>đổi cách so sánh</b> thay vì sinh ra mọi chuỗi.", "When letters may change, <b>change the comparison</b> instead of generating every string."], F);
    return { answer: ans, steps, s, sub, maps, n, m, small };
  },

  draw(st, g, { s, sub, maps, n, m, small }) {
    const { W } = g; if (!small) { g.text("big", W / 2, 60, [`s dài ${n}, sub dài ${m}`, `s has ${n}, sub has ${m}`], { size: 16 }); g.text("floor", 0, 200, ""); return; }
    const u = Math.min(66, (W - 8) / Math.max(n, m)), X = (i) => W / 2 + (i - (n - 1) / 2) * u, i0 = st.at ?? 0, r = st.r || []; [...s].forEach((c, i) => { const k = st.r && i >= i0 && i < i0 + r.length ? r[i - i0] : -1; g.text("i" + i, X(i), 12, String(i), { size: 14, c: "soft" }); g.box("s" + i, X(i), 44, u - 5, 40, { t: c, size: 19, bold: true, c: k < 0 ? "g0" : k ? (k === 2 ? "g3" : "g2") : "red", fill: "tint", on: k >= 0, r: 6 }); });
    [...sub].forEach((c, j) => { const k = j < r.length ? r[j] : -1, x = X(i0 + j); g.box("p" + j, x, 122, u - 5, 40, { t: c, size: 19, bold: true, c: k < 0 ? (st.r ? "line" : "g1") : k ? (k === 2 ? "g3" : "g2") : "red", fill: k < 0 && st.r ? "pane" : "tint", r: 6 }); if (k >= 0) g.line("l" + j, x, 68, x, 98, { c: k ? (k === 2 ? "g3" : "g2") : "red", w: 4, dash: !k }); }); g.text("t", W / 2, 168, st.r ? ["xanh: giống, tím: đổi được, đỏ: hỏng", "green: equal, purple: swap, red: fails"] : ["hàng trên: s, hàng dưới: mẫu sub", "top row: s, bottom row: the pattern sub"], { size: 14 });
    g.text("mt", W / 2, 202, maps.length ? ["Bảng đổi chữ", "Allowed changes"] : ["Bảng đổi chữ trống", "No changes allowed"], { size: 14, c: "g3", bold: true }); const z = Math.min(78, (W - 6) / Math.max(1, maps.length)); maps.forEach(([a, b], i) => { let u2 = false; r.forEach((k, j) => { if (k === 2 && sub[j] === a && s[i0 + j] === b) u2 = true; }); g.box("m" + i, W / 2 + (i - (maps.length - 1) / 2) * z, 234, z - 6, 32, { t: `${a} → ${b}`, size: 15, bold: true, c: "g3", fill: u2 ? "tint" : "pane", on: u2, r: 6 }); }); g.text("floor", 0, 258, "");
  },
};
