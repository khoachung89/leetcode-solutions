const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1910, Remove All Occurrences of a Substring. A new occurrence can only appear where two pieces have just been joined. Build the result as a stack and compare only its top with the pattern after each push. Viewers play, pause, step or scrub, switch language, change speed and try random short strings and patterns.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["daabcbaabcbc", "abc"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["axxxxyyyyb", "xy"] },
    ex1: { name: ["Còn sót một chữ", "One letter is left"], input: ["aaaaa", "aa"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const k = r(1, 3), p = arr(k, () => "ab"[r(0, 1)]).join(""); let s = arr(r(1, 4), () => "abc"[r(0, 2)]).join(""); for (let i = r(0, 3); i > 0 && s.length + k <= 13; i--) { const j = r(0, s.length); s = s.slice(0, j) + p + s.slice(j); } return [s, p];
  },
  code: [
    ["kq = chuỗi rỗng          (dùng như ngăn xếp)", "out = empty string          (used as a stack)"],
    ["với mỗi chữ c trong s:", "for each letter c in s:"],
    ["    thêm c vào cuối kq", "    append c to out"],
    ["    m chữ cuối của kq trùng với mẫu:     bỏ m chữ đó", "    the last m letters of out equal the pattern:     drop them"],
    ["trả về kq", "return out"],
  ],

  record([s, p]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, m = p.length, O = [], T = [], sm = n <= 14; let from = 0, rm = 0; for (let i = 0; i < n; i++) { O.push(i); const hit = O.length >= m && O.slice(-m).map((x) => s[x]).join("") === p; if (sm && (hit || i === n - 1 || (s[i] === p[m - 1] && m > 1))) { T.push({ a: from, b: i, O: O.slice(), hit: false }); if (hit) T.push({ b: i, O: O.slice(0, -m), gone: O.slice(-m), hit: true, r: rm + 1 }); from = i + 1; } if (hit) { O.length -= m; rm++; } } const answer = O.map((x) => s[x]).join(""), once = s.split(p).join(""), q = (t) => (t === "" ? "“”" : `“${t}”`), sh = answer.length <= 14 ? q(answer) : "";
    push(0, ["Xoá mẫu cho tới khi không còn", "Remove the pattern until it is gone"], [`Mẫu là <b>${m <= 14 ? q(p) : `chuỗi dài ${num(m)}`}</b>. Lặp lại: xoá lần xuất hiện bên trái nhất. Cuối cùng còn gì?`, `The pattern is <b>${m <= 14 ? q(p) : `${numE(m)} letters long`}</b>. Repeat: remove its leftmost occurrence. What is left?`], { b: -1, O: [] });
    push(0, sh ? [`Còn lại ${sh}`, `${sh} is left`] : ["Phần còn lại", "What is left"], [`Đã xoá ${num(rm)} lần.`, `Removed ${numE(rm)} time${es(rm)}.`], { b: n, O: sm ? O.slice() : [] });
    push(1, ["Tìm và xoá một lượt là xong?", "One pass of removing is enough?"], once !== answer && sm ? [`Xoá một lượt còn ${q(once)}, <b>vẫn chưa xong</b>: hai mảnh dính lại tạo ra mẫu mới. Còn tìm lại từ đầu mỗi lần thì chậm.`, `One pass leaves ${q(once)}, <b>not finished</b>: joined pieces form the pattern again. And searching from the start each time is slow.`] : ["Ở đây thì xong, nhưng hai mảnh dính lại có thể <b>tạo ra mẫu mới</b>. Còn tìm lại từ đầu mỗi lần thì chậm.", "Here it is, but joined pieces may <b>form the pattern again</b>. And searching from the start each time is slow."], { b: -1, O: [], once: once !== answer && sm ? once : null });
    push(2, ["Mẫu mới chỉ hiện ra ở chỗ nối", "New ones appear only at the join"], ["Chép từng chữ sang kết quả. Mẫu nào hoàn thành thì <b>phải kết thúc ở chữ vừa thêm</b>, nên chỉ cần nhìn đoạn cuối.", "Copy letters one by one. Any completed pattern <b>must end at the letter just added</b>, so only the end needs checking."], { b: -1, O: [], lines: [0] });
    if (sm) T.forEach((t) => push(2, t.hit ? [`Đoạn cuối là ${q(p)}: bỏ`, `The end is ${q(p)}: drop it`] : t.a === t.b ? [`Thêm ${s[t.b]}`, `Append ${s[t.b]}`] : [`Thêm ${s.slice(t.a, t.b + 1).split("").join(", ")}`, `Append ${s.slice(t.a, t.b + 1).split("").join(", ")}`], t.hit ? [`Lần xoá thứ ${t.r}. Chữ kế tiếp sẽ <b>nối thẳng</b> vào phần còn lại.`, `Removal number ${t.r}. The next letter <b>joins straight on</b> to what remains.`] : t.O.length >= m ? [`${m} chữ cuối: “${t.O.slice(-m).map((x) => s[x]).join("")}”.`, `The last ${m} letter${es(m)}: “${t.O.slice(-m).map((x) => s[x]).join("")}”.`] : ["Chưa đủ dài để so.", "Too short to compare."], { b: t.b, O: t.O, end: t.hit || t.O.length < m ? 0 : m, ok: !t.hit && t.O.slice(-m).map((x) => s[x]).join("") === p, lines: t.hit ? [3] : [1, 2, 3] })); else push(2, ["Chép và kiểm tra đoạn cuối", "Copy and check the end"], ["Mỗi chữ một lần.", "Once per letter."], { b: n, O: [], lines: [1, 2, 3] });
    end([sh ? `Còn lại <b>${sh}</b>.` : `Còn lại ${num(answer.length)} chữ.`, sh ? `<b>${sh}</b> is left.` : `${numE(answer.length)} letters are left.`], ["Mỗi chữ so nhiều nhất m chữ: <b>O(n · m)</b>, thường nhanh hơn nhiều.", "Each letter compares at most m: <b>O(n · m)</b>, usually far less."], ["Xoá xong thì hai bên dính lại? <b>Ngăn xếp</b> nhớ sẵn phần bên trái.", "Removing makes the sides join? <b>A stack</b> remembers the left side."], { b: n, O: sm ? O.slice() : [], lines: [4] });
    return { answer, steps, s: sm ? s : "", p: p.slice(0, 14), n, m, sm, sh: sh || num(answer.length), answer };
  },

  draw(st, g, { s, p, n, m, sm, sh }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { const u = Math.min(34, (W - 12) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * u, y1 = y + 20, y2 = y + 92; if (m <= 8) { g.text("pl", W / 2 - (m * 24) / 2 - 24, y1, ["mẫu", "pat."], { size: 13, c: "soft" }); [...p].forEach((c, i) => g.box("p" + i, W / 2 + (i - (m - 1) / 2) * 24, y1, 21, 25, { t: c, size: 15, bold: true, r: 5, c: "g3", fill: "tint" })); } const yi = y1 + 44, yo = yi + 58; g.text("kq", 8 + 24, yo - 27, ["kết quả", "result"], { size: 13, c: "soft" }); [...s].forEach((c, i) => { const k = st.O.indexOf(i), out = i > st.b; if (!out) g.box("h" + i, X(i), yi, u - 4, 30, { t: "", r: 5, c: "line", fill: "none", dash: true, layer: 0 }); if (out || k >= 0) { const e = k >= 0 && st.end && k >= st.O.length - st.end; g.box("c" + i, k >= 0 ? X(k) : X(i), k >= 0 ? yo : yi, u - 4, 30, { t: c, size: Math.min(17, u - 6), bold: true, r: 5, c: e ? (st.ok ? "g2" : "g1") : k >= 0 ? "g2" : "g0", fill: "tint", on: e }); } }); y = yo + 24; if (st.once != null) chips("o", [`“${st.once}”`], () => "red", { size: 15, h: 28 }); }
    if (st.done) ans(sh);
    g.text("floor", 0, y, "");
  },
};
