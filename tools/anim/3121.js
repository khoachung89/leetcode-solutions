const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3121, Count the Number of Special Characters II. All small copies must come before all capital copies, and that holds exactly when the last small one is before the first capital one. Two positions per letter settle it. Viewers play, pause, step or scrub, switch language, change speed and try random short words mixing small and capital letters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["abaCAcBdbD"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["aaAbcBC"] },
    ex1: { name: ["Không chữ nào đặc biệt", "No special letter"], input: ["AbBCab"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(5, 11), () => "aabbccABCdD"[r(0, 10)]).join("")];
  },
  code: [
    ["đi qua chuỗi một lượt:", "walk over the word once:"],
    ["    chữ thường:   ghi lại vị trí mới nhất của nó", "    small letter:   store its latest position"],
    ["    chữ hoa:   chỉ ghi lại vị trí đầu tiên", "    capital letter:   store only its first position"],
    ["với mỗi chữ cái trong 26 chữ:", "for each of the 26 letters:"],
    ["    có cả hai dạng   và   thường cuối < hoa đầu:   đếm += 1", "    both forms exist   and   last small < first capital:   count += 1"],
    ["trả về đếm", "return count"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, lo = Array(26).fill(-1), up = Array(26).fill(-1), sm = n <= 12, T = []; for (let i = 0; i < n; i++) { const c = s.charCodeAt(i); if (c >= 97) lo[c - 97] = i; else if (up[c - 65] < 0) up[c - 65] = i; } let answer = 0; for (let c = 0; c < 26; c++) { const ok = lo[c] >= 0 && up[c] >= 0 && lo[c] < up[c]; if (ok) answer++; if (sm && (lo[c] >= 0 || up[c] >= 0)) T.push({ c: String.fromCharCode(97 + c), C: String.fromCharCode(65 + c), l: lo[c], u: up[c], ok }); }
    push(0, ["Chữ thường đứng trước hết chữ hoa", "Small copies before all capitals"], ["Chữ đặc biệt có <b>cả hai dạng</b>, và mọi bản thường đứng <b>trước</b> mọi bản hoa.", "A special letter has <b>both forms</b>, every small copy <b>before</b> every capital one."], {});
    push(0, [`Có ${num(answer)} chữ đặc biệt`, `${numE(answer)} special letter${es(answer)}`], answer && sm ? [`Đó là: <b>${T.filter((t) => t.ok).map((t) => t.c).join(", ")}</b>.`, `Namely <b>${T.filter((t) => t.ok).map((t) => t.c).join(", ")}</b>.`] : ["Mỗi chữ cái tính nhiều nhất một lần.", "Each letter counts at most once."], { S: T.filter((t) => t.ok).map((t) => t.c) });
    push(1, ["So mọi cặp thường và hoa?", "Compare every small and capital pair?"], ["Số cặp có thể tới <b>O(n²)</b>.", "There can be <b>O(n²)</b> pairs."], {});
    push(2, ["Chỉ hai vị trí quyết định", "Only two positions decide"], ["Nếu bản thường <b>cuối cùng</b> đứng trước bản hoa <b>đầu tiên</b> thì mọi cặp khác cũng đúng.", "If the <b>last</b> small copy is before the <b>first</b> capital one, all other pairs are fine too."], { k: 0, lines: [0, 1, 2] });
    T.forEach((t, i) => push(2, [`Chữ ${t.c}: ${t.ok ? "đặc biệt" : "không đặc biệt"}`, `Letter ${t.c}: ${t.ok ? "special" : "not special"}`], t.l < 0 ? ["<b>Không có</b> chữ thường.", "There is <b>no small</b> copy."] : t.u < 0 ? ["<b>Không có</b> chữ hoa.", "There is <b>no capital</b> copy."] : [`${t.c} cuối ở ${t.l}, ${t.C} đầu ở ${t.u}: <b>${t.ok ? "đúng thứ tự" : "sai thứ tự"}</b>.`, `Last ${t.c} at ${t.l}, first ${t.C} at ${t.u}: <b>${t.ok ? "in order" : "out of order"}</b>.`], { ...t, k: i + 1, lines: [3, 4] })); if (!sm) push(2, ["So 26 lần là xong", "26 comparisons finish it"], ["Mỗi chữ cái một phép so.", "One comparison per letter."], { lines: [3, 4] });
    end([`Có <b>${num(answer)}</b> chữ đặc biệt.`, `There ${answer === 1 ? "is" : "are"} <b>${numE(answer)}</b> special letter${es(answer)}.`], ["Một lượt duyệt và 26 phép so: <b>O(n)</b>.", "One pass and 26 comparisons: <b>O(n)</b>."], ["Điều kiện “với <b>mọi cặp</b>”? Thường chỉ cần so lớn nhất bên này với nhỏ nhất bên kia.", "A rule “for <b>all pairs</b>”? Often it is the max of one side against the min of the other."], { S: T.filter((t) => t.ok).map((t) => t.c), k: T.length, lines: [5] });
    return { answer, steps, s, n, sm, U: T.map((t) => [t.c, t.C, t.l, t.u, t.ok]) };
  },

  draw(st, g, { s, n, sm, U, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(word too long to draw)"]); else { const co = ["g0", "g1", "g3", "g4"], ix = (c) => U.findIndex((w) => w[0] === c.toLowerCase()), cl = (c) => co[ix(c) % 4]; y += 26; const X = cells("s", [...s], (c, i) => (st.c ? (c.toLowerCase() === st.c ? cl(c) + (i === st.l || i === st.u ? "!" : "") : "-") : st.S ? (st.S.includes(c.toLowerCase()) ? "g2" : "-") : cl(c)), { max: 40, h: 36 }); if (st.c && st.l >= 0 && st.u >= 0) g.line("ar", X.X(st.l), X.y - 20, X.X(st.u), X.y - 20, { c: st.ok ? "g2" : "red", w: 3, arrow: true, bend: st.ok ? 14 : -14, layer: 2 }); if (st.k != null) { y += 2; note("n", ["vị trí thường cuối → vị trí hoa đầu:", "last small → first capital:"], { size: 13 }); chips("u", U.map(([a, b, l, q]) => `${a}: ${l < 0 ? "✗" : l} → ${b}: ${q < 0 ? "✗" : q}`), (_, i) => (i < st.k ? (U[i][4] ? "g2" : "red") + (i === st.k - 1 && !st.done ? "!" : "") : ""), { size: 13 }); } }
    if (st.done) ans([`${answer} chữ`, `${answer} letter${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
