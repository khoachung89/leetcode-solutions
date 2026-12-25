const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3889, Mirror Frequency Distance. There are only 13 letter pairs and 5 digit pairs. Count every character once, then compare the two counts of each pair; walking only the first half counts no pair twice. Viewers play, pause, step or scrub, switch language, change speed and try random words.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["azab8a10b"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["ab1z9"] },
    ex1: { name: ["Cân bằng hoàn toàn", "Perfectly balanced"], input: ["byby"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 12), () => "abcmnxyz0189"[r(0, 11)]).join("")];
  },
  code: [
    ["lần[c] = số lần xuất hiện của mỗi ký tự", "count[c] = how often each character appears"],
    ["tổng = 0", "total = 0"],
    ["với i = 0 → 12:   tổng += |lần[chữ thứ i] − lần[chữ thứ 25 − i]|", "for i = 0 → 12:   total += |count[letter i] − count[letter 25 − i]|"],
    ["với i = 0 → 4:    tổng += |lần[số i] − lần[số 9 − i]|", "for i = 0 → 4:    total += |count[digit i] − count[digit 9 − i]|"],
    ["return tổng", "return total"],
  ],

  record([S]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const C = {}; for (const c of S) C[c] = (C[c] || 0) + 1; const mir = (c) => (c >= "a" ? String.fromCharCode(219 - c.charCodeAt()) : String(9 - +c)), all = [..."abcdefghijklm", ..."01234"], P = all.map((c) => [c, C[c] || 0, C[mir(c)] || 0, mir(c)]).filter((p) => p[1] + p[2]), D = P.map((p) => Math.abs(p[1] - p[2])), answer = D.reduce((a, b) => a + b, 0), ds = D.filter(Boolean);
    push(0, ["Mỗi ký tự có một bản soi gương", "Every character has a mirror"], ["a với z, b với y, … và 0 với 9, 1 với 8, … Mỗi màu là <b>một cặp</b>.", "a with z, b with y, … and 0 with 9, 1 with 8, … Each colour is <b>one pair</b>."], {});
    push(0, ["Cộng độ chênh của từng cặp", "Add up each pair's difference"], [`Lấy độ chênh <b>số lần xuất hiện</b> của hai ký tự trong cặp. Tổng ở đây: <b>${answer}</b>.`, `Take the difference between <b>how often</b> the two characters appear. The total here: <b>${answer}</b>.`], { k: 0 });
    push(1, ["Cộng cho từng ký tự gặp được?", "Add for every character met?"], ["Khi cả a và z đều có mặt, cặp đó sẽ bị <b>tính hai lần</b>.", "When both a and z are present, that pair would be <b>counted twice</b>."], {});
    push(1, ["Đếm lại cho mỗi ký tự?", "Recount for every character?"], ["Chuỗi dài 500.000: mỗi lần đếm lại là một lần <b>đọc cả chuỗi</b>. Đếm một lượt là đủ.", "The string may hold 500,000 characters and each recount <b>reads it all</b>. One count is enough."], {});
    push(2, ["Đếm một lượt", "Count once"], [`Các ký tự có mặt thuộc <b>${P.length} cặp</b>.`, `The characters present belong to <b>${P.length} pair${es(P.length)}</b>.`], { k: 0, lines: [0, 1] });
    let s = 0; P.slice(0, 9).forEach((p, i) => { s += D[i]; push(2, [`Cặp ${p[0]} và ${p[3]}: chênh ${D[i]}`, `Pair ${p[0]} and ${p[3]}: gap ${D[i]}`], [`|${p[1]} − ${p[2]}| = <b>${D[i]}</b>. ${D[i] ? `Tổng là <b>${s}</b>.` : "Cân bằng, không thêm gì."}`, `|${p[1]} − ${p[2]}| = <b>${D[i]}</b>. ${D[i] ? `The total is <b>${s}</b>.` : "Balanced, nothing to add."}`], { k: i + 1, at: i, s, lines: [p[0] >= "a" ? 2 : 3] }); });
    push(2, ["Các cặp vắng mặt", "Pairs that never appear"], ["Cả hai số lần đều là 0, chênh <b>0</b>. Không cần xét riêng.", "Both counts are 0, the gap is <b>0</b>. No special case needed."], { k: P.length, s: answer, lines: [2, 3] });
    end([ds.length > 1 && ds.length < 9 ? `${ds.join(" + ")} = <b>${answer}</b>.` : `Tổng là <b>${answer}</b>.`, ds.length > 1 && ds.length < 9 ? `${ds.join(" + ")} = <b>${answer}</b>.` : `The total is <b>${answer}</b>.`], ["Đọc chuỗi <b>một lượt</b>, rồi 18 phép trừ.", "Read the string <b>once</b>, then 18 subtractions."], ["Khi mọi thứ đi theo cặp, chỉ duyệt <b>một nửa</b> để mỗi cặp tính đúng một lần.", "When things come in pairs, walk only <b>one half</b> so each pair counts once."], { k: P.length, s: answer, lines: [4] });
    return { answer, steps, S, P, D };
  },

  draw(st, g, { S, P, D, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const pal = ["g0", "g1", "g2", "g3", "g4"], K = (c) => pal[P.findIndex((p) => p[0] === c || p[3] === c) % 5], hot = st.at != null ? P[st.at] : null;
    note("sn", ["chuỗi s", "the string s"], { size: 13 }); cells("s", [...S], (c) => K(c) + (hot ? (c === hot[0] || c === hot[3] ? "!" : "-") : ""), { max: 40, h: 34, idx: false });
    if (st.k != null) { const f = (v, i, j) => (j === st.at ? pal[j % 5] + (i === 4 ? "#" : "!") : i === 0 || i === 3 ? pal[j % 5] : i === 4 && j < st.k ? "g2" : ""); table("t", [P.map((p) => p[0]), P.map((p) => p[1]), P.map((p) => p[2]), P.map((p) => p[3]), P.map((p, j) => (j < st.k ? D[j] : "·"))], f, { side: [["ký tự", "char"], ["lần", "count"], ["lần", "count"], ["gương", "mirror"], ["chênh", "gap"]], sw: 50, max: 46, h: 30 }); }
    if (st.s != null) chips("tt", [[`tổng = ${st.s}`, `total = ${st.s}`]], () => "g2"); if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
