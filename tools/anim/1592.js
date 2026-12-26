const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1592, Rearrange Spaces Between Words. Only the words and the number of spaces matter. Divide the spaces by the number of gaps; the remainder goes to the end. Viewers play, pause, step or scrub, switch language, change speed and try random 1 to 4 short words with scattered spaces.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["  a cat  sat  "] },
    ex1: { name: ["Một từ", "One word"], input: ["  hi "] },
    ex2: { name: ["Chia vừa hết", "No remainder"], input: [" we  go   up "] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const V = ["a", "go", "up", "we", "sun", "cat", "is"], n = r(1, 4); let t = " ".repeat(r(0, 2)); for (let i = 0; i < n; i++) t += V[r(0, 6)] + " ".repeat(i < n - 1 ? r(1, 3) : r(0, 2)); return [t];
  },
  code: [
    "spaces, words = text.count(\" \"), text.split()",
    "if len(words) == 1:",
    "    return words[0] + \" \" * spaces",
    "gap, extra = divmod(spaces, len(words) - 1)",
    "return (\" \" * gap).join(words) + \" \" * extra",
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const w = s.split(" ").filter(Boolean), k = s.length - w.join("").length, G = w.length - 1, gap = G ? Math.floor(k / G) : 0, ex = G ? k % G : k, answer = w.join(" ".repeat(gap)) + " ".repeat(ex), toy = s.length <= 20, n = s.length;
    if (answer.length !== n || answer.replace(/ /g, "") !== s.replace(/ /g, "")) throw new Error("letters or length changed"); { const q = (answer.trimEnd().match(/ +/g) || []).map((x) => x.length); if (q.some((x) => x !== gap) || (G && ex >= G)) throw new Error("gaps are not equal and maximal"); }
    const L = [], P = []; [...s].forEach((c, i) => (c === " " ? P : L).push(i)); const pos = {}; let p = 0, li = 0, pi = 0; for (const c of answer) { pos[c === " " ? P[pi++] : L[li++]] = p++; } const place = (g0) => { const m = {}; let x = 0, a = 0, b = 0; w.forEach((q, i) => { for (let j = 0; j < q.length; j++) m[L[a++]] = x++; if (i < g0) for (let j = 0; j < gap; j++) m[P[b++]] = x++; }); return m; };
    push(0, ["Chia đều dấu cách giữa các từ", "Share the spaces out evenly"], ["Các khoảng giữa hai từ phải <b>bằng nhau</b> và <b>rộng nhất có thể</b>. Dấu cách dư thì dồn về cuối.", "Gaps between words must be <b>equal</b> and <b>as wide as possible</b>. Spare spaces go to the end."], {});
    push(0, G ? [`Mỗi khoảng ${num(gap)}, dư ${num(ex)}`, `Each gap gets ${numE(gap)}, with ${numE(ex)} left`] : ["Một từ: mọi dấu cách về cuối", "One word: all spaces go last"], ["Tổng số dấu cách không đổi.", "The number of spaces stays the same."], { pos });
    push(1, G ? ["Dời từng dấu cách trong chuỗi cũ?", "Move the spaces around one by one?"] : ["Chia cho số khoảng?", "Divide by the number of gaps?"], G ? [ex ? `Rất rối, và dễ <b>đánh rơi ${num(ex)} dấu cách dư</b>: chuỗi mới sẽ ngắn hơn chuỗi cũ.` : "Rất rối. Vị trí cũ của các dấu cách <b>không ảnh hưởng gì</b> tới kết quả.", ex ? `It is messy, and it is easy to <b>lose the ${numE(ex)} spare space${es(ex)}</b>: the new text would be shorter than the old one.` : "It is messy. Where the spaces were <b>does not matter</b> at all."] : ["Một từ thì có <b>0</b> khoảng: chia cho 0 là lỗi. Phải xét riêng.", "One word has <b>0</b> gaps, and dividing by 0 fails. Treat it separately."], { red: true });
    push(1, ["Chỉ cần hai thứ: các từ và số dấu cách", "Only two things matter: words and space count"], ["Có <b>số từ − 1</b> khoảng. Chia số dấu cách cho nó: <b>thương</b> là độ rộng, <b>số dư</b> về cuối.", "There are <b>words − 1</b> gaps. Divide the spaces by that: the <b>quotient</b> is the width, the <b>remainder</b> goes last."], {});
    if (toy) { push(2, [`Đếm: ${num(k)} dấu cách, ${num(w.length)} từ`, `Count: ${numE(k)} space${es(k)}, ${numE(w.length)} word${es(w.length)}`], [`Các từ: ${w.join(", ")}.`, `The words: ${w.join(", ")}.`], { cnt: true, lines: [0] });
      if (!G) push(2, ["Chỉ có một từ", "There is only one word"], ["Không có khoảng nào, dồn hết dấu cách về cuối.", "There is no gap, so all spaces go to the end."], { pos, lines: [1, 2] });
      else { push(2, [`${num(k)} : ${num(G)} = ${num(gap)}, dư ${num(ex)}`, `${numE(k)} ÷ ${numE(G)} = ${numE(gap)}, remainder ${numE(ex)}`], [`${num(G)} khoảng, mỗi khoảng ${num(gap)} dấu cách.`, `${numE(G)} gap${es(G)} of ${numE(gap)} space${es(gap)}.`], { cnt: true, lines: [1, 3] }); for (let i = 1; i <= G; i++) push(2, [`Khoảng thứ ${num(i)}: ${num(gap)} dấu cách`, `Gap ${numE(i)}: ${numE(gap)} space${es(gap)}`], [`Giữa “${w[i - 1]}” và “${w[i]}”.`, `Between “${w[i - 1]}” and “${w[i]}”.`], { pos: place(i), lines: [4] }); push(2, ex ? [`${num(ex)} dấu cách dư về cuối`, `${numE(ex)} spare space${es(ex)} at the end`] : ["Không dư dấu cách nào", "No space is left over"], [`Độ dài vẫn là ${num(n)}.`, `The length is still ${numE(n)}.`], { pos, lines: [4] }); } }
    else push(2, ["Đếm rồi chia", "Count, then divide"], [`${num(k)} dấu cách, ${num(w.length)} từ.`, `${numE(k)} spaces, ${numE(w.length)} words.`], { lines: [0, 3, 4] });
    end([`${num(w.length)} từ, cách nhau ${num(gap)}, dư ${num(ex)}.`, `${numE(w.length)} word${es(w.length)}, gaps of ${numE(gap)}, ${numE(ex)} left over.`], ["Đọc chuỗi một lượt, viết một lượt: <b>O(n)</b>.", "One pass to read, one to write: <b>O(n)</b>."], ["Hỏi xem kết quả <b>phụ thuộc vào cái gì</b>, bỏ qua phần còn lại. Chia đều thì nhớ <b>số dư</b> và trường hợp <b>chia cho 0</b>.", "Ask what the result <b>depends on</b> and ignore the rest. When sharing evenly, mind the <b>remainder</b> and <b>division by 0</b>."], { pos });
    return { answer, steps, s, n, k, toy, words: w };
  },

  draw(st, g, { s, n, k, toy, words, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!toy) note("b", ["(chuỗi dài, không vẽ)", "(text too long to draw)"]); else {
      const c = Math.min(36, (W - 8) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * c, Y0 = y + 20, Y1 = y + 82; let q = -1;
      const col = {}; [...s].forEach((ch, i) => { if (ch !== " " && (i === 0 || s[i - 1] === " ")) q++; col[i] = ["g0", "g4", "g3", "g2"][q % 4]; });
      [...s].forEach((ch, i) => { const sp = ch === " "; g.box("o" + i, X(i), Y0, c - 3, 34, { t: sp ? "·" : ch, size: Math.min(18, c * .6), bold: true, r: 5, layer: 0, ...look(sp ? (st.red ? "red" : st.cnt ? "g1" : "line") : col[i]) }); });
      if (st.pos) [...s].forEach((ch, i) => { const p = st.pos[i], sp = ch === " "; if (p !== undefined) g.box("n" + i, X(p), Y1, c - 3, 34, { t: sp ? "·" : ch, size: Math.min(18, c * .6), bold: true, r: 5, ...look(sp ? "g1" : col[i]) }); });
      y += 106; note("k", ["dấu · là một dấu cách", "a dot · is one space"], { size: 13 });
    }
    if (st.done) ans(answer.length <= 22 ? "“" + answer.replace(/ /g, "·") + "”" : answer.length + " …");
    g.text("floor", 0, y, "");
  },
};
