const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3856, Trim Trailing Vowels. Only the tail matters, so walk back from the end over the vowels, stop at the last consonant and cut once. Viewers play, pause, step or scrub, switch language, change speed and try random words ending in vowels.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["sequoia"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["idea"] },
    ex1: { name: ["Toàn nguyên âm", "Only vowels"], input: ["aeiou"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 5), () => "aeioubcdlmnrst"[r(0, 13)]).join("") + arr(r(0, 4), () => "aeiou"[r(0, 4)]).join("")];
  },
  code: [
    "end = len(s)",
    "while end > 0 and s[end - 1] in \"aeiou\":",
    "    end -= 1",
    "return s[:end]",
  ],

  record([s]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const A = [...s], n = A.length, V = (c) => "aeiou".includes(c), right = s.replace(/[aeiou]+$/, ""), q = (t) => (t ? `"${t}"` : `""`), all = A.filter((c) => !V(c)).join(""), cutN = n - right.length;
    push(0, ["Bỏ các nguyên âm ở cuối từ", "Remove the vowels at the end"], ["Nguyên âm là a, e, i, o, u. Chỉ bỏ những nguyên âm nằm <b>liền nhau ở cuối</b>, tới phụ âm cuối cùng thì dừng.", "The vowels are a, e, i, o, u. Remove only the <b>unbroken run at the end</b>, stopping at the last consonant."], { end: n });
    push(0, [`Đáp án: ${q(right)}`, `The answer: ${q(right)}`], cutN ? [right ? `Cắt đi <b>${cutN}</b> chữ ở cuối.` : "Từ này toàn nguyên âm nên bị cắt sạch.", right ? `<b>${cutN}</b> letter${es(cutN)} cut from the end.` : "Every letter is a vowel, so nothing is left."] : ["Chữ cuối là phụ âm, không phải cắt gì.", "The last letter is a consonant, so nothing is cut."], { end: right.length, cut: 1 });
    if (all !== right) push(1, ["Xóa hết nguyên âm trong từ?", "Delete every vowel in the word?"], [`Sẽ còn <b>${q(all)}</b>, mất luôn các nguyên âm <b>đứng trước</b> phụ âm cuối. Sai.`, `That leaves <b>${q(all)}</b> and also loses the vowels <b>before</b> the last consonant. Wrong.`], { end: n, bad: 1 });
    else push(1, ["Mỗi lần xóa một chữ cuối?", "Delete one last letter at a time?"], ["Mỗi lần xóa lại chép cả chuỗi sang chuỗi mới: tới <b>O(n²)</b>.", "Each deletion copies the whole string again: up to <b>O(n²)</b>."], { end: n });
    push(1, ["Phụ âm cuối cùng nằm ở đâu?", "Where is the last consonant?"], ["Chỉ cần đi lùi từ cuối để tìm nó. Dịch <b>một vạch cắt</b>, rồi cắt đúng một lần.", "Just walk back from the end to find it. Move <b>one cutting mark</b>, then cut once."], { end: n });
    push(2, ["Đặt vạch cắt ở cuối từ", "Put the mark at the end"], [`Vạch ở sau chữ thứ ${n}: end = <b>${n}</b>.`, `The mark is after letter ${n}: end = <b>${n}</b>.`], { end: n, m: 1, lines: [0] });
    let e = n;
    while (e > 0 && V(A[e - 1])) { e--; push(2, [`${A[e]} là nguyên âm: lùi vạch`, `${A[e]} is a vowel: step back`], [`end giảm còn <b>${e}</b>.`, `end drops to <b>${e}</b>.`], { end: e, m: 1, now: e, lines: [1, 2] }); }
    push(2, e ? [`${A[e - 1]} là phụ âm: dừng`, `${A[e - 1]} is a consonant: stop`] : ["Vạch đã về đầu từ", "The mark reached the start"], e ? ["Các chữ phía trước không cần xem nữa, dù có nguyên âm.", "The letters before it need no look, vowels or not."] : ["Không còn chữ nào để xem. Nhờ điều kiện end > 0 mà không đọc ra ngoài.", "No letter is left. The test end > 0 keeps us from reading outside."], { end: e, m: 1, stop: e - 1, lines: [1] });
    const answer = s.slice(0, e); if (answer !== right) throw new Error("recorded run differs from the pattern");
    push(2, [`Cắt một lần: ${q(answer)}`, `Cut once: ${q(answer)}`], [`Giữ ${e} chữ đầu.`, `Keep the first ${e} letter${es(e)}.`], { end: e, m: 1, cut: 1, lines: [3] });
    end([`Còn lại <b>${q(answer)}</b>.`, `What remains: <b>${q(answer)}</b>.`], ["Đi lùi nhiều nhất n chữ rồi cắt một lần: <b>O(n)</b>.", "At most n steps back and one cut: <b>O(n)</b>."], ["Chỉ phần cuối quan trọng thì <b>đi từ cuối về</b>, và dịch chỉ số thay vì xóa từng chữ.", "When only the end matters, <b>start from the end</b>, and move an index rather than deleting letters."], { end: e, cut: 1 });
    return { answer, steps, A, n };
  },

  draw(st, g, { A, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 12;
    const V = (c) => "aeiou".includes(c), R = cells("a", A, (v, i) => (i >= st.end ? (i === st.now ? "red!" : st.cut ? "red-" : "red") : st.bad && V(v) ? "red!" : i === st.stop ? "g2!" : st.cut ? "g2#" : V(v) ? "g1" : "g0"), { max: 50, h: 42 }), bx = R.X(0) + (st.end - .5) * R.c;
    if (st.m || st.cut) g.line("cut", bx, R.y - 31, bx, R.y + 25, { c: "g3", w: 4, layer: 2 });
    note("lg", st.cut ? (st.end === n ? ["không chữ nào bị cắt", "nothing was cut"] : st.end ? ["bên trái vạch: giữ, bên phải: cắt bỏ", "left of the mark: kept, right: cut off"] : ["mọi chữ đều bị cắt bỏ", "every letter is cut off"]) : st.bad ? ["đỏ: bị xóa, xanh dương: còn lại", "red: deleted, blue: left"] : ["cam: nguyên âm, xanh dương: phụ âm", "orange: vowel, blue: consonant"], { size: 13 });
    if (st.m) note("en", `end = ${st.end}`, { size: 16, bold: true, c: "g3" });
    if (st.done) ans('"' + answer + '"');
    g.text("floor", 0, y, "");
  },
};
