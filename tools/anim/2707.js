const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2707, Extra Characters in a String. Fill in, from the right, how many letters must be left over from each place on. At each place either leave the letter (one more) or jump over a dictionary word (an arc, free). Viewers play, pause, step or scrub, switch language, change speed and try random short strings of a and b with small words.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["sabcdeab", ["ab", "bcde", "abc"]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["leetscode", ["leet", "code", "leetcode"]] },
    ex1: { name: ["Phủ kín được", "Covered completely"], input: ["xyzxyz", ["xy", "zx", "yz"]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const w = new Set(arr(r(1, 4), () => arr(r(1, 4), () => "abc"[r(0, 2)]).join(""))); return [arr(r(3, 10), () => "abc"[r(0, 2)]).join(""), [...w]];
  },
  code: [
    ["thừa[n] = 0          (thừa[i]: ít nhất từ vị trí i đến hết)", "extra[n] = 0          (extra[i]: the fewest from place i on)"],
    ["với i từ n − 1 về 0:", "for i from n − 1 down to 0:"],
    ["    thừa[i] = 1 + thừa[i + 1]          (bỏ chữ s[i])", "    extra[i] = 1 + extra[i + 1]          (leave s[i] over)"],
    ["    với mỗi từ bắt đầu ở i, kết thúc trước j:", "    for each word starting at i, ending before j:"],
    ["        thừa[i] = min(thừa[i],   thừa[j])          (nhảy qua, không tốn)", "        extra[i] = min(extra[i],   extra[j])          (jump over it for free)"],
    ["trả về thừa[0]", "return extra[0]"],
  ],

  record([s, D]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, S = new Set(D), sm = n <= 12, d = Array(n + 1).fill(0), nx = [], T = []; for (let i = n - 1; i >= 0; i--) { d[i] = d[i + 1] + 1; nx[i] = null; const w = []; for (let j = i + 1; j <= n; j++) if (S.has(s.slice(i, j))) { w.push(j); if (d[j] < d[i]) { d[i] = d[j]; nx[i] = j; } } if (sm) T.push({ i, w, v: d[i], nx: nx[i], skip: d[i + 1] + 1 }); } const answer = d[0], path = []; for (let i = 0; i < n;) { if (nx[i]) { path.push([i, nx[i]]); i = nx[i]; } else i++; } let gr = 0; const gp = []; for (let i = 0; i < n;) { let b = 0; for (let j = i + 1; j <= n; j++) if (S.has(s.slice(i, j))) b = j; if (b) { gp.push([i, b]); i = b; } else { gr++; i++; } }
    push(0, ["Cắt chuỗi thành các từ có sẵn", "Cut the string into known words"], ["Các từ không đè lên nhau. Chữ không thuộc từ nào là <b>thừa</b>. Hãy để thừa ít nhất.", "Words may not overlap. A letter in no word is <b>extra</b>. Leave the fewest extras."], {});
    push(0, [`Ít nhất thừa ${answer} chữ`, `At least ${answer} extra`], ["Chữ đỏ là chữ thừa.", "Red letters are the extras."], { P: path });
    push(1, ["Luôn lấy từ dài nhất?", "Always take the longest word?"], gr > answer ? [`Đi từ trái, thấy từ dài nhất là lấy: thừa <b>${gr}</b>, nhiều hơn ${answer}.`, `From the left, grabbing the longest word leaves <b>${gr}</b>, more than ${answer}.`] : [`Ở đây may vẫn được <b>${gr}</b>, nhưng từ dài có thể <b>phá</b> từ tốt hơn phía sau.`, `It happens to give <b>${gr}</b> here, but a long word can <b>break</b> a better one later.`], { P: gp });
    push(2, ["Từ vị trí i trở đi thừa mấy?", "How many extras from place i on?"], ["Phần còn lại chỉ phụ thuộc <b>vị trí i</b>. Tính từ phải sang; hết chuỗi thì thừa 0.", "The rest depends only on <b>the place i</b>. Go from right to left; at the end it is 0."], { k: n, lines: [0] });
    T.forEach((t) => push(2, [`Vị trí ${t.i}: thừa ${t.v}`, `Place ${t.i}: ${t.v} extra`], !t.w.length ? [`Không từ nào bắt đầu ở đây. Bỏ chữ ${s[t.i]}: 1 + ${d[t.i + 1]} = <b>${t.v}</b>.`, `No word starts here. Leave ${s[t.i]}: 1 + ${d[t.i + 1]} = <b>${t.v}</b>.`] : [`Bỏ chữ: ${t.skip}. Nhảy qua ${t.w.map((j) => `${s.slice(t.i, j)}: ${d[j]}`).join(", ")}. Lấy <b>${t.v}</b>.`, `Leave it: ${t.skip}. Jump over ${t.w.map((j) => `${s.slice(t.i, j)}: ${d[j]}`).join(", ")}. Take <b>${t.v}</b>.`], { k: t.i, ...t, lines: t.w.length ? [1, 2, 3, 4] : [1, 2] })); if (!T.length) push(2, ["Điền từ phải sang trái", "Fill from right to left"], ["Mỗi vị trí thử bỏ một chữ hoặc nhảy qua một từ.", "Each place tries leaving a letter or jumping over a word."], { lines: [1, 2, 3, 4] });
    end([`Thừa ít nhất: <b>${answer}</b>.`, `Fewest extras: <b>${answer}</b>.`], ["Mọi cặp (i, j), mỗi lần so một đoạn: <b>O(n³)</b>.", "All pairs (i, j), each checking a piece: <b>O(n³)</b>."], ["Cắt chuỗi thành từng đoạn? <b>Quy hoạch động</b> theo vị trí cắt.", "Cutting a string into pieces? <b>Dynamic programming</b> on the cut place."], { P: path, k: sm ? 0 : null, lines: [5] });
    return { answer, steps, s, D, sm, n, d, answer };
  },

  draw(st, g, { s, D, sm, n, d, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { chips("w", D, () => "g3", { size: 13, h: 26 }); const cov = new Set(); (st.P || []).forEach(([a, b]) => { for (let q = a; q < b; q++) cov.add(q); }); y += 40; const top = y, L = [[...s, "·"]]; L.push(d.map((v, i) => (st.k != null && i >= st.k ? v : ""))); const C = table("t", L, (v, i, j) => (i ? (v === "" ? "~" : j === st.i ? "g2!" : (st.w || []).includes(j) || (st.i != null && j === st.i + 1) ? "g0" : "") : j === n ? "-" : st.P ? (cov.has(j) ? "g3" : "red") : j === st.i ? "g1!" : ""), { side: ["", g.t(["thừa", "extra"])], sw: 46, max: 38, h: 34, size: 15 }); const arc = (key, a, b, c) => g.line(key, C.X(a), top - 1, C.X(b), top - 1, { c, w: 2.6, bend: Math.min(32, 14 + 5 * (b - a)), arrow: true }); (st.w || []).forEach((j) => arc("a" + j, st.i, j, j === st.nx ? "g2" : "g3")); if (st.i != null) g.line("sk", C.X(st.i), top - 1, C.X(st.i + 1), top - 1, { c: st.nx ? "soft" : "g1", w: 2.2, bend: 9, arrow: true }); if (st.P) st.P.forEach(([a, b], q) => g.line("p" + q, C.X(a) - C.c / 2 + 3, top - 6, C.X(b - 1) + C.c / 2 - 3, top - 6, { c: "g3", w: 3.4 })); }
    if (st.done) ans([`thừa ${answer}`, `${answer} extra`]);
    g.text("floor", 0, y, "");
  },
};
