const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1297, Maximum Number of Occurrences of a Substring. Wherever a long substring occurs, its shortest beginning occurs too, with no more letters. So only the minimum length needs checking, and the maximum size is a distraction. Viewers play, pause, step or scrub, switch language, change speed and try random short strings and limits.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["abbabbcabb", 2, 3, 5] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["aababcaab", 2, 3, 4] },
    ex1: { name: ["Không đoạn nào hợp lệ", "No valid piece"], input: ["abcde", 2, 3, 3] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(2, 11), a = r(1, Math.min(4, n)); return [arr(n, () => "aabbcd"[r(0, 5)]).join(""), r(1, 3), a, r(a, Math.min(5, n))];
  },
  code: [
    ["chỉ xét các đoạn dài đúng minSize          (maxSize không cần tới)", "look only at pieces of length exactly minSize          (maxSize is not needed)"],
    ["trượt cửa sổ,     giữ số lần của từng chữ và số chữ khác nhau", "slide the window,     keeping letter counts and how many differ"],
    ["    số chữ khác nhau ≤ maxLetters:     đếm[đoạn] + 1,     nhiều nhất = max(nhiều nhất, đếm[đoạn])", "    different letters ≤ maxLetters:     count[piece] + 1,     best = max(best, count[piece])"],
    ["trả về nhiều nhất", "return best"],
  ],

  record([s, ml, mn, mx]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, C = {}, T = []; let answer = 0, bw = ""; for (let i = 0; i + mn <= n; i++) { const w = s.slice(i, i + mn), d = new Set(w).size, ok = d <= ml; if (ok) { C[w] = (C[w] || 0) + 1; if (C[w] > answer) { answer = C[w]; bw = w; } } if (T.length < 14) T.push({ i, w, d, ok, b: answer, C: Object.entries(C) }); } const m = n - mn + 1, sm = n <= 13 && m <= 12, tot = Array.from({ length: mx - mn + 1 }, (_, k) => n - mn - k + 1).reduce((a, b) => a + Math.max(0, b), 0), at = []; if (sm && answer) for (let i = 0; i + mn <= n; i++) if (s.slice(i, i + mn) === bw) at.push(i); let lg = ""; for (let i = 0; i + mn + 1 <= n && mn < mx && !lg; i++) { const w = s.slice(i, i + mn + 1); if (new Set(w).size <= ml) lg = w; }
    push(0, ["Đoạn nào xuất hiện nhiều lần nhất?", "Which piece occurs most often?"], [`Chỉ xét đoạn dài từ <b>${num(mn)}</b> tới <b>${num(mx)}</b>, dùng tối đa <b>${num(ml)}</b> chữ khác nhau. Các lần xuất hiện được chồng lên nhau.`, `Only pieces of length <b>${numE(mn)}</b> to <b>${numE(mx)}</b> using at most <b>${numE(ml)}</b> different letter${es(ml)} count. Occurrences may overlap.`], {});
    push(0, answer ? [`${num(answer)} lần`, `${numE(answer)} time${es(answer)}`] : ["0 lần", "0 times"], answer ? [`Đoạn <b>${bw}</b>.`, `The piece <b>${bw}</b>.`] : ["Không đoạn nào hợp lệ.", "No piece is valid."], { at, ln: mn });
    push(1, ["Thử mọi độ dài cho phép?", "Try every allowed length?"], [`Có ${num(tot)} đoạn phải xét. Chuỗi 100.000 chữ thì tới <b>hơn 2 triệu</b> đoạn, mỗi đoạn dài tới 26 chữ.`, `That is ${numE(tot)} piece${es(tot)} here. With 100,000 letters it is <b>over 2 million</b>, each up to 26 letters long.`], {});
    push(2, ["Đoạn ngắn nhất là đủ", "The shortest length is enough"], [lg && sm ? `Lấy đoạn dài hơn, ví dụ ${lg}. Phần đầu <b>${lg.slice(0, mn)}</b> có mặt <b>ở mọi chỗ ${lg} có mặt</b>, và không dùng nhiều chữ hơn. Vậy đoạn dài không bao giờ thắng.` : "Đoạn dài xuất hiện ở đâu thì <b>phần đầu của nó</b> cũng xuất hiện ở đó, và không dùng nhiều chữ hơn. Vậy đoạn dài không bao giờ thắng.", lg && sm ? `Take a longer piece, say ${lg}. Its beginning <b>${lg.slice(0, mn)}</b> occurs <b>wherever ${lg} does</b>, with no more letters. So longer never wins.` : "Wherever a long piece occurs, <b>its beginning</b> occurs too, with no more letters. So longer never wins."], { lines: [0] });
    if (sm) T.forEach((t) => push(2, t.ok ? [`${t.w}: lần thứ ${t.C.find((x) => x[0] === t.w)[1]}`, `${t.w}: occurrence ${t.C.find((x) => x[0] === t.w)[1]}`] : [`${t.w}: ${t.d} chữ khác nhau, bỏ`, `${t.w}: ${t.d} different letters, skip`], t.ok ? [`Dùng ${t.d} chữ khác nhau, hợp lệ.`, `It uses ${t.d} different letter${es(t.d)}, valid.`] : [`Quá ${ml} chữ cho phép.`, `More than the ${ml} allowed.`], { i: t.i, ok: t.ok, ln: mn, w: t.w, C: t.C, b: t.b, lines: t.ok ? [1, 2] : [1] })); else push(2, ["Trượt một cửa sổ", "Slide one window"], ["Mỗi bước một chữ vào, một chữ ra.", "One letter in, one letter out."], { lines: [1, 2] });
    end([`<b>${num(answer)}</b> lần.`, `<b>${numE(answer)}</b> time${es(answer)}.`], ["n đoạn, mỗi đoạn dài minSize: <b>O(n · minSize)</b>.", "n pieces of length minSize: <b>O(n · minSize)</b>."], ["Có tham số nào <b>thừa</b> không? Hỏi xem cái dài có bao giờ thắng cái ngắn.", "Is a parameter <b>superfluous</b>? Ask whether the longer can ever beat the shorter."], { at, ln: mn, lines: [3] });
    return { answer, steps, s: sm ? s : "", n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { s, n, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { const u = Math.min(42, (W - 14) / n), x0 = W / 2 - (n * u) / 2, yy = y + 22, C = { a: "g0", b: "g1", c: "g3", d: "g4", e: "g2" }; [...s].forEach((c, i) => { const inw = st.i != null && i >= st.i && i < st.i + st.ln, hit = (st.at || []).some((a) => i >= a && i < a + st.ln); g.box("c" + i, x0 + (i + 0.5) * u, yy, u - 5, 34, { t: c, size: 17, bold: true, r: 7, c: C[c] || "g0", fill: st.i == null ? (st.at && !hit ? "pane" : "tint") : inw ? "tint" : "pane" }); }); if (st.i != null) g.box("w", x0 + (st.i + st.ln / 2) * u, yy, st.ln * u, 44, { t: "", r: 9, c: st.ok ? "g2" : "red", fill: "none", on: true, layer: 2 }); y = yy + 28; (st.at || []).forEach((a, k) => g.line("at" + k, x0 + a * u + 4, y + 2 + (k % 2) * 8, x0 + (a + st.ln) * u - 4, y + 2 + (k % 2) * 8, { c: "g2", w: 4 })); y += 16; if (st.C && st.C.length) chips("k", st.C.map(([w, c]) => w + ": " + c), (v, i) => (st.ok && st.C[i][0] === st.w ? "g2!" : "g0"), { size: 14.5, h: 27 }); if (st.b != null) chips("b", [g.t(["nhiều nhất: ", "best: "]) + st.b], () => "g2", { size: 14.5, h: 27 }); }
    if (st.done) ans([`${out} lần`, `${outE} time${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
