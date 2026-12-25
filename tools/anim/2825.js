const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2825, Make String a Subsequence Using Cyclic Increments. Every letter of the first string is a card with two faces, itself or the next letter. Walk along and use a card as soon as either face shows the letter wanted next. Viewers play, pause, step or scrub, switch language, change speed and try random two short strings of nearby letters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["gxabzr", "hbas"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["zc", "ad"] },
    ex1: { name: ["Không đủ chữ", "Not enough letters"], input: ["ab", "d"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const s = arr(r(4, 9), () => "abcz"[r(0, 3)]), t = s.filter(() => r(0, 1)).map((c) => (r(0, 1) ? c : c === "z" ? "a" : String.fromCharCode(c.charCodeAt(0) + 1))); if (!t.length) t.push("a"); if (r(0, 3) === 0) t.push("d"); return [s.join(""), t.join("")];
  },
  code: [
    ["j = 0          (chữ đang cần trong str2)", "j = 0          (the letter wanted in str2)"],
    ["với mỗi chữ c của str1:", "for each letter c of str1:"],
    ["    c = str2[j]   hoặc   chữ sau c = str2[j]:   j += 1", "    c = str2[j]   or   the letter after c = str2[j]:   j += 1"],
    ["trả về j = độ dài str2", "return j = length of str2"],
  ],

  record([s, t]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, m = t.length, sm = n <= 10 && m <= 10, nx = (c) => (c === "z" ? "a" : String.fromCharCode(c.charCodeAt(0) + 1)), T = [], M = []; let j = 0; for (let i = 0; i < n && j < m; i++) { const f = s[i] === t[j] ? 0 : nx(s[i]) === t[j] ? 1 : -1; if (f >= 0) M.push([i, j, f]); if (sm) T.push({ i, j, f, M: M.map((e) => [...e]) }); if (f >= 0) j++; } const answer = j === m;
    push(0, ["Tăng vài chữ để chứa chuỗi thứ hai", "Raise some letters to contain the second"], ["Mỗi chữ của chuỗi thứ nhất được <b>giữ nguyên hoặc tăng một nấc</b> (z thành a). Chuỗi thứ hai có thành dãy con được không?", "Each letter of the first string may <b>stay or go up by one</b> (z becomes a). Can the second be a subsequence?"], {});
    push(0, answer ? ["Được", "Yes, it can"] : ["Không được", "No, it cannot"], answer ? ["Mọi chữ của chuỗi thứ hai đều tìm được chỗ, <b>đúng thứ tự</b>.", "Every letter of the second finds a place, <b>in order</b>."] : [`Chỉ khớp được <b>${num(j)}</b> trong ${num(m)} chữ.`, `Only <b>${numE(j)}</b> of ${numE(m)} letters can be matched.`], { M });
    push(1, ["Thử mọi tập vị trí để tăng?", "Try every set of places to raise?"], ["Có <b>2ⁿ</b> tập.", "There are <b>2ⁿ</b> sets."], {});
    push(2, ["Mỗi chữ là lá bài hai mặt", "Each letter is a two-faced card"], ["Mặt trên là chính nó, mặt dưới là chữ kế tiếp. Các lá <b>không ảnh hưởng nhau</b>.", "The upper face is itself, the lower face the next letter. Cards <b>do not affect each other</b>."], { two: true, lines: [0] });
    T.forEach((q) => push(2, q.f >= 0 ? [`Lá ${s[q.i]} / ${nx(s[q.i])}: dùng làm ${t[q.j]}`, `Card ${s[q.i]} / ${nx(s[q.i])}: used as ${t[q.j]}`] : [`Lá ${s[q.i]} / ${nx(s[q.i])}: bỏ qua`, `Card ${s[q.i]} / ${nx(s[q.i])}: skipped`], q.f >= 0 ? [`${q.f ? "Tăng một nấc" : "Giữ nguyên"} là đúng chữ đang cần. Dùng ngay <b>không bao giờ thiệt</b>.`, `${q.f ? "Raised by one" : "Left alone"}, it is the letter wanted. Using it now <b>never hurts</b>.`] : [`Đang cần <b>${t[q.j]}</b>, hai mặt đều không phải.`, `We want <b>${t[q.j]}</b>, and neither face shows it.`], { two: true, ...q, on: true, lines: [1, 2] })); if (!sm) push(2, ["Khớp sớm nhất có thể", "Match as early as possible"], ["Đi một lượt qua chuỗi thứ nhất.", "One pass over the first string."], { lines: [1, 2] });
    end(answer ? ["Khớp hết: <b>được</b>.", "All matched: <b>yes</b>."] : ["Hết chữ mà còn thiếu: <b>không được</b>.", "Letters ran out first: <b>no</b>."], ["Mỗi chữ xem một lần: <b>O(n)</b>.", "Each letter is seen once: <b>O(n)</b>."], ["Kiểm tra dãy con? <b>Khớp ngay khi có thể</b>, dù phép khớp có lạ một chút.", "Subsequence check? <b>Match as soon as possible</b>, even with an unusual match rule."], { two: true, M, lines: [3] });
    return { answer, steps, s, t, sm, answer, N2: [...s].map(nx) };
  },

  draw(st, g, { s, t, sm, answer, N2 }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(strings too long to draw)"]); else { const Ms = st.M || [], at = (i) => Ms.find((e) => e[0] === i), lk = (i, f) => { const e = at(i); return e ? (e[2] === f ? (st.on && i === st.i ? "g2#" : "g2!") : "-") : st.on && i === st.i ? "g1!" : st.on && i < st.i ? "-" : st.done ? "-" : f ? "g4" : ""; }; const A = cells("a", [...s], (_, i) => lk(i, 0), { max: 42, idx: false, h: 32 }); let by = y; if (st.two) { y -= 5; const B = cells("b", N2, (_, i) => lk(i, 1), { max: 42, idx: false, h: 32 }); by = y; } y += 26; const top = y, D = cells("t", [...t], (_, j) => (Ms.some((e) => e[1] === j) ? "g2!" : st.on && j === st.j ? "g1!" : ""), { max: 42, idx: false, h: 32 }); Ms.forEach((e, q) => g.line("m" + e[1], A.X(e[0]), by - 4, D.X(e[1]), top - 1, { c: "g2", w: 2.4, arrow: true })); if (st.two) note("nn", ["hàng 1: giữ nguyên; hàng 2: tăng một nấc", "row 1: unchanged; row 2: raised by one"], { size: 12.5 }); }
    if (st.done) ans(answer ? ["được", "yes"] : ["không được", "no"]);
    g.text("floor", 0, y, "");
  },
};
