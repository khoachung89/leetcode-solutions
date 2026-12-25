const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2840, Check if Strings Can be Made Equal With Operations II. A swap over an even distance never leaves its own side: even places stay even, odd stay odd. Inside each side any order can be reached. So compare the letters on the even places, then those on the odd places. Viewers play, pause, step or scrub, switch language, change speed and try random pairs of short strings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["bacades", "sacebad"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["abcdba", "cabdab"] },
    ex1: { name: ["Đủ chữ mà vẫn không được", "Same letters, still no"], input: ["abcde", "baced"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(3, 8), a = arr(n, () => "abcde"[r(0, 4)]), b = [...a]; for (let z = 0; z < 5; z++) { const i = r(0, n - 1), j = r(0, n - 1); if ((i - j) % 2 === 0 || r(0, 9) === 0) { const t = b[i]; b[i] = b[j]; b[j] = t; } } return [a.join(""), b.join("")];
  },
  code: [
    ["đếm chẵn[],   đếm lẻ[] = toàn 0", "even[],   odd[] counts = all 0"],
    ["với mỗi vị trí i:", "for each place i:"],
    ["    nhóm theo i chẵn hay lẻ:     đếm[s1[i]] += 1,     đếm[s2[i]] −= 1", "    pick the group by i even or odd:     count[s1[i]] += 1,     count[s2[i]] −= 1"],
    ["trả về mọi ô đếm đều bằng 0", "return every count is 0"],
  ],

  record([s, t]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, sm = n <= 10, bag = (x, p) => [...x].filter((_, i) => i % 2 === p).sort().join(""), E = [bag(s, 0), bag(t, 0)], O = [bag(s, 1), bag(t, 1)], e = E[0] === E[1], o = O[0] === O[1], answer = e && o, all = [...s].sort().join("") === [...t].sort().join("");
    push(0, ["Đổi chỗ hai chữ cách nhau số chẵn", "Swap letters an even distance apart"], ["Đổi bao nhiêu lần cũng được, trên chuỗi nào cũng được. Có làm hai chuỗi <b>giống nhau</b> được không?", "As often as you like, in either string. Can the two be made <b>equal</b>?"], {});
    push(0, answer ? ["Được", "Yes, they can"] : ["Không được", "No, they cannot"], answer ? ["Đổi vài lần là khớp.", "A few swaps make them match."] : ["Có chữ không bao giờ sang được chỗ cần tới.", "Some letter can never reach its place."], {});
    push(1, ["Chỉ cần cùng bộ chữ cái?", "Is having the same letters enough?"], all && !answer ? ["Hai chuỗi này có <b>đúng cùng bộ chữ</b> mà vẫn không được.", "These two have <b>exactly the same letters</b>, and still it fails."] : ["Chưa đủ: \"ab\" và \"ba\" cùng bộ chữ nhưng <b>không đổi được</b>.", "Not enough: \"ab\" and \"ba\" share their letters but <b>cannot match</b>."], {});
    push(2, ["Chẵn ở lại chẵn, lẻ ở lại lẻ", "Even stays even, odd stays odd"], ["Đổi cách nhau số chẵn thì vị trí <b>không đổi tính chẵn lẻ</b>. Trong mỗi nhóm, thứ tự nào cũng xếp được.", "An even distance <b>never changes parity</b>. Within each group any order can be reached."], { col: true, lines: [0, 1] });
    if (sm) { push(2, e ? ["Nhóm chẵn: khớp", "Even places: a match"] : ["Nhóm chẵn: lệch", "Even places: a mismatch"], e ? [`Cả hai đều là <b>${E[0]}</b>.`, `Both hold <b>${E[0]}</b>.`] : [`<b>${E[0]}</b> khác <b>${E[1]}</b>.`, `<b>${E[0]}</b> is not <b>${E[1]}</b>.`], { col: true, g0: 0, bag: E, ok: e, lines: [1, 2] }); if (n > 1) push(2, o ? ["Nhóm lẻ: khớp", "Odd places: a match"] : ["Nhóm lẻ: lệch", "Odd places: a mismatch"], o ? [`Cả hai đều là <b>${O[0]}</b>.`, `Both hold <b>${O[0]}</b>.`] : [`<b>${O[0]}</b> khác <b>${O[1]}</b>.`, `<b>${O[0]}</b> is not <b>${O[1]}</b>.`], { col: true, g0: 1, bag: O, ok: o, lines: [1, 2] }); if (answer) { const c = [...s]; let q = 0; for (let i = 0; i < n; i++) if (c[i] !== t[i]) { let j = i + 2; while (c[j] !== t[i] || c[j] === t[j]) { j += 2; if (j >= n) { j = i + 2; while (c[j] !== t[i]) j += 2; break; } } [c[i], c[j]] = [c[j], c[i]]; q++; push(2, [`Đổi vị trí ${i} và ${j}`, `Swap places ${i} and ${j}`], [`Cách nhau ${j - i}, là số chẵn. Vị trí ${i} đã khớp.`, `They are ${j - i} apart, an even distance. Place ${i} now matches.`], { col: true, c: c.join(""), sw: [i, j], lines: [3] }); } } } else push(2, ["Đếm hai nhóm riêng", "Count the two groups apart"], ["Cộng theo chuỗi thứ nhất, trừ theo chuỗi thứ hai.", "Add for the first string, subtract for the second."], { lines: [1, 2] });
    end(answer ? ["Làm giống nhau <b>được</b>.", "They <b>can</b> be made equal."] : ["<b>Không</b> làm giống nhau được.", "They <b>cannot</b> be made equal."], ["Đếm một lượt: <b>O(n)</b>.", "One counting pass: <b>O(n)</b>."], ["Gặp phép biến đổi? Hỏi <b>điều gì không bao giờ đổi</b> và nó làm được gì trong khuôn đó.", "Given an operation? Ask <b>what never changes</b> and what it can reach within that."], { col: true, c: answer ? t : s, fin: true, lines: [3] });
    return { answer, steps, s, t, sm, answer };
  },

  draw(st, g, { s, t, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(strings too long to draw)"]); else { const c = st.c || s, lk = (i) => { const b = "g" + (i % 2); if (!st.col) return ""; if (st.g0 != null) return i % 2 === st.g0 ? b + "!" : "-"; if (st.sw) return st.sw.includes(i) ? b + "!" : c[i] === t[i] ? "g2" : b; if (st.fin) return c[i] === t[i] ? "g2" : b; return b; }; y += 34; const top = y, C = cells("a", [...c], (_, i) => lk(i), { max: 42, idx: false }); if (st.sw) g.line("sw", C.X(st.sw[0]), top - 2, C.X(st.sw[1]), top - 2, { c: "g3", w: 3, bend: 22 }); cells("t", [...t], (_, i) => (st.sw ? (c[i] === t[i] ? "g2" : "") : lk(i)), { max: 42 }); if (st.bag) chips("bg", st.bag.map((v, i) => [`chuỗi ${i + 1}: ${v}`, `string ${i + 1}: ${v}`]), () => (st.ok ? "g2!" : "red!"), { size: 14 }); else if (st.col) note("nn", ["xanh: vị trí chẵn; cam: vị trí lẻ", "blue: even places; orange: odd places"], { size: 12.5 }); }
    if (st.done) ans(answer ? ["được", "yes"] : ["không được", "no"]);
    g.text("floor", 0, y, "");
  },
};
