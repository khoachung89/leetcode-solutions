const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2844, Minimum Operations to Make a Special Number. Divisible by 25 means ending in 00, 25, 50 or 75, or being zero. For each ending take the rightmost second digit, then the rightmost first digit before it. Only the digits after that first one are deleted. Viewers play, pause, step or scrub, switch language, change speed and try random short digit strings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["2753018"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["2245047"] },
    ex1: { name: ["Chỉ còn cách về 0", "Only zero is possible"], input: ["123"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [String(r(1, 9)) + arr(r(2, 9), () => "0257"[r(0, 3)] || "1").map((v) => (r(0, 4) ? v : r(1, 9))).join("")];
  },
  code: [
    ["tốt = n          (xóa hết),     có chữ 0:   tốt = n − 1          (giữ một chữ 0)", "best = n          (delete all),     has a 0:   best = n − 1          (keep one 0)"],
    ["với mỗi đuôi ab trong 00, 25, 50, 75:", "for each ending ab in 00, 25, 50, 75:"],
    ["    j = chữ b xa nhất về bên phải", "    j = rightmost digit b"],
    ["    i = chữ a xa nhất về bên phải,   trước j", "    i = rightmost digit a   before j"],
    ["    tốt = min(tốt,   số chữ số sau i, trừ j)", "    best = min(best,   digits after i, except j)"],
    ["trả về tốt", "return best"],
  ],

  record([s]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, sm = n <= 12, z = s.lastIndexOf("0"), T = []; let answer = z >= 0 ? n - 1 : n, K = z >= 0 ? [z] : []; const b0 = answer; for (const [a, b] of ["00", "25", "50", "75"]) { const j = s.lastIndexOf(b), i = j > 0 ? s.lastIndexOf(a, j - 1) : -1, c = i >= 0 ? n - i - 2 : null, up = c != null && c < answer; if (up) { answer = c; K = [...Array.from({ length: i + 1 }, (_, q) => q), j]; } T.push({ e: a + b, i, j, c, up, b: answer }); } const kept = K.map((i) => s[i]).join("") || "0", sh = kept.length > 14 ? "…" + kept.slice(-8) : kept, z0 = z;
    push(0, ["Xóa ít chữ số nhất để chia hết cho 25", "Delete few digits to divide by 25"], ["Mỗi thao tác xóa một chữ số. Xóa hết thì số trở thành <b>0</b>.", "Each operation deletes one digit. Deleting all of them leaves <b>0</b>."], {});
    push(0, [`Ít nhất ${answer} lần xóa`, `At least ${answer} deletion${es(answer)}`], [`Còn lại <b>${sh}</b>.`, `What remains is <b>${sh}</b>.`], { K });
    push(1, ["Thử mọi cách xóa?", "Try every way to delete?"], [`Có <b>2ⁿ</b> cách, với n tới 100.`, `There are <b>2ⁿ</b> ways, with n up to 100.`], {});
    push(2, ["Chỉ hai chữ số cuối quyết định", "Only the last two digits decide"], ["Chia hết cho 25 khi đuôi là <b>00, 25, 50, 75</b>. Phần đầu là gì cũng được, cứ giữ nguyên.", "Divisible by 25 when it ends in <b>00, 25, 50 or 75</b>. The front may be anything, so keep it."], { lines: [1] });
    push(2, ["Phương án dự phòng: về 0", "The fallback: make it 0"], z >= 0 ? [`Giữ lại một chữ 0: xóa <b>${b0}</b>.`, `Keep a single 0: delete <b>${b0}</b>.`] : [`Không có chữ 0: xóa hết <b>${b0}</b>.`, `There is no 0: delete all <b>${b0}</b>.`], { K: z >= 0 ? [z] : [], b: b0, lines: [0] });
    T.forEach((t) => push(2, t.c == null ? [`Đuôi ${t.e}: không có`, `Ending ${t.e}: not available`] : [`Đuôi ${t.e}: xóa ${t.c}`, `Ending ${t.e}: delete ${t.c}`], t.c == null ? [t.j < 0 ? `Không có chữ số <b>${t.e[1]}</b>.` : `Không có <b>${t.e[0]}</b> đứng trước chữ ${t.e[1]} cuối cùng.`, t.j < 0 ? `There is no digit <b>${t.e[1]}</b>.` : `No <b>${t.e[0]}</b> stands before the last ${t.e[1]}.`] : t.up ? ["Giữ hết phần trước, <b>tốt nhất đến giờ</b>.", "Everything in front stays: <b>the best so far</b>."] : [`Không hơn <b>${t.b}</b>.`, `No better than <b>${t.b}</b>.`], { t: t.c == null ? null : [t.i, t.j], no: t.c == null, e: t.e, b: t.b, lines: t.c == null ? (t.j < 0 ? [1, 2] : [1, 2, 3]) : [1, 2, 3, 4] }));
    end([`Ít nhất <b>${answer}</b> lần xóa.`, `At least <b>${answer}</b> deletion${es(answer)}.`], ["Bốn đuôi, mỗi đuôi quét ngược một lượt: <b>O(n)</b>.", "Four endings, one backward scan each: <b>O(n)</b>."], ["Chia hết cho 25, 4, 8…? Chỉ cần nhìn <b>vài chữ số cuối</b>.", "Divisible by 25, 4, 8…? Look only at the <b>last few digits</b>."], { K, lines: [5] });
    return { answer, steps, s, sm, n, answer };
  },

  draw(st, g, { s, sm, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(số quá dài để vẽ)", "(number too long to draw)"]); else { const X = st.t; cells("a", [...s], (_, i) => (X ? (X.includes(i) ? "g2!" : i < X[0] ? "g2" : "red~") : st.K ? (st.K.includes(i) ? "g2!" : "red~") : st.no ? "-" : ""), { max: 42, idx: false }); note("nn", ["lục: giữ lại; đỏ: xóa", "green: kept; red: deleted"], { size: 12.5 }); }
    chips("e", ["00", "25", "50", "75"], (v) => (st.e === v ? (st.no ? "red!" : "g1!") : "g1"), { size: 14, h: 28 });
    if (st.b != null) chips("z", [[`tốt nhất: ${st.b}`, `best: ${st.b}`]], () => "g2", { size: 13 });
    if (st.done) ans([`${answer} lần xóa`, `${answer} deletion${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
