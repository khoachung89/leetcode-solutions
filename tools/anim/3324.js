const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3324, Find the Sequence of Strings Appeared on the Screen. Key 2 can touch only the last letter, so a letter is locked as soon as another follows it. That leaves no real choice, just finish the letters from left to right and write down every screen. Viewers play, pause, step or scrub, switch language, change speed and try random short target words.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["dbca"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["abc"] },
    ex1: { name: ["Toàn chữ a", "Only the letter a"], input: ["aaa"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 4), () => "abcde"[r(0, 4)]).join("")];
  },
  code: [
    ["màn hình = rỗng,   danh sách = rỗng", "screen = empty,   list = empty"],
    ["với mỗi chữ c của chuỗi đích,   từ trái sang phải:", "for each letter c of the target,   left to right:"],
    ["    với mỗi chữ x từ a tới c:", "    for each letter x from a to c:"],
    ["        ghi lại   màn hình + x          (phím 1 cho a,   phím 2 cho các chữ sau)", "        record   screen + x          (key 1 gives a,   key 2 the later ones)"],
    ["    màn hình += c", "    screen += c"],
    ["trả về danh sách", "return the list"],
  ],

  record([t]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const answer = [], sm = t.length <= 6, T = []; let cur = ""; for (let i = 0; i < t.length; i++) { const e = t.charCodeAt(i); for (let x = 97; x <= e; x++) { answer.push(cur + String.fromCharCode(x)); if (sm) T.push({ i, x: String.fromCharCode(x), k: answer.length, one: x === 97, fin: x === e }); } cur += t[i]; } const sh = (w) => (w.length > 14 ? w.slice(0, 13) + "…" : w);
    push(0, ["Bàn phím chỉ có hai phím", "A keyboard with just two keys"], ["Phím 1 thêm chữ <b>a</b> vào cuối. Phím 2 đổi chữ cuối thành <b>chữ kế tiếp</b>. Gõ ít lần nhất.", "Key 1 adds <b>a</b> at the end. Key 2 turns the last letter into <b>the next one</b>. Press as few times as possible."], {});
    push(0, [`Cần ${num(answer.length)} lần bấm`, `It takes ${numE(answer.length)} press${answer.length === 1 ? "" : "es"}`], [`Liệt kê mọi chuỗi hiện ra trên đường tới “${sh(t)}”.`, `List every word shown on the way to “${sh(t)}”.`], { k: sm ? answer.length : 0 });
    push(1, ["Tìm đường bấm ngắn nhất?", "Search for the shortest presses?"], ["Nghe như phải tìm kiếm, nhưng thử hỏi: <b>có lựa chọn nào thật không?</b>", "It sounds like a search, but ask: <b>is there any real choice?</b>"], {});
    push(2, ["Chữ đã có chữ khác theo sau thì bị khóa", "A letter with another after it is locked"], ["Phím 2 chỉ chạm chữ cuối. Vậy phải <b>làm xong từng chữ</b> từ trái sang phải.", "Key 2 touches only the last letter. So <b>finish each letter</b> from left to right."], { k: 0, lines: [0] });
    T.forEach((o) => push(2, [`Phím ${o.one ? 1 : 2}: “${answer[o.k - 1]}”`, `Key ${o.one ? 1 : 2}: “${answer[o.k - 1]}”`], o.fin ? [`Chữ thứ ${num(o.i + 1)} đã đúng là <b>${o.x}</b>.${o.i < t.length - 1 ? " Khóa lại, sang chữ sau." : " Xong!"}`, `Letter ${numE(o.i + 1)} is now <b>${o.x}</b>, as wanted.${o.i < t.length - 1 ? " Lock it and move on." : " Done!"}`] : [`Cần chữ ${t[o.i]}, mới tới ${o.x}. Bấm tiếp phím 2.`, `We need ${t[o.i]} and are at ${o.x}. Press key 2 again.`], { ...o, lines: o.fin ? [2, 3, 4] : [2, 3] })); if (!sm) push(2, ["Làm xong từng chữ", "Finish each letter"], ["Mỗi chữ bấm phím 1 một lần rồi phím 2 nhiều lần.", "Each letter takes key 1 once, then key 2 repeatedly."], { lines: [1, 2, 3, 4] });
    end([`Danh sách có <b>${num(answer.length)}</b> chuỗi.`, `The list has <b>${numE(answer.length)}</b> word${es(answer.length)}.`], ["Bằng đúng cỡ của đầu ra: <b>O(26 × n²)</b> chữ.", "Exactly the output size: <b>O(26 × n²)</b> letters."], ["Trước khi tìm thuật toán, hỏi xem <b>có lựa chọn nào</b> không. Không có thì cứ mô phỏng.", "Before hunting for an algorithm, ask whether <b>any choice exists</b>. If not, simulate."], { k: sm ? answer.length : 0, lines: [5] });
    return { answer, steps, t, ls: sm ? answer : [], sm, cnt: answer.length };
  },

  draw(st, g, { t, ls, sm, cnt }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(target too long to draw)"]); else { note("tn", ["chuỗi đích:", "target:"], { size: 13 }); cells("t", [...t], (_, i) => (st.i != null && i === st.i ? "g3!" : ""), { idx: false, max: 40, h: 32 }); if (st.k != null) { const kw = 128, on = st.x != null; [["phím 1: thêm a", "key 1: add a"], ["phím 2: chữ kế", "key 2: next letter"]].forEach((w, i) => g.box("k" + i, W / 2 + (i ? 1 : -1) * (kw / 2 + 6), y + 18, kw, 30, { t: w, size: 13, bold: true, r: 8, ...look(on && (i === 0) === st.one ? "g1#" : "") })); y += 40; const cur = st.k ? ls[st.k - 1] : ""; note("sn", ["màn hình:", "screen:"], { size: 13 }); if (cur) cells("s", [...cur], (_, i) => (i < cur.length - 1 ? "g2" : on && !st.fin ? "g1!" : "g2!"), { idx: false, max: 40, h: 34 }); else chips("s0", [["trống", "empty"]], () => "-");
    if (st.k) { note("ln", ["đã ghi lại:", "recorded:"], { size: 13 }); chips("z", ls.slice(0, st.k), (_, i) => (i === st.k - 1 && on ? "g1!" : "g0"), { size: 13, h: 25, min: 30 }); } } }
    if (st.done) ans([`${cnt} chuỗi`, `${cnt} word${cnt === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
