const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3843, First Element with Unique Frequency. Count twice: how often each value appears, then how many values share each count. The first element whose count belongs to one value only is the answer. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[7, 4, 7, 2, 4, 9, 9, 9]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[20, 10, 30, 30]] },
    ex1: { name: ["Không có phần tử nào", "No such element"], input: [[10, 10, 20, 20]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 10), () => r(1, 5))];
  },
  code: [
    ["lần[x] = số lần xuất hiện của mỗi giá trị x", "freq[x] = how often each value x appears"],
    ["bao[f] = có bao nhiêu giá trị xuất hiện đúng f lần", "share[f] = how many values appear exactly f times"],
    ["với mỗi x của nums, từ trái sang phải:", "for each x of nums, left to right:"],
    ["    nếu bao[lần[x]] = 1:   return x", "    if share[freq[x]] = 1:   return x"],
    ["return −1", "return −1"],
  ],

  record([A]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const F = new Map(), Q = new Map(); A.forEach((x) => F.set(x, (F.get(x) || 0) + 1)); F.forEach((f) => Q.set(f, (Q.get(f) || 0) + 1)); const at = A.findIndex((x) => Q.get(F.get(x)) === 1), answer = at < 0 ? -1 : A[at], V = [...F], C = [...Q].sort((a, b) => a[0] - b[0]);
    push(0, ["Số lần xuất hiện không trùng ai", "A count shared with nobody"], ["Tìm phần tử <b>đầu tiên</b> mà không giá trị nào khác xuất hiện cùng số lần với nó.", "Find the <b>first</b> element such that no other value appears the same number of times."], {});
    push(0, [answer < 0 ? "Ở đây không có" : `Đáp án là ${answer}`, answer < 0 ? "There is none here" : `The answer is ${answer}`], answer < 0 ? ["Trả về <b>−1</b>.", "Return <b>−1</b>."] : [`Số ${answer} xuất hiện <b>${F.get(answer)}</b> lần, không giá trị nào khác như vậy.`, `${answer} appears <b>${F.get(answer)}</b> time${es(F.get(answer))}, and no other value does.`], { mk: at });
    push(1, ["Tìm phần tử xuất hiện một lần?", "Look for one that appears once?"], ["Không phải. Cần <b>số lần</b> là duy nhất: xuất hiện 3 lần cũng được, miễn không ai khác 3 lần.", "No. The <b>count</b> must be unique: three times is fine if no other value appears three times."], {});
    push(1, ["So với mọi giá trị khác?", "Compare with every other value?"], ["100.000 phần tử so từng đôi là <b>10 tỉ</b> bước. Đếm thêm một tầng nữa là đủ.", "100,000 elements compared pairwise is <b>10 billion</b> steps. One more layer of counting is enough."], {});
    push(2, ["Tầng 1: đếm từng giá trị", "Layer 1: count each value"], [`Có ${V.length} giá trị khác nhau.`, `There ${V.length === 1 ? "is 1 distinct value" : `are ${V.length} distinct values`}.`], { f: true, lines: [0] });
    push(2, ["Tầng 2: đếm các số lần", "Layer 2: count the counts"], [C.slice(0, 4).map(([f, k]) => `${k} giá trị xuất hiện ${f} lần`).join("; ") + (C.length > 4 ? "; …" : "."), C.slice(0, 4).map(([f, k]) => `${k} value${es(k)} appear${k === 1 ? "s" : ""} ${f} time${es(f)}`).join("; ") + (C.length > 4 ? "; …" : ".")], { f: true, q: true, lines: [1] });
    const lim = at < 0 ? A.length - 1 : at; for (let i = 0; i <= Math.min(lim, 8); i++) { const f = F.get(A[i]), k = Q.get(f), ok = k === 1; push(2, ok ? [`${A[i]}: ${f} lần, chỉ mình nó`, `${A[i]}: ${f} time${es(f)}, alone`] : [`${A[i]}: ${f} lần, có ${k} giá trị`, `${A[i]}: ${f} time${es(f)}, ${k} values`], ok ? ["Số lần này là duy nhất. <b>Dừng ở đây</b>.", "This count is unique. <b>Stop here</b>."] : ["Trùng số lần với giá trị khác, <b>đi tiếp</b>.", "It shares its count, <b>go on</b>."], { f: true, q: true, at: i, v: A[i], c: f, ok, lines: [2, 3] }); }
    end([answer < 0 ? "Không có phần tử nào: <b>−1</b>." : `Phần tử đầu tiên: <b>${answer}</b>.`, answer < 0 ? "No element qualifies: <b>−1</b>." : `The first element: <b>${answer}</b>.`], ["Hai bảng đếm và một lượt quét: <b>thời gian tuyến tính</b>.", "Two count tables and one scan: <b>linear time</b>."], ["Hỏi về <b>số lần của số lần</b>? Đếm hai tầng.", "A question about <b>counts of counts</b>? Count twice."], { f: true, q: true, mk: at, lines: [at < 0 ? 4 : 3] });
    return { answer, steps, A, V, C };
  },

  draw(st, g, { A, V, C, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const pal = ["g0", "g1", "g3", "g4", "g2"], K = (x) => pal[V.findIndex((v) => v[0] === x) % 5]; note("an", ["mảng nums", "the array nums"], { size: 13 }); cells("a", A, (v, i) => (i === st.at || i === st.mk ? (st.at != null && !st.ok ? "red!" : "g2#") : st.at != null && i < st.at ? "-" : st.f ? K(v) : ""), { max: 46, h: 38 });
    if (st.f) { note("fn", ["giá trị và số lần của nó", "each value and its count"], { size: 13 }); table("f", [V.map((v) => v[0]), V.map((v) => v[1])], (v, i, j) => K(V[j][0]) + (V[j][0] === st.v ? "!" : ""), { side: [["giá trị", "value"], ["số lần", "count"]], sw: 48, max: 48, h: 30 }); }
    if (st.q) { note("qn", ["mỗi số lần có mấy giá trị", "how many values share each count"], { size: 13 }); table("q", [C.map((c) => c[0]), C.map((c) => c[1])], (v, i, j) => (C[j][0] === st.c ? (st.ok ? "g2!" : "red!") : i && v === 1 ? "g2" : ""), { side: [["số lần", "count"], ["giá trị", "values"]], sw: 48, max: 48, h: 30 }); }
    if (st.done) { const z = String(answer).replace("-", "−"); ans([`đáp án ${z}`, `answer ${z}`]); }
    g.text("floor", 0, y, "");
  },
};
