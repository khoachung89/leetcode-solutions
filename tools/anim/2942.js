const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2942, Find Words Containing Character. Look through each word until the wanted letter shows up, note the word's index once and move on. Viewers play, pause, step or scrub, switch language, change speed and try random lists of 3 to 5 short words.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["banana", "grape", "plum", "peach", "berry"], "a"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["abc", "bcd", "aaaa", "cbc"], "a"] },
    ex1: { name: ["Không từ nào có", "No word has it"], input: [["abc", "bcd", "aaaa", "cbc"], "z"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 5), () => arr(r(2, 6), () => "aabcde"[r(0, 5)]).join("")), "abcde"[r(0, 4)]];
  },
  code: [
    "result = []",
    "for i, word in enumerate(words):",
    "    if x in word:",
    "        result.append(i)",
    "return result",
  ],

  record([A, x]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const answer = [], S = []; A.forEach((w, i) => { const p = w.indexOf(x); if (p >= 0) answer.push(i); S.push({ i, p, f: [...answer] }); });
    const each = []; A.forEach((w, i) => { for (const c of w) if (c === x) each.push(i); }); if (String([...new Set(each)]) !== String(answer)) throw new Error("scan differs from the letter by letter count");
    const L = (a) => "[" + a.join(", ") + "]", dup = each.length > answer.length, W2 = answer.map((i) => A[i]), n = A.length;
    push(0, [`Những từ nào có chữ “${x}”?`, `Which words contain “${x}”?`], ["Trả về <b>vị trí</b> của các từ đó, tính từ 0. Thứ tự tùy ý.", "Return the <b>positions</b> of those words, counting from 0. Any order will do."], {});
    push(0, answer.length ? [`Đáp án: ${L(answer)}`, `The answer: ${L(answer)}`] : ["Không từ nào có: []", "No word has it: []"], answer.length ? [`${answer.length} từ có chữ “${x}”: ${W2.join(", ")}.`, `${answer.length} word${es(answer.length)} contain${answer.length === 1 ? "s" : ""} “${x}”: ${W2.join(", ")}.`] : ["Trả về danh sách rỗng.", "Return an empty list."], { all: 1 });
    push(1, dup ? [`Ghi mỗi lần gặp: ${L(each)}, sai`, `Noting every hit: ${L(each)}, wrong`] : ["Ghi vị trí hay ghi từ?", "Positions or words?"], dup ? ["Một từ có thể chứa chữ đó <b>nhiều lần</b>. Quét từng chữ rồi ghi hết thì vị trí bị <b>lặp lại</b>.", "A word can hold the letter <b>several times</b>. Noting every hit <b>repeats</b> its position."] : ["Đề cần <b>vị trí</b>, không phải chính các từ. Và mỗi từ chỉ được ghi <b>một lần</b>.", "The task wants <b>positions</b>, not the words. And each word is noted <b>once</b>."], dup ? { every: 1 } : {});
    push(1, ["Mỗi từ chỉ cần một câu có hay không", "Each word needs one yes or no"], ["Gặp chữ đó <b>lần đầu</b> là đủ: ghi vị trí của từ rồi sang từ kế tiếp.", "The <b>first</b> hit settles it: note the word's position and go to the next word."], {});
    S.forEach(({ i, p, f }) => push(2, p >= 0 ? [`“${A[i]}” có “${x}”: ghi ${i}`, `“${A[i]}” has “${x}”: note ${i}`] : [`“${A[i]}” không có “${x}”: bỏ qua`, `“${A[i]}” has no “${x}”: skip`], p >= 0 ? [p === A[i].length - 1 ? "Gặp ở chữ cuối cùng của từ." : `Gặp ở chữ thứ ${p + 1}, khỏi xem các chữ còn lại.`, p === A[i].length - 1 ? "It is the last letter of the word." : `Found at letter ${p + 1}, so the rest need not be read.`] : [`Đã xem hết ${A[i].length} chữ.`, `${A[i].length === 1 ? "The only letter was" : `All ${A[i].length} letters were`} read.`], { i, f, lines: i ? (p >= 0 ? [1, 2, 3] : [1, 2]) : p >= 0 ? [0, 1, 2, 3] : [0, 1, 2] }));
    end(answer.length ? [`Các vị trí cần tìm: <b>${L(answer)}</b>.`, `The position${es(answer.length)} wanted: <b>${L(answer)}</b>.`] : [`Không từ nào có “${x}”: <b>[]</b>.`, `No word has “${x}”: <b>[]</b>.`], ["Nhiều nhất là xem mỗi chữ một lần: <b>O(tổng số chữ)</b>.", "At most each letter is read once: <b>O(total letters)</b>."], ["Cần cả vị trí lẫn giá trị khi duyệt? Dùng <b>enumerate</b>. Và đọc kỹ đề: trả về <b>vị trí</b> hay chính phần tử.", "Need both position and value in a loop? Use <b>enumerate</b>. And read closely: return <b>positions</b> or the items themselves."], { all: 1, lines: [4] });
    return { answer, steps, A, x };
  },

  draw(st, g, { A, x, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const i = st.i ?? -1, f = st.all ? answer : st.f || [], hit = A.map((w) => w.indexOf(x));
    note("x", [`chữ cần tìm: ${x}`, `wanted letter: ${x}`], { size: 15.5, bold: true, c: "g1" });
    table("w", A.map((w) => [...w]), (c, a, b) => { const seen = st.all || a <= i; if (st.every) return c === x ? "red#" : "g0"; if (!seen) return "g0"; if (hit[a] < 0) return a === i ? "g1" : "line-"; return b === hit[a] ? "g2#" : b < hit[a] ? (a === i ? "g1" : "g2") : a === i ? "line~" : "g2-"; }, { max: 40, h: 38, side: A.map((_, a) => a) });
    if (st.part === 2) note("f", [`đã ghi: [${f.join(", ")}]`, `noted: [${f.join(", ")}]`], { size: 15, bold: true, c: "g2" });
    if (st.done) ans("[" + answer.join(", ") + "]");
    g.text("floor", 0, y, "");
  },
};
