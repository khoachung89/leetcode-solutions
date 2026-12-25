const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4106, Find Mismatched Segments Between Two Strings. Two strings stacked letter by letter, marked same or different at every position. The task is just to cut out each unbroken stretch of differences, with one pointer that opens it and one that extends it. Viewers play, pause, step or scrub, switch language, change speed and try random string pairs.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["planeten", "plusnten"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["earth", "empty"] },
    ex1: { name: ["Khác hết", "All different"], input: ["abcd", "bcda"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(4, 10), s = arr(n, () => "abcd"[r(0, 3)]); return [s.join(""), s.map((c) => (r(0, 1) ? c : "abcd"[r(0, 3)])).join("")];
  },
  code: [
    ["i = 0", "i = 0"],
    ["khi i < n:", "while i < n:"],
    ["    nếu s1[i] = s2[i]: i += 1, đi tiếp", "    if s1[i] = s2[i]: i += 1, go on"],
    ["    j = i, tăng j khi s1[j] ≠ s2[j]", "    j = i, move j while s1[j] ≠ s2[j]"],
    ["    thêm cặp [s1[i:j], s2[i:j]]", "    append the pair [s1[i:j], s2[i:j]]"],
    ["    i = j", "    i = j"],
    ["return kết_quả", "return result"],
  ],

  record([a, b]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = a.length, answer = [], seg = [], log = []; let i = 0; while (i < n) { if (a[i] === b[i]) { log.push({ i }); i++; continue; } let j = i; while (j < n && a[j] !== b[j]) j++; answer.push([a.slice(i, j), b.slice(i, j)]); seg.push([i, j - 1]); log.push({ i, j }); i = j; }
    const df = [...a].filter((c, q) => c !== b[q]).length, long = seg.find(([x, y]) => y > x);
    push(0, ["Hai chuỗi đặt chồng lên nhau", "Two strings, one above the other"], ["So từng vị trí: giống nhau hay khác nhau. Mỗi <b>đoạn khác nhau liền mạch, dài nhất có thể</b> được cắt ra thành một cặp.", "Compare position by position: same or different. Every <b>longest unbroken stretch of differences</b> is cut out as a pair."], {});
    push(0, ["Có những đoạn lệch nào?", "Which stretches differ?"], answer.length ? [`Có <b>${answer.length}</b> đoạn: ${answer.slice(0, 6).map(([x, y]) => `${x} / ${y}`).join(", ")}.`, `There ${answer.length === 1 ? "is 1 stretch" : `are ${answer.length} stretches`}: ${answer.slice(0, 6).map(([x, y]) => `${x} / ${y}`).join(", ")}.`] : ["Hai chuỗi giống hệt nhau, <b>không có đoạn nào</b>.", "The strings are identical, so there is <b>none</b>."], { all: true });
    push(1, ["Trả về từng chữ khác nhau?", "Return each differing letter?"], long ? [`Có ${df} vị trí khác nhau, nhưng các vị trí ${long[0]} đến ${long[1]} <b>liền nhau</b> nên phải gộp thành một đoạn.`, `${df} positions differ, but ${long[0]} to ${long[1]} are <b>side by side</b>, so they form one stretch.`] : ["Không được: các vị trí khác nhau <b>đứng liền nhau</b> phải gộp thành một đoạn.", "No: differing positions <b>side by side</b> must be joined into one stretch."], { all: true });
    push(2, ["Biến thành dãy giống / khác", "Turn it into same / different"], ["Chỉ cần nhìn hàng dấu ở giữa: = là giống, ≠ là khác. Việc còn lại là <b>tìm các dải ≠ liền nhau</b>.", "Look only at the middle row: = same, ≠ different. What is left is to <b>find the runs of ≠</b>."], { i: 0, k: 0, lines: [0] });
    let k = 0; log.forEach((l) => { if (l.j) { k++; push(2, [`Vị trí ${l.i}: mở một đoạn`, `Position ${l.i}: open a stretch`], [`${a[l.i]} ≠ ${b[l.i]}. Đặt j ở đây rồi cho nó chạy.`, `${a[l.i]} ≠ ${b[l.i]}. Put j here and let it run.`], { i: l.i, j: l.i, k: k - 1, lines: [1, 3] }); push(2, [`Dừng ở ${l.j}: cắt được ${a.slice(l.i, l.j)} / ${b.slice(l.i, l.j)}`, `Stop at ${l.j}: cut ${a.slice(l.i, l.j)} / ${b.slice(l.i, l.j)}`], [l.j < n ? `Ở ${l.j} hai chữ lại giống nhau. Đoạn dài <b>${l.j - l.i}</b>, i nhảy tới ${l.j}.` : `Hết chuỗi. Đoạn dài <b>${l.j - l.i}</b>.`, l.j < n ? `At ${l.j} the letters agree again. The stretch has length <b>${l.j - l.i}</b>, and i jumps to ${l.j}.` : `End of the strings. The stretch has length <b>${l.j - l.i}</b>.`], { i: l.i, j: l.j, k, cut: true, lines: [3, 4, 5] }); } else push(2, [`Vị trí ${l.i}: giống nhau`, `Position ${l.i}: same`], [`Cả hai đều là ${a[l.i]}, đi tiếp.`, `Both are ${a[l.i]}, move on.`], { i: l.i, k, lines: [1, 2] }); });
    end(answer.length ? [`<b>${answer.length}</b> đoạn lệch, theo thứ tự từ trái sang.`, `<b>${answer.length}</b> stretch${answer.length === 1 ? "" : "es"}, from left to right.`] : ["Danh sách rỗng.", "An empty list."], ["i luôn nhảy tới j, nên mỗi vị trí chỉ được xem một lần: <b>O(n)</b>.", "Since i always jumps to j, each position is seen once: <b>O(n)</b>."], ["Tìm đoạn liền nhau dài nhất: <b>một con trỏ mở, một con trỏ kéo dài</b>, rồi nhảy tới chỗ dừng.", "To find maximal runs: <b>one pointer opens, one extends</b>, then jump to where it stopped."], { all: true, lines: [6] });
    return { answer, steps, a, b, seg, n };
  },

  draw(st, g, { a, b, seg, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const run = st.i !== undefined, now = (q) => run && st.j !== undefined && q >= st.i && q <= (st.cut ? st.j - 1 : st.j), got = (q) => seg.slice(0, st.all ? 99 : st.k || 0).some(([x, y]) => q >= x && q <= y);
    const hue = (q) => (now(q) ? (st.cut ? "g2!" : "g1!") : got(q) ? "g2" : run && q === st.i ? "g0!" : "");
    cells("a", [...a], (v, q) => hue(q), { idx: false }); y -= 6; cells("d", [...a].map((c, q) => (c === b[q] ? "=" : "≠")), (v) => (v === "≠" ? "red" : ""), { idx: false, h: 24, size: 17 }); y -= 6; const c = cells("b", [...b], (v, q) => hue(q));
    if (run) { const at = (q) => Math.min(W - 10, c.X(Math.min(q, n - 1)) + (q >= n ? c.c * .8 : 0)); if (st.j !== undefined && st.j !== st.i) g.tag("j", at(st.j), y, y + 20, "j", "g1"); g.tag("i", at(st.i), y, y + 20, st.j === st.i ? "i = j" : "i", "g0"); } y += 34;
    const m = st.all ? seg.length : st.k; if (m) { note("rn", ["các đoạn đã cắt", "stretches cut out"]); chips("r", answer.slice(0, m).map(([x, z]) => `${x} / ${z}`), () => (st.done ? "g2#" : "g2")); } else if (st.all) chips("r", [["không có đoạn nào", "no stretch"]], () => (st.done ? "g2#" : "-"));
    g.text("floor", 0, y, "");
  },
};
