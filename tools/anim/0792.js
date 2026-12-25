const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 792, Number of Matching Subsequences. Read the long text once and let all words advance together. Each word waits in the room of the letter it needs next. When a letter comes up, only the words in that room move. Viewers play, pause, step or scrub, switch language, change speed and try random a short text and a few words.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["abcacb", ["acb", "bb", "ca", "cab", "abd"]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["abcde", ["a", "bb", "acd", "ace"]] },
    ex1: { name: ["Các từ trùng nhau", "Repeated words"], input: ["aaa", ["a", "a", "aa", "aaa", "aaaa"]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const w = (n) => arr(n, () => "abcd"[r(0, 3)]).join(""); return [w(r(1, 10)), arr(r(1, 5), () => w(r(1, 4)))];
  },
  code: [
    ["phòng[c] = các từ đang chờ chữ c (lúc đầu: chữ đầu tiên)", "room[c] = words waiting for letter c (at first: their first letter)"],
    ["với mỗi chữ c của s:", "for each letter c of s:"],
    ["    lấy hết các từ trong phòng[c] ra", "    take every word out of room[c]"],
    ["    mỗi từ tiến một chữ:", "    each word moves on one letter:"],
    ["        hết từ thì đếm,     còn thì sang phòng của chữ kế tiếp", "        finished: count it,     else go to the room of its next letter"],
    ["trả về số đếm", "return the count"],
  ],

  record([s, W0]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, k = W0.length, sm = n <= 14 && k <= 7 && W0.every((w) => w.length <= 10), p = W0.map(() => 0), S = [], R = {}; let answer = 0; W0.forEach((w, i) => { (R[w[0]] = R[w[0]] || []).push(i); }); [...s].forEach((c, j) => { const q = R[c] || []; R[c] = []; let dn = 0; q.forEach((i) => { p[i]++; if (p[i] === W0[i].length) { answer++; dn++; } else (R[W0[i][p[i]]] = R[W0[i][p[i]]] || []).push(i); }); if (sm) S.push({ j, c, q, p: [...p], dn, f: answer }); }); const L = W0.reduce((a, w) => a + w.length, 0), z = W0.map(() => 0), nm = (q) => q.map((i) => W0[i]).join(", "), LN = { f: null };
    push(0, ["Từ nào ẩn trong chuỗi?", "Which words hide in the text?"], ["Xóa bớt chữ của chuỗi trên cùng (không đổi thứ tự) thì ghép ra được <b>bao nhiêu từ</b> trong danh sách?", "By deleting letters of the top text (keeping the order), <b>how many words</b> of the list can you get?"], { j: -1, p: z });
    push(0, [`Được ${num(answer)} trên ${num(k)} từ`, `${numE(answer)} of ${numE(k)} words`], ["Từ trùng nhau vẫn đếm riêng.", "Repeated words are counted separately."], { j: -1, p: z, all: 1 });
    push(1, ["Mỗi từ dò lại cả chuỗi?", "Scan the text again for every word?"], [`Đúng, nhưng tới ${num(n * k)} lượt nhìn ở đây. Với chuỗi 50.000 chữ và 5.000 từ thì là <b>250 triệu</b>, mà lần nào cũng đọc <b>đúng chuỗi ấy</b>.`, `Correct, but up to ${numE(n * k)} looks here. With 50,000 letters and 5,000 words it is <b>250 million</b>, reading <b>the very same text</b> each time.`], { j: -1, p: z });
    push(2, ["Đọc một lần, mọi từ cùng tiến", "Read once, all words move together"], ["Mỗi từ chỉ cần nhớ <b>đang chờ chữ nào</b>. Xếp các từ chờ cùng một chữ vào chung một phòng. Chữ nào hiện ra thì chỉ <b>mở phòng của chữ đó</b>.", "A word only remembers <b>which letter it waits for</b>. Words waiting for the same letter share a room. When a letter comes up, <b>open just that room</b>."], { j: -1, p: z, w: 1, lines: [0] });
    if (sm) S.forEach((t) => push(2, t.q.length ? [`Chữ "${t.c}": ${t.q.length} từ tiến lên`, `Letter "${t.c}": ${t.q.length} word${es(t.q.length)} move${t.q.length > 1 ? "" : "s"} on`] : [`Chữ "${t.c}": không ai chờ`, `Letter "${t.c}": nobody waits`], t.q.length ? [`${nm(t.q)}.${t.dn ? ` <b>${t.dn} từ xong</b>.` : ""}`, `${nm(t.q)}.${t.dn ? ` <b>${t.dn} finished</b>.` : ""}`] : ["Phòng trống, bỏ qua luôn.", "The room is empty, go on at once."], { j: t.j, p: t.p, q: t.q, w: 1, f: t.f, lines: t.q.length ? [1, 2, 3, 4] : [1] })); else push(2, ["Đọc hết chuỗi", "Read the whole text"], [`${num(n)} chữ, ${num(k)} từ.`, `${numE(n)} letters, ${numE(k)} words.`], { j: -1, p: z, lines: [1, 2, 3, 4] });
    end([`Có <b>${num(answer)}</b> từ ghép được.`, `<b>${numE(answer)}</b> word${es(answer)} can be made.`], ["Mỗi từ chỉ chuyển phòng một lần cho mỗi chữ của nó: <b>O(độ dài s + tổng độ dài các từ)</b>.", "A word changes rooms once per letter of its own: <b>O(length of s + total length of the words)</b>."], ["Nhiều việc cùng đọc một dữ liệu thì <b>đọc một lần</b>, và xếp việc theo thứ nó đang chờ.", "When many jobs read the same data, <b>read it once</b> and file each job under what it waits for."], { j: n, p: [...p], f: answer, all: 1 });
    return { answer, steps, s: sm ? s : "", V: sm ? W0 : [], ok: sm ? W0.map((w, i) => p[i] === w.length) : [], sm, k, answer };
  },

  draw(st, g, { s, V, ok, sm, k, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(quá dài để vẽ)", "(too long to draw)"]); else { cells("s", [...s], (v, i) => (i === st.j ? "g1!" : i < st.j ? "soft-" : ""), { idx: false, max: 32, h: 34, size: 17 }); y += 6; const mx = Math.max(...V.map((w) => w.length)), u = Math.min(27, (W - 100) / mx), x0 = Math.max(10, (W - mx * u - 92) / 2), xr = x0 + mx * u + 14; note("hd", st.w ? ["mỗi từ và chữ nó đang chờ", "each word and the letter it waits for"] : [" ", " "], { size: 12.5, c: "soft" }); V.forEach((w, i) => { const cy = y + 17 + i * 35, mv = (st.q || []).includes(i), pi = st.p[i], fin = pi === w.length || (st.all && ok[i]); [...w].forEach((c, q) => { const got = q < pi || (st.all && ok[i]); g.box("w" + i + "_" + q, x0 + (q + 0.5) * u, cy, u - 3, 28, { t: c, size: 16, bold: true, r: 5, c: fin ? "g2" : got ? "g0" : "line", fill: got ? "tint" : "pane", on: mv && q === pi - 1 }); }); const bad = st.all && !ok[i]; if (st.w || st.all) g.text("t" + i, xr, cy, fin ? g.t(["✓ xong", "✓ done"]) : bad ? g.t(["✗ không được", "✗ no"]) : g.t(["chờ ", "needs "]) + w[pi], { size: 13.5, a: "start", bold: true, c: fin ? "g2" : bad ? "red" : mv ? "g1" : "soft" }); }); y += V.length * 35 + 6; note("ct", st.f != null ? [`đã xong: ${st.f}`, `finished: ${st.f}`] : [" ", " "], { size: 14, bold: true }); }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
