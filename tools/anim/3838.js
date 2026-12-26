const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3838, Weighted Word Mapping. Add the weights of the letters, take the remainder by 26 and count that many letters back from z. Viewers play, pause, step or scrub, switch language, change speed and try random short words with random weights.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["abcd", "def", "xyz"], [5, 3, 12, 14, 1, 2, 3, 2, 10, 6, 6, 9, 7, 8, 7, 10, 8, 9, 6, 9, 9, 8, 3, 7, 7, 2]] },
    ex1: { name: ["Trọng số đều là 1", "Every weight is 1"], input: [["a", "bee", "cat"], [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]] },
    ex2: { name: ["Hai đầu bảng chữ", "Both ends of the alphabet"], input: [["a", "b"], [26, 25, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]] },
  },
  limit: 3000,
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 4), () => arr(r(2, 5), () => String.fromCharCode(97 + r(0, 25))).join("")), arr(26, () => r(1, 20))];
  },
  code: [
    "out = []",
    "for w in words:",
    "    total = sum(weights[ord(c) - 97] for c in w)",
    "    out.append(chr(ord(\"z\") - total % 26))",
    "return \"\".join(out)",
  ],

  record([D, Q]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = D.length, al = "abcdefghijklmnopqrstuvwxyz", back = [...al].reverse().join(""), sum = (w) => { let s = 0; for (const c of w) s += Q[al.indexOf(c)]; return s; }, right = D.map((w) => back[sum(w) % 26]).join(""), fw = D.map((w) => al[sum(w) % 26]).join(""), t0 = sum(D[0]), r0 = t0 % 26, cap = (t) => (t.length > 24 ? t.slice(0, 24) + "…" : t);
    push(0, ["Đổi mỗi từ thành một chữ cái", "Turn each word into one letter"], ["Cộng trọng số các chữ của từ, lấy <b>số dư khi chia 26</b>, rồi đổi số dư thành chữ theo thứ tự <b>ngược</b>: 0 là z, 1 là y, …, 25 là a.", "Add the weights of its letters, take the <b>remainder by 26</b>, then turn it into a letter in <b>reverse</b> order: 0 is z, 1 is y, …, 25 is a."], { w: -1, out: "" });
    push(0, [`Đáp án: "${cap(right)}"`, `The answer: "${cap(right)}"`], ["Mỗi từ góp một chữ, theo đúng thứ tự các từ.", "Each word gives one letter, in the order of the words."], { w: -1, out: right });
    push(1, ["Đổi theo thứ tự quen thuộc 0 = a?", "Use the usual order, 0 = a?"], fw !== right ? [`Sẽ ra <b>"${cap(fw)}"</b> thay vì "${cap(right)}". Đề yêu cầu đếm <b>ngược từ z</b>.`, `That gives <b>"${cap(fw)}"</b> instead of "${cap(right)}". The task counts <b>back from z</b>.`] : ["Ở đây tình cờ trùng, nhưng đề yêu cầu đếm <b>ngược từ z</b>.", "It happens to match here, but the task counts <b>back from z</b>."], { w: -1, out: fw, bad: fw !== right });
    push(1, ["Lùi từ z đúng số dư bước", "Step back from z by the remainder"], ["Không cần lập bảng: chữ cần tìm là <b>z − số dư</b>. Thử hai đầu: z − 0 = z, z − 25 = a.", "No table is needed: the letter is <b>z − remainder</b>. Check both ends: z − 0 = z, z − 25 = a."], { w: -1, out: "", tab: 1 });
    push(2, ["Bắt đầu với chuỗi rỗng", "Start with an empty string"], [`Có ${n} từ cần đổi.`, `There ${n === 1 ? "is" : "are"} ${n} word${es(n)} to turn.`], { w: -1, out: "", tab: 1, lines: [0] });
    let answer = "";
    for (let i = 0; i < n; i++) { const s = sum(D[i]), q = s % 26, L = String.fromCharCode(122 - q); if (i < 12) push(2, [`"${D[i]}": tổng ${num(s)}, dư ${q}`, `"${D[i]}": total ${numE(s)}, remainder ${q}`], [`${num(s)} = 26 × ${Math.floor(s / 26)} + <b>${q}</b>.`, `${numE(s)} = 26 × ${Math.floor(s / 26)} + <b>${q}</b>.`], { w: i, out: answer, tab: 1, s, q: -1, lines: [1, 2] }); answer += L; if (i < 12) push(2, [`Dư ${q}: chữ ${L}`, `Remainder ${q}: letter ${L}`], [q ? `Lùi ${q} bước từ z thì tới <b>${L}</b>.` : "Dư 0 thì đứng yên ở <b>z</b>.", q ? `${q} step${es(q)} back from z is <b>${L}</b>.` : "Remainder 0 stays at <b>z</b>."], { w: i, out: answer, tab: 1, s, q, lines: [3] }); }
    push(2, ["Ghép các chữ lại", "Join the letters"], [`Được <b>"${cap(answer)}"</b>.`, `The result is <b>"${cap(answer)}"</b>.`], { w: n, out: answer, tab: 1, lines: [4] });
    if (answer !== right) throw new Error("recorded run differs from the reversed alphabet");
    end([`Chuỗi kết quả: <b>"${cap(answer)}"</b>.`, `The resulting string: <b>"${cap(answer)}"</b>.`], ["Mỗi chữ đọc một lần: <b>O(tổng số chữ)</b> thời gian.", "Each letter is read once: <b>O(total letters)</b> time."], ["Đổi số thành chữ thì viết <b>công thức</b> rồi <b>thử hai đầu</b>. Hai đầu đúng thì ở giữa cũng đúng.", "To turn a number into a letter, write a <b>formula</b> and <b>test both ends</b>. If both ends are right, so is the middle."], { w: n, out: answer });
    return { answer, steps, D, Q, n };
  },

  draw(st, g, { D, Q, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const F = D.slice(0, 12);
    y += 2;
    chips("w", F, (v, i) => (i === st.w ? "g1!" : i < st.w ? "soft" : "g0"), { size: 16 });
    if (st.w >= 0 && st.w < F.length) { const L = [...D[st.w]], qs = L.map((c) => Q[c.charCodeAt(0) - 97]); y += 2; table("t", [L, qs], (v, i) => (i ? "g1" : "line"), { max: 44, h: 32, side: [["chữ", "letter"], ["trọng số", "weight"]].map((v) => g.t(v)), sw: 62 }); note("sm", (L.length > 1 && L.length < 7 ? qs.join(" + ") + " = " : g.t(["tổng = ", "total = "])) + st.s, { size: 15.5, bold: true }); }
    if (st.tab) { y += 2; note("tl", ["số dư → chữ", "remainder → letter"], { size: 13.5 }); for (const h of [0, 13]) table("z" + h, [Array.from({ length: 13 }, (_, i) => String.fromCharCode(122 - h - i))], (v, i, j) => (h + j === st.q ? "g2#" : "line"), { top: Array.from({ length: 13 }, (_, i) => h + i), max: 34, h: 28, size: 14 }); }
    if (st.out) { y += 2; note("ol", ["kết quả", "result"], { size: 13.5 }); cells("o", [...st.out].slice(0, 12), (v, i) => (st.bad ? "red!" : i === st.w && st.q >= 0 ? "g2#" : "g2"), { max: 42, idx: false, h: 34 }); }
    if (st.done) ans('"' + (answer.length > 24 ? answer.slice(0, 24) + "…" : answer) + '"');
    g.text("floor", 0, y, "");
  },
};
