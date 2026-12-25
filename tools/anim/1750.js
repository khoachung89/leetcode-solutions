const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1750, Minimum Length of String After Deleting Similar Ends. The ends must match, and it always pays to delete the whole run of that letter on both sides. Two pointers walk inward until the ends differ. Viewers play, pause, step or scrub, switch language, change speed and try random strings of a, b, c.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["aabbcbcbaa"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["cabaabac"] },
    ex1: { name: ["Hai đầu khác nhau ngay", "The ends differ at once"], input: ["ca"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const h = arr(r(0, 4), () => "abc"[r(0, 2)]), t = arr(r(0, 3), () => "abc"[r(0, 2)]); return [h.concat(t, r(0, 2) ? h.slice().reverse() : ["b"]).join("") || "a"];
  },
  code: [
    ["trái = 0,     phải = cuối chuỗi", "left = 0,     right = last index"],
    ["khi trái < phải và s[trái] = s[phải]:", "while left < right and s[left] = s[right]:"],
    ["    c = s[trái]", "    c = s[left]"],
    ["    khi s[trái] = c:     trái + 1          (bỏ cả dãy đầu)", "    while s[left] = c:     left + 1          (drop the whole front run)"],
    ["    khi s[phải] = c:     phải − 1          (bỏ cả dãy cuối)", "    while s[right] = c:     right − 1          (drop the whole back run)"],
    ["trả về phải − trái + 1", "return right − left + 1"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, sm = n <= 13, T = []; let l = 0, q = n - 1; while (l < q && s[l] === s[q]) { const c = s[l], a = l, b = q; while (l <= q && s[l] === c) l++; while (l <= q && s[q] === c) q--; if (T.length < 14) T.push({ c, a, b, l, q }); } const answer = q - l + 1; let x = 0, z = n - 1; while (x < z && s[x] === s[z]) { x++; z--; } const nv = z - x + 1;
    push(0, ["Xóa hai đầu giống nhau", "Delete matching ends"], ["Mỗi bước: xóa một dãy cùng chữ ở <b>đầu</b> và một dãy <b>cùng chữ đó</b> ở cuối, không chồng nhau. Ngắn nhất còn bao nhiêu chữ?", "Each step deletes a one-letter run at the <b>front</b> and one of <b>the same letter</b> at the back, not overlapping. How short can it get?"], { l: 0, q: n - 1 });
    push(0, [`Còn ${num(answer)} chữ`, `${numE(answer)} letter${es(answer)} left`], [answer === 0 ? "Xóa được hết." : sm ? `Phần còn lại là “${s.slice(l, q + 1)}”.` : "Hai đầu không còn giống nhau.", answer === 0 ? "Everything can go." : sm ? `What remains is “${s.slice(l, q + 1)}”.` : "The ends no longer match."], { l, q });
    push(1, ["Mỗi bên xóa một chữ một?", "Delete one letter per side?"], nv > answer ? [`Vậy kẹt lại ở <b>${num(nv)}</b> chữ, vì hai dãy đầu và cuối <b>dài khác nhau</b>.`, `That gets stuck at <b>${numE(nv)}</b> letters, since the two runs have <b>different lengths</b>.`] : ["Ở đây không sao, nhưng khi hai dãy <b>dài khác nhau</b> thì sẽ bị kẹt.", "Fine here, but it gets stuck when the two runs have <b>different lengths</b>."], { l: x, q: z, bad: nv > answer });
    push(2, ["Xóa trọn cả dãy", "Delete the whole run"], ["Chừa lại chữ c thì bước sau <b>vẫn phải xóa c</b>, hoặc bị kẹt. Nên xóa hết dãy c ở cả hai đầu luôn có lợi.", "Leaving some c means the next step <b>must delete c again</b>, or gets stuck. So removing the whole run on both sides always pays."], { l: 0, q: n - 1, pt: true, lines: [0] });
    if (sm) { T.forEach((t) => push(2, [`Hai đầu cùng là ${t.c}: xóa hết`, `Both ends are ${t.c}: delete them all`], [`Bỏ ${t.l - t.a} chữ ở đầu và ${t.b - t.q} chữ ở cuối. Còn <b>${t.q - t.l + 1}</b>.`, `Drop ${t.l - t.a} at the front and ${t.b - t.q} at the back. <b>${t.q - t.l + 1}</b> left.`], { l: t.l, q: t.q, a: t.a, b: t.b, pt: true, lines: [1, 2, 3, 4] })); if (answer > 1) push(2, [`${s[l]} khác ${s[q]}: dừng`, `${s[l]} is not ${s[q]}: stop`], ["Hai đầu khác nhau, <b>không còn nước đi nào</b>.", "The ends differ, so <b>no move is left</b>."], { l, q, pt: true, stop: true, lines: [1] }); } else push(2, ["Hai con trỏ đi vào trong", "Two pointers move inward"], ["Không con trỏ nào lùi lại.", "Neither ever steps back."], { l, q, lines: [1, 2, 3, 4] });
    end([`Ngắn nhất còn <b>${num(answer)}</b> chữ.`, `The shortest has <b>${numE(answer)}</b> letter${es(answer)}.`], ["Mỗi chữ bị bỏ một lần: <b>O(n)</b>.", "Each letter is dropped once: <b>O(n)</b>."], ["Nước đi gần như bắt buộc? Tìm lý do để <b>luôn đi hết cỡ</b>, thế là khỏi thử nhánh.", "Moves are almost forced? Find why going <b>all the way</b> never hurts, and no branching is needed."], { l, q, lines: [5] });
    return { answer, steps, s: sm ? s : "", n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { s, n, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { const u = Math.min(42, (W - 12) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * u, y0 = y + 26, C = { a: "g0", b: "g1", c: "g3" }; s.split("").forEach((c, i) => { const inn = i >= st.l && i <= st.q, now = st.a != null && ((i >= st.a && i < st.l) || (i <= st.b && i > st.q)), end = st.stop && (i === st.l || i === st.q); g.box("s" + i, X(i), y0, u - 4, 38, { t: c, size: 19, bold: true, r: 6, c: end || (st.bad && (i === st.l || i === st.q)) ? "red" : inn || now ? C[c] || "g4" : "line", fill: now ? "solid" : inn ? "tint" : "pane", dim: !inn && !now, on: end || (st.bad && inn && (i === st.l || i === st.q)) }); }); if (st.pt) { const one = st.l === st.q; if (st.l <= st.q) { g.text("pl", X(st.l), y0 + 32, one ? "▲" : "▲", { size: 13, c: "ink" }); if (!one) g.text("pr", X(st.q), y0 + 32, "▲", { size: 13, c: "ink" }); } } y = y0 + 48; if (!st.done && st.part) chips("n", [[`còn ${st.q - st.l + 1} chữ`, `${st.q - st.l + 1} left`]], () => (st.bad ? "red" : "g2"), { size: 14, h: 27 }); }
    if (st.done) ans([`${out} chữ`, outE]);
    g.text("floor", 0, y, "");
  },
};
