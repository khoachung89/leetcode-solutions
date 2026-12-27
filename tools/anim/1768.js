const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1768, Merge Strings Alternately. Walk one index up to the longer length. At each index take the letter of the first word if there is one, then the letter of the second word if there is one, so the tail needs no special case. Viewers play, pause, step or scrub, switch language, change speed and try random words of 2 to 5 letters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["cat", "flower"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["abc", "pqr"] },
    ex1: { name: ["Từ đầu dài hơn", "First word is longer"], input: ["hello", "w"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const w = (n) => arr(n, () => "abcdeghiklmnoprstuy"[r(0, 18)]).join(""); return [w(r(1, 5)), w(r(2, 5))];
  },
  code: [
    "out = []",
    "for i in range(max(len(word1), len(word2))):",
    "    if i < len(word1):",
    "        out.append(word1[i])",
    "    if i < len(word2):",
    "        out.append(word2[i])",
    "return \"\".join(out)",
  ],

  record([A, B]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const a = A.length, b = B.length, m = Math.max(a, b), lo = Math.min(a, b), src = [];
    for (let i = 0; i < m; i++) { if (i < a) src.push([0, i]); if (i < b) src.push([1, i]); }
    const answer = src.map(([w, i]) => (w ? B : A)[i]).join("");
    let plain = ""; for (let i = 0; i < lo; i++) plain += A[i] + B[i]; const cut = plain; plain += A.slice(lo) + B.slice(lo);
    if (plain !== answer) throw new Error("merge differs");
    const tail = (a > b ? A : B).slice(lo), nt = m - lo, long = a > b ? 1 : 2;
    push(0, ["Lấy xen kẽ từng chữ của hai từ", "Take letters from two words in turn"], ["Bắt đầu từ <b>từ 1</b>. Từ nào còn dư thì phần dư nối vào cuối.", "Start with <b>word 1</b>. Whatever is left of the longer word goes at the end."], { k: 0 });
    push(0, [`Kết quả: ${answer}`, `The result: ${answer}`], ["Màu của mỗi chữ cho biết nó đến từ từ nào.", "The colour of each letter tells which word it came from."], { k: a + b });
    push(1, ["Dừng khi một từ hết chữ?", "Stop when one word runs out?"], nt ? [`Chỉ được "<b>${cut}</b>", mất đuôi "<b>${tail}</b>" của từ ${long}.`, `That gives only "<b>${cut}</b>" and loses the tail "<b>${tail}</b>" of word ${long}.`] : ["Hai từ ở đây dài bằng nhau nên không sao. Từ dài hơn sẽ bị <b>mất đuôi</b>.", "These words have equal length, so no harm. A longer word would <b>lose its tail</b>."], { k: 2 * lo, lost: 1 });
    push(1, ["Hỏi từng chữ: còn không?", "Ask for each letter: is there one?"], ["Cho i chạy tới độ dài của <b>từ dài hơn</b>. Mỗi lượt lấy chữ thứ i của từ 1 <b>nếu có</b>, rồi của từ 2 <b>nếu có</b>.", "Let i run to the length of the <b>longer word</b>. Each turn take letter i of word 1 <b>if it exists</b>, then of word 2 <b>if it exists</b>."], { k: 0, holes: 1 });
    let k = 0;
    for (let i = 0; i < m; i++) { const has = [i < a, i < b], add = (i < a ? A[i] : "") + (i < b ? B[i] : ""); k += add.length; push(2, has[0] && has[1] ? [`i = ${i}: thêm ${A[i]} rồi ${B[i]}`, `i = ${i}: add ${A[i]}, then ${B[i]}`] : [`i = ${i}: chỉ còn ${add}`, `i = ${i}: only ${add} is left`], has[0] && has[1] ? ["Cả hai từ đều còn chữ ở chỗ này.", "Both words still have a letter here."] : [`Từ ${long === 1 ? 2 : 1} đã hết nên không góp gì. Từ ${long} góp một chữ.`, `Word ${long === 1 ? 2 : 1} has run out and adds nothing. Word ${long} adds one letter.`], { i, k, holes: 1, lines: has[0] && has[1] ? [1, 2, 3, 4, 5] : has[0] ? [1, 2, 3, 4] : [1, 2, 4, 5] }); }
    end([`"<b>${answer}</b>".`, `"<b>${answer}</b>".`], ["Mỗi chữ được chép đúng một lần: <b>O(m + n)</b>. Gom vào một danh sách rồi nối một lần.", "Each letter is copied once: <b>O(m + n)</b>. Gather them in a list and join once."], ["Hai dãy dài ngắn khác nhau: chạy tới <b>dãy dài hơn</b> và hỏi \"còn không\", khỏi viết riêng phần đuôi.", "Two sequences of different lengths: run to the <b>longer one</b> and ask \"is there one\", so the tail needs no extra code."], { k: a + b, lines: [6] });
    return { answer, steps, A, B, m, lo, src };
  },

  draw(st, g, { A, B, m, lo, src, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const row = (key, w, c, name) => { note(key + "n", name, { size: 13.5, bold: true, c }); cells(key, Array.from({ length: m }, (_, i) => w[i] || ""), (v, i) => (!v ? (st.holes ? "line~-" : "line~-") : st.lost && i >= lo ? "red#" : i === st.i ? c + "#" : c), { idx: key === "q" && st.i !== undefined ? undefined : false, max: 46, h: 36 }); };

    row("p", A, "g0", ["từ 1", "word 1"]);
    row("q", B, "g3", ["từ 2", "word 2"]);
    if (st.i === undefined) y += 18;
    note("on", ["kết quả", "result"], { size: 13.5, bold: true, c: "g2" });
    cells("o", src.map(([w, i], j) => (j < st.k ? (w ? B : A)[i] : "")), (v, j) => { const [w, i] = src[j]; return j >= st.k ? "line~" : (w ? "g3" : "g0") + (i === st.i ? "#" : ""); }, { idx: false, max: 46, h: 36 });
    if (st.done) ans(answer);
    g.text("floor", 0, y, "");
  },
};
