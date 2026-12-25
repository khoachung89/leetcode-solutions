const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3297, Count Substrings That Can Be Rearranged to Contain a String I. Being allowed to rearrange means only letter counts matter. For each start, the window stretches just until every needed letter is covered, and all later ends count too. Viewers play, pause, step or scrub, switch language, change speed and try random pairs of short words.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["bcabacb", "abb"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["abcabc", "abc"] },
    ex1: { name: ["Không bao giờ đủ", "Never enough"], input: ["abcabc", "aaabc"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(5, 9), () => "abc"[r(0, 2)]).join(""), arr(r(2, 4), () => "abc"[r(0, 2)]).join("")];
  },
  code: [
    ["cần[c] = số lần chữ c có trong từ 2,     thiếu = độ dài từ 2", "need[c] = times c occurs in word 2,     missing = its length"],
    ["với mỗi chỗ bắt đầu trái:", "for each start left:"],
    ["    khi còn thiếu:   nhận thêm chữ bên phải,   cập nhật thiếu", "    while something is missing:   take one more letter on the right"],
    ["    hết từ mà vẫn thiếu:   dừng lại", "    the word ran out and it is still missing:   stop"],
    ["    đáp án += số chỗ kết thúc từ phải trở đi", "    answer += the number of ends from right onward"],
    ["    bỏ chữ ở trái ra khỏi cửa sổ", "    drop the letter at left from the window"],
    ["trả về đáp án", "return answer"],
  ],

  record([a, b]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = a.length, N = new Int32Array(26); for (const c of b) N[c.charCodeAt(0) - 97]++; const id = [...new Set(b)].sort(), nd = id.map((c) => N[c.charCodeAt(0) - 97]), sm = n <= 10 && id.length <= 5, T = [], hv = (l, e) => id.map((c) => a.slice(l, e).split(c).length - 1); let ms = b.length, answer = 0, e = 0, f = null; for (let l = 0; l < n; l++) { const e0 = e; while (e < n && ms > 0) { const c = a.charCodeAt(e) - 97; if (N[c] > 0) ms--; N[c]--; e++; } if (ms > 0) { if (sm) T.push({ l, e, e0, bad: true, H: hv(l, e), a: answer }); break; } answer += n - e + 1; f ??= [l, e]; if (sm) T.push({ l, e, e0, H: hv(l, e), a: answer, k: n - e + 1 }); const c = a.charCodeAt(l) - 97; N[c]++; if (N[c] > 0) ms++; }
    push(0, [`Xếp lại được để bắt đầu bằng “${b.length > 10 ? "…" : b}”`, `Can be rearranged to start with “${b.length > 10 ? "…" : b}”`], ["Đếm các <b>chuỗi con liên tiếp</b> của từ 1 như vậy.", "Count the <b>contiguous pieces</b> of word 1 like that."], {});
    push(0, [`Có ${num(answer)} chuỗi con`, `There ${answer === 1 ? "is" : "are"} ${numE(answer)}`], f ? [sm ? `Ví dụ “${a.slice(...f)}” có đủ các chữ cần thiết.` : "Rất nhiều chuỗi con đủ chữ.", sm ? `For example, “${a.slice(...f)}” has all the letters needed.` : "Many pieces have enough letters."] : ["Không chuỗi con nào đủ chữ.", "No piece has enough letters."], f ? { l: f[0], e: f[1], ex: true } : {});
    push(1, ["Xét mọi đoạn rồi đếm chữ?", "Count letters in every piece?"], ["n² đoạn, mỗi đoạn so 26 chữ: quá chậm.", "n² pieces with 26 letters each: too slow."], {});
    push(2, ["Chỉ cần đủ số lượng từng chữ", "Only the letter counts matter"], ["Được xếp lại nên <b>thứ tự không quan trọng</b>. Đủ rồi thì dài thêm vẫn đủ.", "Order is free, so it <b>does not matter</b>. Once enough, longer is still enough."], { l: 0, e: 0, H: sm ? id.map(() => 0) : null, a: 0, lines: [0] });
    T.forEach((t) => push(2, t.bad ? [`Bắt đầu ở ${t.l}: không bao giờ đủ`, `Start at ${t.l}: never enough`] : [`Bắt đầu ở ${t.l}: thêm ${num(t.k)}`, `Start at ${t.l}: ${numE(t.k)} more`], t.bad ? ["Đã hết từ mà vẫn thiếu. Bắt đầu muộn hơn chỉ <b>ít chữ hơn</b>, nên dừng.", "The word has run out. Starting later only <b>leaves fewer letters</b>, so stop."] : [`${t.e > t.e0 ? `Kéo phải tới ${t.e - 1} thì đủ.` : "Vẫn còn đủ."} Mọi chỗ kết thúc từ ${t.e - 1} tới ${n - 1} đều được.`, `${t.e > t.e0 ? `Stretching to ${t.e - 1} makes it enough.` : "Still enough."} Every end from ${t.e - 1} to ${n - 1} works.`], { ...t, lines: t.bad ? [1, 2, 3] : [1, 2, 4, 5] })); if (!sm) push(2, ["Hai con trỏ chỉ tiến", "Two pointers that only advance"], ["Bỏ bớt chữ đầu thì chỗ kết thúc sớm nhất không bao giờ lùi lại.", "Dropping the first letter never moves the earliest end back."], { lines: [1, 2, 3, 4, 5] });
    end([`Có <b>${num(answer)}</b> chuỗi con.`, `There ${answer === 1 ? "is" : "are"} <b>${numE(answer)}</b> piece${es(answer)}.`], ["Mỗi con trỏ đi qua từ một lần: <b>O(n + m)</b>.", "Each pointer crosses the word once: <b>O(n + m)</b>."], ["Được xếp lại tùy ý? <b>Quên thứ tự đi</b>, chỉ so bảng đếm.", "Free to rearrange? <b>Forget the order</b> and compare counts."], { lines: [6] });
    return { answer, steps, a, b, id, nd, n, sm };
  },

  draw(st, g, { a, b, id, nd, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(từ quá dài để vẽ)", "(words too long to draw)"]); else { const X = cells("a", [...a], (c, i) => (st.l == null ? "" : i < st.l ? "-" : i < st.e ? (st.bad ? "red" : id.includes(c) ? "g0" : "g4") + (i === st.l || i === st.e - 1 ? "!" : "") : st.k ? "g2" : st.ex ? "-" : ""), { max: 38, h: 36 }); if (st.k) { g.line("ar", X.X(st.e - 1) - X.c / 2, y + 3, X.X(n - 1) + X.c / 2, y + 3, { c: "g2", w: 4 }); y += 10; note("an", ["gạch xanh lá: các chỗ kết thúc được tính", "green line: the ends that count"], { size: 13 }); }
    note("nn", st.H ? ["đang có / cần:", "have / need:"] : [`cần các chữ của “${b}”:`, `letters needed for “${b}”:`], { size: 13 }); chips("z", id.map((c, i) => (st.H ? `${c}: ${st.H[i]}/${nd[i]}` : `${c}: ${nd[i]}`)), (_, i) => (st.H ? (st.H[i] >= nd[i] ? "g2" : "red") : "g0"), { size: 14 }); if (st.a != null) note("at", [`đáp án tới giờ: ${st.a}`, `answer so far: ${st.a}`], { bold: true }); }
    if (st.done) ans([`${answer} chuỗi con`, `${answer} piece${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
