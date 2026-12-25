const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1839, Longest Substring Of All Vowels in Order. Draw the vowels as steps from a up to u. Any drop starts a new climb, and a climb counts only if it touches all five steps, which takes exactly four rises. Viewers play, pause, step or scrub, switch language, change speed and try random short vowel strings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["aeiiuuuuaeeiouae"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["aeeeiiiioooauuuaeiou"] },
    ex1: { name: ["Không leo đủ năm bậc", "Never all five steps"], input: ["uoiea"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const P = ["a", "e", "i", "o", "u"]; let s = ""; for (let q = r(1, 3); q--;) for (const c of P) if (r(0, 6)) s += c.repeat(r(1, 2)); return [(s || "a").slice(0, 18)];
  },
  code: [
    ["dài = 1,     loại = 1          (khúc đang leo)", "length = 1,     kinds = 1          (the current climb)"],
    ["với i = 1, 2, …, n − 1:", "for i = 1, 2, …, n − 1:"],
    ["    chữ i ≥ chữ trước:     dài + 1,     lớn hơn hẳn thì loại + 1", "    letter i ≥ the one before:     length + 1,     strictly larger:     kinds + 1"],
    ["    nhỏ hơn:     dài = 1,     loại = 1          (khúc mới)", "    smaller:     length = 1,     kinds = 1          (a new climb)"],
    ["    loại = 5:     lớn nhất = max(lớn nhất, dài)", "    kinds = 5:     best = max(best, length)"],
    ["trả về lớn nhất", "return best"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, sm = n <= 21, RN = []; let a = 0, k = 1; for (let i = 1; i <= n; i++) { if (i < n && s[i] >= s[i - 1]) { if (s[i] > s[i - 1]) k++; } else { RN.push({ a, b: i, k }); a = i; k = 1; } } let answer = 0, bi = -1; RN.forEach((x, q) => { if (x.k === 5 && x.b - x.a > answer) { answer = x.b - x.a; bi = q; } }); const lg = RN.reduce((p, x) => (x.b - x.a > p.b - p.a ? x : p), RN[0]), tr = lg.b - lg.a > answer, mis = (x) => ["a", "e", "i", "o", "u"].filter((c) => !s.slice(x.a, x.b).includes(c)).join(", "), wd = (x) => (x.b - x.a <= 20 ? `“${s.slice(x.a, x.b)}”` : "…");
    push(0, ["Đoạn đủ năm nguyên âm, đúng thứ tự", "All five vowels, in order"], ["Tìm đoạn liền dài nhất mà các chữ <b>không bao giờ lùi</b> trong a, e, i, o, u và có mặt <b>đủ cả năm</b>.", "Find the longest contiguous stretch whose letters <b>never step back</b> in a, e, i, o, u and that contains <b>all five</b>."], { m: 0 });
    push(0, answer ? [`Dài nhất: ${num(answer)}`, `The longest: ${numE(answer)}`] : ["Không có đoạn nào: 0", "There is none: 0"], answer ? [`Đoạn ${wd(RN[bi])}.`, `The stretch ${wd(RN[bi])}.`] : ["Không khúc nào có đủ năm nguyên âm.", "No stretch has all five vowels."], { m: RN.length, hot: bi });
    push(1, ["Lấy khúc không giảm dài nhất?", "Take the longest rising stretch?"], tr ? [`Khúc ${wd(lg)} dài ${num(lg.b - lg.a)} nhưng <b>thiếu ${mis(lg)}</b>, không tính.`, `${wd(lg)} has length ${numE(lg.b - lg.a)} but <b>lacks ${mis(lg)}</b>, so it doesn’t count.`] : ["Ở đây thì trùng, nhưng khúc dài nhất có thể <b>thiếu một nguyên âm</b>. Còn thử mọi đoạn thì O(n²).", "Same here, but the longest one may <b>lack a vowel</b>. And trying every stretch is O(n²)."], { m: tr ? RN.length : 0, hot: tr ? RN.indexOf(lg) : null, bad: tr });
    push(2, ["Xem các chữ như cầu thang", "See the letters as stairs"], ["Tụt xuống là <b>mở khúc mới</b>. Trong một khúc chỉ có đi lên, nên đủ năm loại nghĩa là đã <b>leo đúng bốn lần</b>.", "A drop <b>starts a new climb</b>. Within a climb we only go up, so having all five kinds means <b>exactly four rises</b>."], { m: 0, lines: [0] });
    const SH = RN.length <= 8 ? RN : RN.slice(0, 7); let bs = 0; if (sm) SH.forEach((x, q) => { const l = x.b - x.a, ok = x.k === 5, up = ok && l > bs; if (up) bs = l; push(2, ok ? [`Khúc ${q + 1}: đủ năm loại, dài ${l}`, `Climb ${q + 1}: all five, length ${l}`] : [`Khúc ${q + 1}: ${x.k} loại, dài ${l}`, `Climb ${q + 1}: ${x.k} kind${es(x.k)}, length ${l}`], [ok ? (up ? "Được tính, <b>dài nhất từ trước tới giờ</b>." : `Được tính, nhưng không hơn ${bs}.`) : `Thiếu ${mis(x)}, không tính.${x.b < n ? ` Chữ ${s[x.b]} tụt xuống nên mở khúc mới.` : ""}`, ok ? (up ? "It counts, and is <b>the longest so far</b>." : `It counts, but isn’t above ${bs}.`) : `It lacks ${mis(x)}, so it doesn’t count.${x.b < n ? ` The letter ${s[x.b]} drops, starting a new climb.` : ""}`], { m: q + 1, now: q, bs, l, k: x.k, lines: ok ? [1, 2, 4] : [1, 2, 3] }); }); else push(2, ["Quét một lượt", "One scan"], [`Có ${num(RN.length)} khúc.`, `There ${RN.length === 1 ? "is" : "are"} ${numE(RN.length)} climb${es(RN.length)}.`], { m: 0, lines: [1, 2, 3, 4] });
    if (sm && RN.length > 8) push(2, [`${RN.length - 7} khúc còn lại`, `The other ${RN.length - 7} climbs`], ["Kiểm tra y hệt.", "Checked the same way."], { m: RN.length, lines: [1, 2, 3, 4] });
    end([`Đoạn dài nhất: <b>${num(answer)}</b>.`, `The longest stretch: <b>${numE(answer)}</b>.`], ["Mỗi chữ xem một lần: <b>O(n)</b>, vài biến đếm.", "Each letter once: <b>O(n)</b>, with a few counters."], ["Đoạn hợp lệ luôn nằm gọn trong <b>một khúc không giảm</b>, nên chỉ xét từng khúc.", "A valid stretch always lies within <b>one rising run</b>, so look at runs only."], { m: RN.length, hot: bi, lines: [5] });
    return { answer, steps, s: sm ? s : "", RN: sm ? RN : [], n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { s, RN, n, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { const V = "aeiou", u = Math.min(34, (W - 44) / n), x0 = (W - 26 - u * n) / 2 + 26, X = (i) => x0 + (i + 0.5) * u, rh = 27, y0 = y + 8, Y = (c) => y0 + (4 - V.indexOf(c) + 0.5) * rh, own = {}; RN.forEach((x, q) => { for (let i = x.a; i < x.b; i++) own[i] = q; }); [...V].forEach((c, i) => { g.text("v" + i, x0 - 14, Y(c), c, { size: 15, bold: true, c: "soft" }); g.line("h" + i, x0, Y(c), x0 + n * u, Y(c), { c: "line", w: 1 }); }); RN.forEach((x, q) => { const seen = q < st.m, on = st.now === q || st.hot === q; if (on) g.box("bg", (X(x.a) + X(x.b - 1)) / 2, y0 + 2.5 * rh, (x.b - x.a) * u, 5 * rh + 6, { t: "", r: 7, c: st.bad ? "red" : x.k === 5 ? "g2" : "g1", fill: "none", on: true, layer: 0 }); }); for (let i = 1; i < n; i++) if (own[i] === own[i - 1]) g.line("l" + i, X(i - 1), Y(s[i - 1]), X(i), Y(s[i]), { c: "soft", w: 2 }); [...s].forEach((c, i) => { const q = own[i], x = RN[q], on = st.now === q || st.hot === q, seen = q < st.m, col = !seen ? "g0" : st.bad && on ? "red" : x.k === 5 ? "g2" : "g1"; const z = Math.min(24, u - 1); g.box("d" + i, X(i), Y(c), z, z, { t: c, size: Math.max(11, Math.min(15, u - 4)), bold: true, r: 5, c: col, fill: on ? "solid" : seen ? "tint" : "pane", layer: 1 }); }); y = y0 + 5 * rh + 12; if (st.l) chips("c", [[`dài: ${st.l}`, `length: ${st.l}`], [`loại: ${st.k}`, `kinds: ${st.k}`], [`lớn nhất: ${st.bs}`, `best: ${st.bs}`]], (v, i) => ["g0", st.k === 5 ? "g2" : "g1", "g3"][i], { size: 14, h: 27 }); }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
