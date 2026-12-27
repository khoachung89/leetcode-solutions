const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2810, Faulty Keyboard. Reversing twice changes nothing, so keep a flag instead of reversing, and while the text is flipped add new letters to the front of the stored text. Viewers play, pause, step or scrub, switch language, change speed and try random typed strings of 5 to 9 letters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["abidicie"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["string"] },
    ex1: { name: ["Hai chữ i liền nhau", "Two i in a row"], input: ["poiinter"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return ["abcdefgh"[r(0, 7)] + arr(r(4, 8), () => (r(0, 2) ? "abcdefgh"[r(0, 7)] : "i")).join("")];
  },
  code: [
    "text, flipped = deque(), False",
    "for ch in s:",
    "    if ch == \"i\":",
    "        flipped = not flipped",
    "    elif flipped:",
    "        text.appendleft(ch)",
    "    else:",
    "        text.append(ch)",
    "return \"\".join(reversed(text) if flipped else text)",
  ],

  record([s]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length; let brute = ""; for (const c of s) brute = c === "i" ? [...brute].reverse().join("") : brute + c;
    const drop = s.replaceAll("i", ""), k = n - drop.length, m = drop.length; let F = 0, fl = false; for (const c of s) if (c === "i") fl = !fl; else if (fl) F++;
    const slot = Array(n).fill(-1); { let a = F - 1, b = F, q = false; [...s].forEach((c, i) => { if (c === "i") q = !q; else slot[i] = q ? a-- : b++; }); }
    push(0, ["Gõ chữ i là cả dòng bị đảo ngược", "Typing i reverses the whole line"], ["Chữ <b>i</b> không hiện ra mà làm <b>đảo ngược</b> những gì đã gõ. Chữ khác thì nối vào cuối như thường.", "The letter <b>i</b> does not appear; it <b>reverses</b> everything typed so far. Other letters are added at the end as usual."], { i: -1 });
    push(0, [`Màn hình hiện: ${brute}`, `The screen shows: ${brute}`], [`Đó là kết quả sau khi gõ <b>${s}</b>.`, `That is the result of typing <b>${s}</b>.`], { i: n, scr: brute });
    push(1, ["Bỏ hết chữ i là xong?", "Just delete every i?"], drop !== brute ? [`Được <b>${drop}</b>, khác ${brute}. Còn đảo thật mỗi lần gặp i thì phải viết lại cả dòng: <b>O(n²)</b>.`, `That gives <b>${drop}</b>, not ${brute}. Really reversing at every i rewrites the whole line: <b>O(n²)</b>.`] : [`${k ? "Ở đây các lần đảo rốt cuộc không làm đổi gì" : "Ở đây không có chữ i nào"} nên tình cờ đúng. Còn đảo thật mỗi lần gặp i thì phải viết lại cả dòng: <b>O(n²)</b>.`, `${k ? "Here the reversals change nothing in the end" : "Here there is no i at all"}, so it happens to work. Really reversing at every i rewrites the whole line: <b>O(n²)</b>.`], { i: -1, scr: drop, bad: drop !== brute });
    push(1, ["Đừng đảo chữ, đổi chiều đọc", "Do not move letters, change the reading direction"], ["Chỉ nhớ <b>đang đọc chiều nào</b>. Khi đọc ngược, “nối vào cuối” chính là <b>thêm vào đầu</b> của dãy đang lưu.", "Only remember <b>which way we read</b>. While reading backwards, “add at the end” means <b>add at the front</b> of what is stored."], { i: -1, keep: 1 });
    push(2, ["Chưa lưu gì, đọc từ trái sang phải", "Nothing stored, reading left to right"], ["Mũi tên cho biết chiều đọc.", "The arrow shows the reading direction."], { i: -1, dir: 1, lines: [0] });
    let dir = 1; const T = []; [...s].forEach((c, i) => { if (c === "i") { dir = -dir; const r0 = (dir > 0 ? T : [...T].reverse()).join(""); push(2, ["Gõ i: đổi chiều đọc", "Type i: switch the direction"], [`Không chữ nào phải dời chỗ. Màn hình thành <b>${r0}</b>.`, `No letter has to move. The screen now shows <b>${r0}</b>.`], { i, dir, scr: r0, turn: 1, lines: [1, 2, 3] }); return; } if (dir > 0) T.push(c); else T.unshift(c); const r0 = (dir > 0 ? T : [...T].reverse()).join(""); push(2, dir > 0 ? [`Gõ ${c}: thêm vào cuối`, `Type ${c}: add at the back`] : [`Gõ ${c}: thêm vào đầu`, `Type ${c}: add at the front`], [dir > 0 ? `Đang đọc xuôi. Màn hình: <b>${r0}</b>.` : `Đang đọc ngược nên cuối màn hình là <b>đầu dãy</b>. Màn hình: <b>${r0}</b>.`, dir > 0 ? `We read forwards. Screen: <b>${r0}</b>.` : `We read backwards, so the end of the screen is the <b>front of the store</b>. Screen: <b>${r0}</b>.`], { i, dir, scr: r0, lines: dir > 0 ? [1, 6, 7] : [1, 4, 5] }); });
    const answer = (dir > 0 ? T : [...T].reverse()).join(""); if (answer !== brute) throw new Error("recorded run differs from really reversing");
    end([dir > 0 ? `Đọc xuôi: <b>${answer}</b>.` : `Chiều đọc đang ngược, nên đọc từ phải sang: <b>${answer}</b>.`, dir > 0 ? `Read forwards: <b>${answer}</b>.` : `The direction is backwards, so read from the right: <b>${answer}</b>.`], ["Mỗi chữ thêm vào một đầu là xong, chỉ đảo nhiều nhất một lần ở cuối: <b>O(n)</b>.", "Each letter goes to one end, with at most one reversal when finishing: <b>O(n)</b>."], ["Phải đảo đi đảo lại? <b>Đảo lười</b>: chỉ nhớ một cờ, và thêm được ở cả hai đầu. Bài 2381 cũng gộp các thao tác rồi mới làm một lần.", "Reversing again and again? <b>Reverse lazily</b>: keep a flag and be able to add at both ends. Problem 2381 also gathers its operations and applies them once."], { i: n, dir, scr: answer, lines: [8] });
    return { answer, steps, s, n, m, slot };
  },

  draw(st, g, { s, n, m, slot, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    note("l1", ["các phím đã gõ", "keys typed"], { size: 13 });
    cells("k", [...s], (v, i) => (i === st.i ? "g1#" : v === "i" ? "g3" : st.dir && i > st.i ? "g0-" : "g0"), { max: 44, h: 36, idx: false }); y += 4;
    if (st.dir || st.keep) note("l2", ["dãy đang lưu", "stored letters"], { size: 13 }); const c = Math.min(44, (W - 14) / Math.max(5, m)), X = (j) => W / 2 + (j - (m - 1) / 2) * c, yy = y + 20;
    if (st.dir || st.keep) for (let j = 0; j < m; j++) g.box("e" + j, X(j), yy, c - 5, 36, { t: "", r: 7, c: "line", dash: true, fill: "none", layer: 0 });
    if (st.dir) [...s].forEach((v, i) => { if (v !== "i" && i <= st.i) g.box("d" + i, X(slot[i]), yy, c - 5, 36, { t: v, size: 18, bold: true, r: 7, from: [X(slot[i]), yy - 60], ...look(i === st.i ? "g1#" : "g0") }); });
    if (st.dir || st.keep) y += 54; if (st.dir) { const a = X(0) - 14, z = X(m - 1) + 14; g.line("ar", st.dir > 0 ? a : z, y, st.dir > 0 ? z : a, y, { arrow: true, c: st.turn ? "g1" : "g3", w: 3.4 }); } y += 14;
    note("dt", st.dir ? (st.dir > 0 ? ["đọc xuôi", "read forwards"] : ["đọc ngược", "read backwards"]) : [" ", " "], { size: 14, bold: true, c: st.turn ? "g1" : "g3" });
    note("sc", st.scr === undefined ? [" ", " "] : [`màn hình: ${st.scr}`, `screen: ${st.scr}`], { size: 17, bold: true, c: st.bad ? "red" : "g2" });
    if (st.done) ans(answer);
    g.text("floor", 0, y, "");
  },
};
