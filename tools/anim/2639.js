const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2639, Find the Width of Columns of a Grid. The width of a number is the length of its text, the minus sign included. Each column is on its own, so take the longest text in it, which need not belong to the largest number. Viewers play, pause, step or scrub, switch language, change speed and try random small grids.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[-15, 1, 3, 100], [15, 7, 12, -7], [5, 6, -2, -250]]] },
    ex1: { name: ["Chỉ một số 0", "A single zero"], input: [[[0]]] },
    ex2: { name: ["Hai số rất dài", "Two very long numbers"], input: [[[-1000000000, 1000000000]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(2, 4), n = r(2, 4); return [arr(m, () => arr(n, () => (r(0, 2) ? 1 : -1) * r(0, [9, 99, 999, 9999][r(0, 3)]) || 0))];
  },
  code: [
    "ans = []",
    "for j in range(len(grid[0])):",
    "    width = max(len(str(row[j])) for row in grid)",
    "    ans.append(width)",
    "return ans",
  ],

  record([M]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = M.length, n = M[0].length, L = M.map((v) => v.map((x) => String(x).length)), answer = M[0].map((_, j) => Math.max(...L.map((v) => v[j]))), dig = (x) => { let a = Math.abs(x), k = x < 0 ? 1 : 0; do { k++; a = Math.floor(a / 10); } while (a); return k; };
    answer.forEach((w, j) => { if (Math.max(...M.map((v) => dig(v[j]))) !== w) throw new Error("text length differs from counting digits"); });
    const t = (x) => String(x).replace("-", "−"), col = (j) => M.map((v) => v[j]), mx = answer.map((_, j) => Math.max(...col(j))), bad = answer.findIndex((w, j) => String(mx[j]).length !== w), ch = (k) => `${k} character${es(k)}`, win = answer.map((w, j) => L.findIndex((v) => v[j] === w));
    push(0, ["Mỗi cột rộng bao nhiêu?", "How wide is each column?"], ["Độ rộng của cột là số ký tự của số <b>viết dài nhất</b> trong cột. Dấu trừ cũng tính <b>một ký tự</b>.", "A column is as wide as the number that takes <b>the most characters</b> to write. A minus sign is <b>one character</b> too."], { k: 0 });
    push(0, [n > 8 ? "Kết quả" : `Kết quả: [${answer.join(", ")}]`, n > 8 ? "The result" : `The result: [${answer.join(", ")}]`], [`Cột 0: dài nhất là ${t(M[win[0]][0])}, gồm <b>${answer[0]}</b> ký tự.`, `Column 0: the longest is ${t(M[win[0]][0])}, with <b>${ch(answer[0])}</b>.`], { k: n, fin: 1 });
    push(1, ["Bẫy: chỉ đo số lớn nhất", "The trap: measuring the largest number"], bad >= 0 ? [`Cột ${bad}: số lớn nhất là ${t(mx[bad])}, dài ${String(mx[bad]).length}. Nhưng <b>${t(M[win[bad]][bad])}</b> dài tới <b>${answer[bad]}</b> vì có dấu trừ.`, `Column ${bad}: the largest is ${t(mx[bad])}, ${ch(String(mx[bad]).length)}. But <b>${t(M[win[bad]][bad])}</b> takes <b>${answer[bad]}</b>, minus sign included.`] : ["Ở đây vẫn đúng. Nhưng với cột có 15 và −15 thì sai: 15 lớn hơn, còn <b>−15 dài hơn</b> vì có dấu trừ.", "It works here. But for a column with 15 and −15 it fails: 15 is larger, yet <b>−15 is longer</b> because of the minus sign."], bad >= 0 ? { k: 0, bad, br: col(bad).indexOf(mx[bad]), gr: win[bad] } : { k: 0 });
    push(1, ["Đổi sang chuỗi rồi đo độ dài", "Turn it into text and measure"], ["Cách này tự lo cả <b>số 0</b> (dài 1) và <b>dấu trừ</b>. Các cột không ảnh hưởng nhau.", "That takes care of <b>zero</b> (length 1) and of <b>the minus sign</b>. The columns do not affect each other."], { k: 0 });
    push(2, ["Danh sách kết quả đang rỗng", "The result list is empty"], [n === 1 ? "Chỉ có một cột để xét." : `Xét lần lượt ${n} cột.`, n === 1 ? "There is only one column." : `Take the ${n} columns one by one.`], { k: 0, lines: [0] });
    for (let j = 0; j < Math.min(n, 60); j++) push(2, [`Cột ${j}: rộng ${answer[j]}`, `Column ${j}: width ${answer[j]}`], [m > 6 ? "Lấy độ dài lớn nhất." : `Độ dài: ${col(j).map((x) => `${t(x)} → ${String(x).length}`).join(",  ")}.`, m > 6 ? "Take the largest length." : `Length${es(m)}: ${col(j).map((x) => `${t(x)} → ${String(x).length}`).join(",  ")}.`], { k: j + 1, now: j, gr: win[j], lines: [1, 2, 3] });
    push(2, ["Đã đo xong mọi cột", "Every column is measured"], [n > 8 ? "Trả về danh sách." : `Trả về <b>[${answer.join(", ")}]</b>.`, n > 8 ? "Return the list." : `Return <b>[${answer.join(", ")}]</b>.`], { k: n, fin: 1, lines: [4] });
    end([`Độ rộng các cột: <b>[${answer.join(", ")}]</b>.`, `The width${es(n)}: <b>[${answer.join(", ")}]</b>.`], ["Mỗi ô đo một lần: <b>O(m · n)</b> lần đo, mỗi số dài nhiều nhất 11 ký tự.", "Each cell is measured once: <b>O(m · n)</b> measurements, each of at most 11 characters."], ["Hỏi về <b>cách viết</b> của con số thì hãy làm việc trên <b>chuỗi</b>, không phải trên giá trị.", "If the question is about how a number is <b>written</b>, work with its <b>text</b>, not its value."], { k: n, fin: 1 });
    return { answer, steps, M, n, win };
  },

  draw(st, g, { M, n, win, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 6;
    const mn = (x) => String(x).replace("-", "−"), o = { max: n < 3 ? 140 : 72, h: 40, side: M.map(() => ""), sw: 46 };
    const R = table("m", M.map((v) => v.map(mn)), (v, i, j) => (st.bad === j ? (i === st.br ? "red#" : i === st.gr ? "g2#" : "g0") : st.now === j ? (i === st.gr ? "g2#" : "g1") : st.fin && i === win[j] ? "g2" : j < st.k ? "line" : "g0"), { ...o, top: M[0].map((_, j) => j) });
    y += 4;
    table("w", [answer.map((v, j) => (j < st.k ? v : ""))], (v, i, j) => (v === "" ? "line-" : st.fin || st.now === j ? "g2#" : "g2"), { ...o, side: [["rộng", "width"]] });
    if (!st.done) note("k", ["xanh ngọc: số dài nhất trong cột", "green: the longest number in its column"], { size: 13.5 });
    if (st.done) ans("[" + answer.join(", ") + "]");
    g.text("floor", 0, y, "");
  },
};
