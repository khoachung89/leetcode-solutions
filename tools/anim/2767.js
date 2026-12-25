const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2767, Partition String Into Minimum Beautiful Substrings. Work with the borders between characters. From every border already reached, read a binary number to the right; each time it is a power of 5, that end border can be reached with one more piece. Viewers play, pause, step or scrub, switch language, change speed and try random short binary strings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["110011011"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["1011"] },
    ex1: { name: ["Không cắt được", "It cannot be cut"], input: ["100"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [Array.from({ length: r(1, 4) }, () => ["1", "1", "101", "11001"][r(0, 3)]).join("").slice(0, 11) + (r(0, 4) ? "" : "0")];
  },
  code: [
    ["ngũ = {1, 5, 25, 125, …}          (lũy thừa của 5)", "fives = {1, 5, 25, 125, …}          (powers of 5)"],
    ["ít[0] = 0,     các ranh giới khác = ∞", "few[0] = 0,     the other borders = ∞"],
    ["với mỗi ranh giới j đã tới được   và   s[j] = 1:", "for each border j already reached   with   s[j] = 1:"],
    ["    đọc sang phải:   giá trị = giá trị × 2 + bit", "    read to the right:   value = value × 2 + bit"],
    ["    giá trị thuộc ngũ:   ít[cuối] = min(ít[cuối],   ít[j] + 1)", "    value is in fives:   few[end] = min(few[end],   few[j] + 1)"],
    ["trả về ít[n],     hoặc −1", "return few[n],     or −1"],
  ],

  record([s]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, sm = n <= 12, F = new Set([1, 5, 25, 125, 625, 3125, 15625]), D = Array(n + 1).fill(Infinity), P = Array(n + 1).fill(-1), T = []; D[0] = 0; const f = () => D.map((v) => (v === Infinity ? "" : String(v))); for (let j = 0; j < n; j++) { if (D[j] === Infinity || s[j] === "0") { if (sm) T.push({ j, no: D[j] === Infinity ? 1 : 2, E: [], D: f() }); continue; } let v = 0; const E = []; for (let i = j; i < n; i++) { v = v * 2 + Number(s[i]); if (F.has(v)) { const up = D[j] + 1 < D[i + 1]; if (up) { D[i + 1] = D[j] + 1; P[i + 1] = j; } E.push([i + 1, v, up]); } } if (sm) T.push({ j, no: 0, E, D: f() }); } const answer = D[n] === Infinity ? -1 : D[n], C = []; if (answer > 0) for (let i = n; i > 0; i = P[i]) C.unshift([P[i], i]); const pc = C.map(([a, b]) => s.slice(a, b));
    push(0, ["Cắt chuỗi bit thành lũy thừa của 5", "Cut the bits into powers of 5"], ["Mỗi mảnh bắt đầu bằng 1 và đọc ở hệ nhị phân là <b>1, 5, 25, 125, …</b> Dùng ít mảnh nhất.", "Each piece starts with 1 and reads in binary as <b>1, 5, 25, 125, …</b> Use as few as possible."], {});
    push(0, answer < 0 ? ["Không cắt được", "It cannot be cut"] : [`Ít nhất ${answer} mảnh`, `At least ${answer} piece${es(answer)}`], answer < 0 ? ["Trả về <b>−1</b>.", "Return <b>−1</b>."] : [`<b>${pc.join(" | ")}</b>, tức ${pc.map((q) => parseInt(q, 2)).join(", ")}.`, `<b>${pc.join(" | ")}</b>, that is ${pc.map((q) => parseInt(q, 2)).join(", ")}.`], { C });
    push(1, ["Luôn cắt mảnh ngắn nhất?", "Always cut the shortest piece?"], s.includes("0") ? ["Mảnh ngắn nhất là \"1\", nhưng sau đó gặp chữ <b>0 đứng đầu</b> thì bị kẹt.", "The shortest is \"1\", but then a <b>leading 0</b> blocks the way."] : ["Ở đây thì được, nhưng thường sẽ gặp chữ <b>0 đứng đầu</b> và bị kẹt.", "Fine here, but usually a <b>leading 0</b> blocks the way."], {});
    push(2, ["Nhìn vào các ranh giới", "Look at the borders"], ["Mỗi ranh giới giữ <b>số mảnh ít nhất</b> để cắt hết phần bên trái nó.", "Each border keeps the <b>fewest pieces</b> covering everything to its left."], { D: sm ? ["0", ...Array(n).fill("")] : null, lines: [0, 1] });
    T.forEach((t) => push(2, t.no === 1 ? [`Ranh giới ${t.j}: chưa tới được`, `Border ${t.j}: not reached`] : t.no === 2 ? [`Ranh giới ${t.j}: tiếp theo là số 0`, `Border ${t.j}: a 0 comes next`] : [`Từ ranh giới ${t.j}: ${t.E.length} mảnh hợp lệ`, `From border ${t.j}: ${t.E.length} valid piece${es(t.E.length)}`], t.no === 1 ? ["Không có cách cắt nào tới đây: bỏ qua.", "No cutting gets here: skip."] : t.no === 2 ? ["Mảnh không được bắt đầu bằng 0: bỏ qua.", "A piece cannot start with 0: skip."] : [`${t.E.map((e) => `${s.slice(t.j, e[0])} = <b>${e[1]}</b>`).join("; ")}.`, `${t.E.map((e) => `${s.slice(t.j, e[0])} = <b>${e[1]}</b>`).join("; ")}.`], { ...t, on: true, lines: t.no ? [2] : [2, 3, 4] })); if (!sm) push(2, ["Đi qua từng ranh giới", "Go border by border"], ["Từ mỗi chỗ tới được, thử mọi mảnh.", "From each reached one, try every piece."], { lines: [2, 3, 4] });
    end(answer < 0 ? ["Không cắt được: <b>−1</b>.", "It cannot be cut: <b>−1</b>."] : [`Ít nhất <b>${answer}</b> mảnh.`, `At least <b>${answer}</b> piece${es(answer)}.`], ["Mỗi cặp đầu, cuối xét một lần: <b>O(n²)</b>.", "Each start and end once: <b>O(n²)</b>."], ["Cắt chuỗi thành các từ trong danh sách? Quy hoạch động trên <b>các ranh giới</b>.", "Cutting a string into listed words? Dynamic programming over <b>the borders</b>."], { C, D: sm ? f() : null, lines: [5] });
    return { answer, steps, s, sm, n, answer };
  },

  draw(st, g, { s, sm, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { const pi = (i) => (st.C ? st.C.findIndex((e) => i >= e[0] && i < e[1]) : -1), c = Math.min(42, (W - 34) / n), X = (i) => W / 2 + (i + 0.5 - n / 2) * c, B = (i) => W / 2 + (i - n / 2) * c; [...s].forEach((v, i) => { const k = pi(i); g.box("a" + i, X(i), y + 18, c - 5, 34, { t: v, size: 17, bold: true, ...look(st.C && st.C.length ? "g" + (k % 5) + "!" : st.on ? (i === st.j ? (st.no ? "red" : "g1!") : i < st.j ? "-" : "") : v === "1" ? "g0" : "") }); }); y += 46; if (st.D) { st.D.forEach((v, i) => { g.line("t" + i, B(i), y - 10, B(i), y + 3, { c: "soft", w: 1.4 }); g.box("d" + i, B(i), y + 15, Math.min(28, c - 4), 24, { t: v, size: 13, bold: true, ...look(st.on && i === st.j ? (st.no ? "red!" : "g1!") : st.on && st.E.some((e) => e[0] === i) ? "g2!" : v === "" ? "~" : "") }); }); if (st.on) st.E.forEach((e) => g.line("e" + e[0], B(st.j), y + 29, B(e[0]), y + 29, { c: e[2] ? "g2" : "soft", w: e[2] ? 2.6 : 1.6, arrow: true, bend: -Math.min(40, 8 + (e[0] - st.j) * 6) })); y += st.C ? 36 : 72; if (!st.C) note("nn", ["ô dưới mỗi ranh giới: số mảnh ít nhất", "under each border: fewest pieces"], { size: 12.5 }); } }
    if (st.done) ans(answer < 0 ? "−1" : [`${answer} mảnh`, `${answer} piece${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
