const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3146, Permutation Difference between Two Strings. Note the position of every letter of s in a table, then walk over t once and add up how far each letter has moved. Viewers play, pause, step or scrub, switch language, change speed and try random words of 3 to 7 letters and a shuffle of them.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["abcde", "edbac"] },
    ex1: { name: ["Không chữ nào dời chỗ", "No letter moves"], input: ["xyz", "xyz"] },
    ex2: { name: ["Đổi chỗ hai chữ", "Two letters swapped"], input: ["home", "hemo"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const mix = (a) => a.map((v) => [Math.random(), v]).sort((x, z) => x[0] - z[0]).map((x) => x[1]), s = mix([..."abcdeghiklmnoprstuvxy"]).slice(0, r(3, 7)); return [s.join(""), mix(s).join("")];
  },
  code: [
    "def findPermutationDifference(self, s, t):",
    "    pos = {ch: i for i, ch in enumerate(s)}",
    "    total = 0",
    "    for j, ch in enumerate(t):",
    "        total += abs(pos[ch] - j)",
    "    return total",
  ],

  record([s, t]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, pos = {}; [...s].forEach((c, i) => { pos[c] = i; });
    const d = [...t].map((c, j) => Math.abs(pos[c] - j)), answer = d.reduce((a, v) => a + v, 0);
    let plain = 0; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (s[i] === t[j]) plain += i > j ? i - j : j - i;
    if (plain !== answer) throw new Error("recorded run differs from all pairs");
    const sg = [...t].map((c, j) => pos[c] - j), sgn = sg.map((v) => (v < 0 ? `(−${-v})` : v)).join(" + "), scan = n * (n + 1) / 2;
    push(0, ["Mỗi chữ dời đi bao xa?", "How far does each letter move?"], ["<b>t</b> là <b>s</b> xáo trộn, mỗi chữ có đúng một lần. Cộng khoảng cách giữa chỗ của chữ đó trong s và trong t.", "<b>t</b> is a shuffle of <b>s</b>, every letter once. Add up the distances between each letter's place in s and in t."], { k: 0 });
    push(0, [`Đáp án: ${answer}`, `The answer: ${answer}`], [`Độ lệch của từng chữ trong t: ${d.join(" + ")} = <b>${answer}</b>.`, `The distance for each letter of t: ${d.join(" + ")} = <b>${answer}</b>.`], { k: n, all: true });
    push(1, answer ? ["Quên trị tuyệt đối thì luôn ra 0", "Without absolute values: always 0"] : ["Đừng quên trị tuyệt đối", "Do not forget the absolute value"], [answer ? `Sang trái và sang phải <b>triệt tiêu nhau</b>: ${sgn} = <b>0</b>. Phải cộng <b>độ dài</b>, không cộng hiệu có dấu.` : "Ở đây mọi hiệu đều là 0. Khi có chữ dời chỗ, hiệu có dấu sẽ <b>triệt tiêu nhau</b>, nên phải lấy trị tuyệt đối.", answer ? `Left and right moves <b>cancel out</b>: ${sgn} = <b>0</b>. Add the <b>lengths</b>, not the signed differences.` : "Here every difference is 0. Once letters move, signed differences <b>cancel out</b>, so take absolute values."], { k: 0, all: true });
    push(1, ["Ghi sẵn vị trí thay vì tìm lại", "Note the places, do not search again"], [`Dò từng chữ từ đầu s tốn <b>${scan}</b> lần nhìn, tức O(n²). Ghi trước <b>chữ nào ở ô nào</b> thì mỗi chữ chỉ cần tra một lần.`, `Scanning s from the start for each letter takes <b>${scan}</b> looks, O(n²). Note <b>which letter sits where</b> first, and each letter needs one lookup.`], { k: 0 });
    push(2, ["Lập bảng vị trí của s", "Build the table of places in s"], [[...s].map((c, i) => `${c} → ${i}`).join(", ") + ".", [...s].map((c, i) => `${c} → ${i}`).join(", ") + "."], { k: 0, tab: true, lines: [1, 2] });
    let sum = 0;
    for (let j = 0; j < n; j++) { const c = t[j]; sum += d[j]; push(2, [`${c}: |${pos[c]} − ${j}| = ${d[j]}`, `${c}: |${pos[c]} − ${j}| = ${d[j]}`], [`Trong s ở ô ${pos[c]}, trong t ở ô ${j}. Tổng tới giờ: <b>${sum}</b>.`, `Place ${pos[c]} in s, place ${j} in t. Total so far: <b>${sum}</b>.`], { k: j + 1, now: j, tab: true, sum, lines: [3, 4] }); }
    end([`Tổng độ lệch: <b>${answer}</b>.`, `The total distance: <b>${answer}</b>.`], ["Một lượt qua s, một lượt qua t: <b>O(n)</b>. Bảng có nhiều nhất 26 ô.", "One pass over s, one over t: <b>O(n)</b>. The table holds at most 26 entries."], ["Cứ phải hỏi \"phần tử này nằm ở đâu?\" thì <b>ghi sẵn vị trí vào bảng</b>, rồi tra.", "Keep asking \"where is this item?\" Then <b>store the positions in a table</b> and look them up."], { k: n, all: true, tab: true, sum, lines: [5] });
    return { answer, steps, s, t, d, pos };
  },

  draw(st, g, { s, t, d, pos, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const S = [...s], T = [...t], o = { w: W - 62, x: W / 2 + 22, max: 52, idx: false }, c = Math.min(52, (W - 62) / S.length), X = (i) => W / 2 + 22 + (i - (S.length - 1) / 2) * c, cur = st.now === undefined ? "" : t[st.now], lab = X(0) - c / 2 - 8;
    S.forEach((v, i) => g.text("si" + i, X(i), 14, i, { size: 13, bold: st.tab, c: st.tab ? (v === cur ? "g1" : "g3") : "soft" }));
    y = 24;
    const A = cells("s", S, (v) => (v === cur ? "g1#" : "g0"), o);
    g.text("ls", lab, A.y, "s", { size: 17, bold: true, a: "end" });
    y += 44;
    const B = cells("t", T, (v) => (v === cur ? "g1#" : "g0"), { ...o, idx: true });
    g.text("lt", lab, B.y, "t", { size: 17, bold: true, a: "end" });
    T.forEach((v, j) => { const on = j === st.now; if (st.all || j < st.k) g.line("way_" + v, X(pos[v]), A.y + 21, X(j), B.y - 21, { c: on ? "g1" : "soft", w: on ? 4 : 2, dim: !on && !st.all }); });
    const D = cells("d", d.map((v, j) => (j < st.k ? v : "")), (v, j) => (j >= st.k ? "line-" : j === st.now ? "g1" : "g2"), { ...o, h: 30 });
    g.text("ld", lab, D.y, g.t(["lệch", "dist."]), { size: 13, a: "end" });
    if (!st.done) note("sum", st.sum === undefined ? " " : [`tổng: ${st.sum}`, `total: ${st.sum}`], { size: 16, bold: true, c: "g2" });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
