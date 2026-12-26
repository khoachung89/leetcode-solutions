const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3803, Count Residue Prefixes. Grow the prefix one letter at a time and keep one running set of letters seen. Count the prefix when the size of the set equals the length modulo 3. Viewers play, pause, step or scrub, switch language, change speed and try random strings of 4 to 8 letters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["aaaabcb"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["bob"] },
    ex1: { name: ["Chỉ một loại chữ cái", "A single letter"], input: ["dddd"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 8), (i) => "abcd"[r(0, i < 3 ? 1 : 3)]).join("")];
  },
  code: [
    "seen = set()",
    "count = 0",
    "for i, ch in enumerate(s):",
    "    seen.add(ch)",
    "    if len(seen) == (i + 1) % 3:",
    "        count += 1",
    "return count",
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, D = [...s].map((_, i) => new Set(s.slice(0, i + 1)).size), M = D.map((_, i) => (i + 1) % 3), ok = D.map((d, i) => d === M[i]), answer = ok.filter(Boolean).length, list = ok.flatMap((q, i) => (q ? [i + 1] : [])), tot = n * (n + 1) / 2;
    push(0, ["Đếm các tiền tố có hai số bằng nhau", "Count prefixes where two numbers agree"], ["Với mỗi đoạn đầu của chuỗi, so <b>số chữ cái khác nhau</b> với <b>độ dài chia 3 lấy dư</b>.", "For each prefix, compare its <b>number of different letters</b> with its <b>length modulo 3</b>."], { upto: -1 });
    push(0, [`Đáp án: ${answer}`, `Answer: ${answer}`], [`Tiền tố dài ${list.join(", ")} thỏa. Hai số trong cột xanh bằng nhau.`, `The prefix${list.length > 1 ? "es" : ""} of length ${list.join(", ")} match${list.length > 1 ? "" : "es"}. In a green column the two numbers are equal.`], { upto: n - 1 });
    push(1, ["Dựng lại tập chữ cho mỗi tiền tố?", "Rebuild the set for every prefix?"], [`Phải đọc 1 + 2 + … + ${n} = <b>${num(tot)}</b> chữ, dù chuỗi chỉ có ${n} chữ: O(n²).`, `That reads 1 + 2 + … + ${n} = <b>${numE(tot)}</b> letters, though the string has only ${n}: O(n²).`], { upto: -1, stair: 1 });
    push(1, ["Tiền tố sau chỉ thêm một chữ", "The next prefix adds just one letter"], ["Vậy giữ <b>một tập duy nhất</b> và thêm dần chữ mới vào. Chữ đã có thì tập không đổi.", "So keep <b>one single set</b> and add the new letter to it. A letter already there changes nothing."], { upto: -1 });
    push(2, ["Tập rỗng, đếm = 0", "Empty set, count = 0"], ["Bắt đầu khi chưa đọc chữ nào.", "Nothing has been read yet."], { upto: -1, set: [], cnt: 0, lines: [0, 1] });
    let cnt = 0; const set = [];
    [...s].forEach((ch, i) => { const nw = !set.includes(ch); if (nw) set.push(ch); if (set.length === (i + 1) % 3) cnt++; const d = set.length, m = (i + 1) % 3; push(2, d === m ? [`Dài ${i + 1}: ${d} = ${m}, đếm = ${cnt}`, `Length ${i + 1}: ${d} = ${m}, count = ${cnt}`] : [`Dài ${i + 1}: ${d} ≠ ${m}`, `Length ${i + 1}: ${d} ≠ ${m}`], [`Chữ <b>${ch}</b> ${nw ? "là chữ mới" : "đã có rồi"}: ${d} chữ khác nhau. ${i + 1} chia 3 dư <b>${m}</b>.`, `<b>${ch}</b> is ${nw ? "new" : "already there"}: ${d} different letter${es(d)}. ${i + 1} modulo 3 is <b>${m}</b>.`], { upto: i, i, set: [...set], cnt, lines: d === m ? [3, 4, 5] : [3, 4] }); });
    if (cnt !== answer) throw new Error("running set differs");
    end([`Có <b>${answer}</b> tiền tố thỏa: độ dài ${list.join(", ")}.`, `<b>${answer}</b> prefix${answer === 1 ? "" : "es"}: length ${list.join(", ")}.`], ["Mỗi chữ xem một lần: <b>O(n)</b> thời gian. Tập có nhiều nhất 26 chữ: <b>O(1)</b> bộ nhớ.", "Each letter is seen once: <b>O(n)</b> time. The set holds at most 26 letters: <b>O(1)</b> memory."], ["Hỏi về <b>mọi tiền tố</b>? Giữ kết quả của tiền tố trước rồi cập nhật. Ở đây có thể dừng sớm khi gặp <b>chữ khác nhau thứ ba</b>, vì số dư không bao giờ là 3.", "A question about <b>every prefix</b>? Keep the last result and update it. Here you may even stop at the <b>third different letter</b>, since a remainder is never 3."], { upto: n - 1, set: [...set], cnt });
    return { answer, steps, S: [...s], D, M, ok };
  },

  draw(st, g, { S, D, M, ok, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const n = S.length, sh = (i, v) => (i <= st.upto ? String(v) : "");
    if (st.stair) { note("h", ["các tiền tố phải đọc lại", "the prefixes read again and again"], { size: 13 }); table("p", S.slice(0, 10).map((_, i) => S.slice(0, i + 1).concat(Array(Math.min(n, 10) - i - 1).fill(null))), (v, i, j) => (j === i ? "g0" : "red"), { h: 25, max: 36, size: 14 }); note("l", ["đỏ: đọc lại chữ đã đọc", "red: letters read again"], { size: 13, c: "red" }); }
    else { const f = (v, i, j) => (j > st.upto ? (i ? "line" : "g0") : j === st.i ? (ok[j] ? "g2#!" : "g1!") : ok[j] ? "g2#" : "soft");
    y += 6; table("t", [S, S.map((_, i) => sh(i, D[i])), S.map((_, i) => sh(i, M[i]))], f, { side: [g.t(["chuỗi", "string"]), g.t(["khác nhau", "different"]), g.t(["dài mod 3", "length % 3"])], sw: 78, h: 38, max: 48, top: S.map((_, i) => String(i + 1)) });
    if (st.set) { y += 4; note("sh", ["tập chữ đã gặp", "letters seen"], { size: 13 }); if (st.set.length) chips("k", st.set, (v) => (v === S[st.i] ? "g1#" : "g0"), { min: 34 }); else note("e", ["(rỗng)", "(empty)"]); note("c", [`đếm = ${st.cnt}`, `count = ${st.cnt}`], { size: 15, bold: true, c: "g2" }); }
    else note("lg", ["số trên cùng: độ dài tiền tố", "top row: the prefix length"], { size: 13 }); }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
