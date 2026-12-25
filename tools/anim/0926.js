const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 926, Flip String to Monotone Increasing. A new 1 at the end never hurts. A new 0 has just two repairs: flip it, or keep it and turn every earlier 1 into 0. Take the cheaper one each time. Viewers play, pause, step or scrub, switch language, change speed and try random short strings of 0 and 1.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["1001101"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["010110"] },
    ex1: { name: ["Đã đúng sẵn", "Already right"], input: ["000111"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 12), () => r(0, 1)).join("")];
  },
  code: [
    ["số 1 = 0,     lật = 0", "ones = 0,     flips = 0"],
    ["với mỗi ký tự:", "for each character:"],
    ["    là 1:     số 1 += 1", "    it is 1:     ones += 1"],
    ["    là 0:     lật = nhỏ hơn của (lật + 1, số 1)", "    it is 0:     flips = min(flips + 1, ones)"],
    ["trả về lật", "return flips"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, S = []; let o = 0, f = 0, b = ""; [...s].forEach((c, i) => { const f0 = f; if (c === "1") { o++; b += "1"; S.push({ i, c, o, f, b }); } else { const a = f + 1, z = a <= o ? 0 : 1; f = Math.min(a, o); b = z ? "0".repeat(i + 1) : b + "1"; if (o === 0) b = "0".repeat(i + 1); S.push({ i, c, o, f, f0, z: o === 0 ? 2 : z, b }); } }); const answer = f, sm = n <= 14, k1 = s.indexOf("1"), g1 = k1 < 0 ? 0 : [...s.slice(k1)].filter((c) => c === "0").length;
    push(0, ["Lật ít nhất để 0 đứng trước, 1 đứng sau", "Fewest flips so all 0s come before 1s"], ["Lật là đổi 0 thành 1 hoặc 1 thành 0. Cuối cùng phải là một khối 0 rồi một khối 1, khối nào rỗng cũng được.", "A flip turns 0 into 1 or 1 into 0. The result must be a block of 0s, then a block of 1s; either may be empty."], {});
    push(0, [`Ít nhất: ${num(answer)} lần lật`, `At least: ${numE(answer)} flip${es(answer)}`], [sm ? (answer ? `Thành <b>${b}</b>.` : "Chuỗi đã đúng sẵn.") : "Xem các bước sau.", sm ? (answer ? `It becomes <b>${b}</b>.` : "The string is right already.") : "See the next steps."], { b, fin: 1 });
    push(1, ["Lật mọi số 0 đứng sau số 1 đầu tiên?", "Flip every 0 after the first 1?"], g1 > answer ? [`Tốn ${num(g1)} lần, <b>nhiều hơn cần thiết</b>: có khi lật vài số 1 ở đầu lại rẻ hơn. Còn thử từng chỗ chia rồi đếm lại thì mất O(n²).`, `That costs ${numE(g1)}, <b>more than needed</b>: flipping a few early 1s may be cheaper. Trying each split and recounting takes O(n²).`] : [`Lần này cũng là ${num(g1)}, nhưng có khi lật vài số 1 ở đầu lại rẻ hơn. Còn thử từng chỗ chia rồi đếm lại thì mất O(n²).`, `It is ${numE(g1)} here too, but flipping a few early 1s may be cheaper. Trying each split and recounting takes O(n²).`], {});
    push(2, ["Thêm từng ký tự vào cuối", "Add one character at a time"], ["Phần trước đã sửa xong. Thêm <b>1</b> thì vẫn đúng. Thêm <b>0</b> thì có đúng hai cách: <b>lật chính nó</b>, hoặc giữ nó và <b>đổi mọi số 1 trước đó thành 0</b>.", "The part before is already repaired. A new <b>1</b> keeps it right. A new <b>0</b> has just two fixes: <b>flip it</b>, or keep it and <b>turn all earlier 1s into 0</b>."], { b: "", o: 0, f: 0, lines: [0] });
    if (sm) S.forEach((t) => push(2, t.c === "1" ? ["Gặp 1: không tốn gì", "A 1: costs nothing"] : t.z === 2 ? ["Gặp 0, chưa có số 1 nào", "A 0, no 1 so far"] : t.z ? [`Gặp 0: đổi hết số 1 trước đó, ${t.f} lần`, `A 0: clear the earlier 1s, ${t.f} flip${es(t.f)}`] : [`Gặp 0: lật nó thành 1, ${t.f} lần`, `A 0: flip it to 1, ${t.f} flip${es(t.f)}`], t.c === "1" ? [`Đã gặp ${t.o} số 1.`, `${t.o} one${es(t.o)} so far.`] : t.z === 2 ? ["Toàn số 0 thì đã đúng.", "All zeros is already right."] : [`Lật nó: ${t.f0} + 1 = ${t.f0 + 1}. Đổi mọi số 1: ${t.o}. ${t.f0 + 1 === t.o ? "Bằng nhau, cách nào cũng được." : `Lấy <b>${t.f}</b>.`}`, `Flip it: ${t.f0} + 1 = ${t.f0 + 1}. Clear all 1s: ${t.o}. ${t.f0 + 1 === t.o ? "Equal, either will do." : `Take <b>${t.f}</b>.`}`], { b: t.b, u: t.i, o: t.o, f: t.f, lines: t.c === "1" ? [1, 2] : [1, 3] })); else push(2, ["Đi qua chuỗi một lần", "One walk over the string"], [`${num(n)} ký tự.`, `${numE(n)} characters.`], { lines: [1, 2, 3] });
    end([`Ít nhất <b>${num(answer)}</b> lần lật.`, `At least <b>${numE(answer)}</b> flip${es(answer)}.`], ["Một lượt đi với hai biến: <b>O(n)</b>, nhớ O(1).", "One walk, two variables: <b>O(n)</b>, O(1) memory."], ["Hỏi: đã biết đáp án của phần trước, <b>thêm một ký tự thì đổi thế nào</b>?", "Ask: knowing the answer so far, <b>how does one more character change it</b>?"], { b, fin: 1 });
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
    if (!sm) note("bb", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { const sw = 58, u = Math.min(40, (W - sw - 8) / n), x0 = sw + (W - sw - 8 - n * u) / 2, X = (i) => x0 + (i + 0.5) * u, y1 = y + 18, y2 = y1 + 44, z = Math.min(16, u * 0.55); g.text("l1", x0 - 8, y1, ["ban đầu", "given"], { size: 12.5, c: "soft", a: "end" }); [...s].forEach((c, i) => g.box("a" + i, X(i), y1, u - 4, 32, { t: c, size: z, bold: true, r: 6, c: c === "1" ? "g3" : "soft", fill: c === "1" ? "tint" : "pane", on: st.u === i })); y = y1 + 26; if (st.b != null) { g.text("l2", x0 - 8, y2, ["đã sửa", "repaired"], { size: 12.5, c: "soft", a: "end" }); for (let i = 0; i < n; i++) { const c = st.b[i] || "", ch = c && c !== s[i]; g.box("b" + i, X(i), y2, u - 4, 32, { t: c, size: z, bold: true, r: 6, c: !c ? "line" : ch ? "g1" : "g2", fill: c ? "tint" : "pane", on: !!ch }); } y = y2 + 26; if (st.o != null) chips("ch", [g.t(["số 1: ", "ones: "]) + st.o, g.t(["lật: ", "flips: "]) + st.f], (v, i) => ["g3", "g1"][i], { size: 14, h: 27 }); else note("lg", ["cam: đã lật", "orange: flipped"], { size: 12.5, c: "g1" }); } }
    if (st.done) ans([`${out} lần lật`, `${outE} flip${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
