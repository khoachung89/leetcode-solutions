const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1963, Minimum Number of Swaps to Make the String Balanced. Cross out every pair that already matches. What remains is always closing brackets followed by opening ones, and swapping the first with the last repairs two of them at once. Viewers play, pause, step or scrub, switch language, change speed and try random short bracket strings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["]][]][[["] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["][]["] },
    ex1: { name: ["Đã cân bằng", "Already balanced"], input: ["[[]][]"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const h = r(1, 6), a = [...("[".repeat(h) + "]".repeat(h))]; for (let i = a.length - 1; i > 0; i--) { const j = r(0, i); [a[i], a[j]] = [a[j], a[i]]; } return [a.join("")];
  },
  code: [
    ["đang mở = 0,     lạc = 0", "open = 0,     stray = 0"],
    ["mỗi ký tự c:", "for each character c:"],
    ["    c là “[”:     đang mở + 1", "    c is “[”:     open + 1"],
    ["    c là “]”, đang mở > 0:     đang mở − 1          (ghép được)", "    c is “]”, open > 0:     open − 1          (a match)"],
    ["    c là “]”, đang mở = 0:     lạc + 1", "    c is “]”, open = 0:     stray + 1"],
    ["trả về lạc / 2, làm tròn lên", "return stray / 2, rounded up"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, sm = n <= 14, S = [], pr = [], T = []; let bad = [], open = 0; for (let i = 0; i < n; i++) { let k; if (s[i] === "[") { S.push(i); k = 0; } else if (S.length) { pr.push([S.pop(), i]); k = 1; } else { bad.push(i); k = 2; } if (sm) T.push({ i, k, op: S.length, b: bad.length, pr: pr.slice() }); } const m = bad.length, answer = Math.ceil(m / 2), left = S.slice();
    push(0, ["Đổi chỗ cho ngoặc cân bằng", "Swap to balance the brackets"], ["Mỗi lần đổi chỗ <b>hai ký tự bất kỳ</b>. Cần ít nhất bao nhiêu lần để chuỗi ngoặc hợp lệ?", "One swap exchanges <b>any two characters</b>. How few swaps make the brackets valid?"], { t: s });
    push(0, [`Ít nhất ${num(answer)} lần đổi`, `At least ${numE(answer)} swap${es(answer)}`], answer ? ["Mỗi lần đổi khéo sẽ sửa được hai chỗ.", "A clever swap repairs two places."] : ["Chuỗi đã hợp lệ sẵn.", "The string is valid already."], { t: s });
    push(1, ["Mỗi ngoặc lạc đổi một lần?", "One swap per stray bracket?"], m > 1 ? [`Có <b>${num(m)}</b> dấu “]” không có “[” đứng trước, vậy ${num(m)} lần? Thừa: <b>${num(answer)}</b> là đủ.`, `<b>${numE(m)}</b> “]” have no “[” before them, so ${numE(m)} swaps? Too many: <b>${numE(answer)}</b> will do.`] : m ? ["Ở đây có một dấu lạc nên đúng một lần. Nhiều dấu lạc hơn thì cách đếm này <b>bị thừa</b>.", "Here there is one stray, so one swap. With more strays this count is <b>too high</b>."] : ["Ở đây không có dấu lạc. Khi có nhiều, cách đếm này <b>bị thừa</b>.", "Here there are no strays. With several, this count is <b>too high</b>."], { t: s, red: bad });
    push(2, ["Gạch bỏ các cặp đã khớp", "Cross out what already matches"], ["Đi từ trái sang, nhớ số “[” đang chờ. Gặp “]” thì ghép với một dấu đang chờ.", "Walk left to right and remember how many “[” wait. A “]” pairs with a waiting one."], { t: s, op: 0, b: 0, lines: [0] });
    T.forEach((t) => push(2, t.k === 0 ? ["“[” đứng chờ", "“[” waits"] : t.k === 1 ? ["“]” ghép được", "“]” finds a partner"] : ["“]” bị lạc", "“]” is a stray"], t.k === 0 ? [`Đang chờ: ${t.op}.`, `Waiting: ${t.op}.`] : t.k === 1 ? [`Cặp này <b>không cần đụng tới</b>.`, "This pair <b>needs no touching</b>."] : [`Không có “[” nào đang chờ. Lạc: <b>${t.b}</b>.`, `No “[” is waiting. Strays: <b>${t.b}</b>.`], { t: s, i: t.i, op: t.op, b: t.b, pr: t.pr, red: bad.slice(0, t.b), lines: [t.k + 2] }));
    if (!sm) push(2, ["Đếm một lượt", "One pass of counting"], [`Có ${num(m)} dấu “]” bị lạc.`, `${numE(m)} “]” ${m === 1 ? "is a stray" : "are strays"}.`], { t: s, op: 0, b: m, lines: [1, 2, 3, 4] });
    if (m) push(2, ["Còn lại: các “]” rồi các “[”", "Left over: all “]”, then all “[”"], ["Bỏ các cặp đã khớp đi thì phần còn lại <b>luôn có dạng này</b>.", "Without the matched pairs, the rest <b>always looks like this</b>."], { t: s, op: m, b: m, pr: pr.slice(), red: bad.concat(left), lines: [4] });
    if (sm) { const a = [...s], P = pr.slice(); let C = bad.slice(), O = left.slice(), q = 0; while (C.length) { const x = C[0], z = O[O.length - 1]; a[x] = "["; a[z] = "]"; q++; const two = C.length > 1; if (two) { P.push([x, C[1]], [O[O.length - 2], z]); C = C.slice(2); O = O.slice(0, -2); } else { P.push([x, z]); C = []; O = []; } push(2, [`Lần đổi ${q}: đầu với cuối`, `Swap ${q}: first with last`], two ? ["Một lần đổi khớp ngay <b>hai cặp</b>. Không thể hơn, vì mỗi lần chỉ chạm hai ký tự.", "One swap makes <b>two pairs</b> at once. It can’t do better, as it touches only two characters."] : ["Còn một dấu lạc cuối cùng: vẫn tốn một lần.", "One last stray still costs a swap."], { t: a.join(""), pr: P.slice(), sw: [x, z], red: C.concat(O), q, lines: [5] }); } var fin = a.join(""), FP = P; } else { var fin = s, FP = []; }
    end([`Cần ít nhất <b>${num(answer)}</b> lần đổi.`, `At least <b>${numE(answer)}</b> swap${es(answer)}.`], ["Một lượt, hai bộ đếm: <b>O(n)</b>, thêm <b>O(1)</b> bộ nhớ.", "One pass, two counters: <b>O(n)</b>, with <b>O(1)</b> extra memory."], ["Bỏ phần đã ổn đi trước, bài toán còn lại thường <b>rất đơn giản</b>.", "Set aside what is already fine; what is left is often <b>very simple</b>."], { t: fin, pr: FP, q: answer, lines: [5] });
    return { answer, steps, n, sm, out: num(answer), outE: numE(answer), m, answer };
  },

  draw(st, g, { n, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const H = 48; if (!sm) { note("b", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); } else { const s = Math.min(38, (W - 10) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * s, yc = y + H + 22, red = new Set(st.red || []), ok = new Set((st.pr || []).flat()), sw = new Set(st.sw || []); [...st.t].forEach((c, i) => g.box("c" + i, X(i), yc, s - 5, 36, { t: c, size: Math.min(20, s - 5), bold: true, r: 6, c: sw.has(i) ? "g1" : red.has(i) ? "red" : ok.has(i) ? "g2" : "g0", fill: ok.has(i) || red.has(i) || sw.has(i) ? "tint" : "pane", on: st.i === i || sw.has(i) })); (st.pr || []).forEach(([a, b]) => g.line(`p${a}_${b}`, X(a), yc - 19, X(b), yc - 19, { c: "g2", w: 2.2, bend: Math.min(H - 4, 9 + (b - a) * 4) })); if (st.sw) g.line("sw", X(st.sw[0]), yc + 20, X(st.sw[1]), yc + 20, { c: "g1", w: 2.4, bend: -24 }); y = yc + 52; }
    if (st.b != null) chips("k", [[`đang mở: ${st.op}`, `open: ${st.op}`], [`lạc: ${st.b}`, `strays: ${st.b}`]], (v, i) => (i ? "red" : "g0"), { size: 14, h: 27 }); if (st.q && !st.done) chips("q", [[`số lần đổi: ${st.q}`, `swaps: ${st.q}`]], () => "g1", { size: 14, h: 27 });
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
