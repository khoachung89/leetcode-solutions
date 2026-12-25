const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1734, Decode XORed Permutation. The xor of 1 to n is known in advance. With n odd, every second given value covers all numbers but the first, so xoring the two leaves the first, and the rest unrolls. Viewers play, pause, step or scrub, switch language, change speed and try random encoded permutations.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, 4, 7, 1]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 1]] },
    ex1: { name: ["Bảy số giảm dần", "Seven numbers going down"], input: [[1, 3, 1, 7, 1, 3]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = 2 * r(1, 4) + 1, p = Array.from({ length: n }, (_, i) => i + 1); for (let i = n - 1; i > 0; i--) { const j = r(0, i); [p[i], p[j]] = [p[j], p[i]]; } return [p.slice(1).map((v, i) => v ^ p[i])];
  },
  code: [
    ["tất cả = 1 xor 2 xor … xor n", "all = 1 xor 2 xor … xor n"],
    ["sau = E[1] xor E[3] xor E[5] xor …          (mọi số trừ số đầu)", "rest = E[1] xor E[3] xor E[5] xor …          (all but the first)"],
    ["số đầu = tất cả xor sau", "first = all xor rest"],
    ["với từng e trong E:     số kế = số trước xor e", "for each e in E:     next = previous xor e"],
    ["trả về dãy số", "return the numbers"],
  ],

  record([E]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = E.length + 1; let al = 0, rs = 0; for (let v = 1; v <= n; v++) al ^= v; const od = []; for (let i = 1; i < n - 1; i += 2) { rs ^= E[i]; od.push(E[i]); } const answer = [al ^ rs]; E.forEach((e, i) => answer.push(answer[i] ^ e)); const sm = n <= 9, one = [1]; E.forEach((e, i) => one.push(one[i] ^ e)); const ok1 = answer[0] === 1, sh = n <= 10 ? answer.join(", ") : "…";
    push(0, ["Tìm lại hoán vị từ các phép xor", "Recover a permutation from xors"], [`Ẩn sau đây là các số <b>1 tới ${num(n)}</b> đã xáo trộn (${num(n)} luôn lẻ). Ta chỉ biết xor của <b>mỗi hai số kề nhau</b>.`, `Hidden are the numbers <b>1 to ${numE(n)}</b> in some order (the count is always odd). We only know the xor of <b>each neighbouring pair</b>.`], { k: 0 });
    push(0, ["Hoán vị cần tìm", "The permutation"], n <= 10 ? [`${sh}.`, `${sh}.`] : [`Có ${num(n)} số.`, `It has ${numE(n)} numbers.`], { k: n });
    push(1, ["Đoán số đầu rồi giải ra?", "Guess the first and unroll?"], ok1 ? ["Ở đây số đầu là 1 nên đoán trúng ngay, nhưng xấu nhất phải thử <b>n lần</b>, mỗi lần O(n).", "Here the first is 1, a lucky guess, but the worst case takes <b>n tries</b> of O(n) each."] : [`Đoán số đầu là 1 thì ra ${n <= 10 ? one.join(", ") : "một dãy sai"}: <b>không phải hoán vị</b>. Có thể phải thử n lần, mỗi lần O(n).`, `Guessing 1 gives ${n <= 10 ? one.join(", ") : "a wrong list"}: <b>not a permutation</b>. It may take n tries of O(n).`], { k: 0, one: sm && !ok1 ? one : null });
    push(2, [`Biết trước: 1 xor … xor ${num(n)} = ${num(al)}`, `Known: 1 xor … xor ${numE(n)} = ${numE(al)}`], ["Không biết thứ tự nhưng biết <b>có những số nào</b>, nên xor của tất cả là cố định.", "We do not know the order, but we know <b>which numbers</b> are there, so the xor of all is fixed."], { k: 0, al, lines: [0] });
    push(2, [`Xor các ô cách nhau: ${num(rs)}`, `Xor every second value: ${numE(rs)}`], sm ? [`${od.join(" xor ")}${od.length > 1 ? ` = ${rs}` : ""}. Các cặp này <b>phủ mọi số trừ số đầu</b>, vì số lượng là lẻ.`, `${od.join(" xor ")}${od.length > 1 ? ` = ${rs}` : ""}. These pairs <b>cover all but the first</b>, because the count is odd.`] : ["Các cặp này <b>phủ mọi số trừ số đầu</b>, vì số lượng là lẻ.", "These pairs <b>cover all but the first</b>, because the count is odd."], { k: 0, al, rs, od: true, lines: [1] });
    push(2, [`Số đầu: ${num(al)} xor ${num(rs)} = ${num(answer[0])}`, `First: ${numE(al)} xor ${numE(rs)} = ${numE(answer[0])}`], ["Mọi số khác xuất hiện hai lần nên <b>tự triệt tiêu</b>.", "Every other number appears twice and <b>cancels out</b>."], { k: 1, al, rs, od: true, lines: [2] });
    if (sm) E.forEach((e, i) => push(2, [`${answer[i]} xor ${e} = ${answer[i + 1]}`, `${answer[i]} xor ${e} = ${answer[i + 1]}`], ["Biết một số và xor của cặp thì ra <b>số còn lại</b>.", "One number and the pair's xor give <b>the other</b>."], { k: i + 2, e: i, lines: [3] })); else push(2, ["Gỡ dần từng số", "Unroll one by one"], ["Mỗi bước một phép xor.", "One xor per step."], { k: n, lines: [3] });
    end(n <= 10 ? [`Hoán vị: <b>${sh}</b>.`, `The permutation: <b>${sh}</b>.`] : [`Đã tìm lại ${num(n)} số.`, `All ${numE(n)} numbers recovered.`], ["Ba lượt đi qua mảng: <b>O(n)</b>.", "Three passes: <b>O(n)</b>."], ["Xor mà mỗi số xuất hiện hai lần thì <b>biến mất</b>. Tìm cách phủ mọi thứ trừ cái cần tìm.", "In xor, anything seen twice <b>vanishes</b>. Cover everything but the one you want."], { k: n, lines: [4] });
    return { answer, steps, E: sm ? E : [], n, sm, answer };
  },

  draw(st, g, { E, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều số để vẽ)", "(too many numbers to draw)"]); else { const u = Math.min(58, (W - 12) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * u, y0 = y + 22, y1 = y0 + 62, bw = Math.min(40, u - 6); E.forEach((e, i) => { const x = (X(i) + X(i + 1)) / 2, hot = st.od ? i % 2 === 1 : st.e === i, c = hot ? "g1" : "g0"; g.line("l" + i, x, y1, X(i), y0, { c: hot ? "g1" : "line", w: hot ? 3 : 1.6 }); g.line("m" + i, x, y1, X(i + 1), y0, { c: hot ? "g1" : "line", w: hot ? 3 : 1.6 }); g.box("e" + i, x, y1, Math.min(36, u - 4), 30, { t: String(e), size: 16, bold: true, r: 6, c, fill: "tint", on: hot }); }); for (let i = 0; i < n; i++) { const sh = i < st.k, v = sh ? answer[i] : st.one ? st.one[i] : "?", now = st.e != null ? i === st.k - 1 : st.od && st.k === 1 && i === 0, cov = st.od && i > 0; g.box("p" + i, X(i), y0, bw, 36, { t: String(v), size: 18, bold: true, r: 7, c: sh ? (now ? "g1" : "g2") : st.one ? "red" : cov ? "g1" : "line", fill: sh || st.one || cov ? "tint" : "pane", on: now, dash: !sh && !st.one }); } y = y1 + 28; if (st.al != null) chips("c", [[`tất cả: ${st.al}`, `all: ${st.al}`], ...(st.rs != null ? [[`trừ số đầu: ${st.rs}`, `all but first: ${st.rs}`]] : []), ...(st.k ? [[`số đầu: ${answer[0]}`, `first: ${answer[0]}`]] : [])], (v, i) => ["g3", "g1", "g2#"][i], { size: 14, h: 27 }); }
    if (st.done) ans(n <= 10 ? answer.join(", ") : "✓");
    g.text("floor", 0, y, "");
  },
};
