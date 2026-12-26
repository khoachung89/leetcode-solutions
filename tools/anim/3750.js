const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3750, Minimum Number of Flips to Reverse Binary String. The target is the original string reversed and it never moves, so position i needs a flip exactly when it differs from its mirror position. Count those positions. Viewers play, pause, step or scrub, switch language, change speed and try random numbers from 2 to 127.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [22] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [10] },
    ex1: { name: ["Đối xứng sẵn", "Already symmetric"], input: [9] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(2, 127)];
  },
  code: [
    "s = bin(n)[2:]",
    "L = len(s)",
    "count = 0",
    "for i in range(L):",
    "    if s[i] != s[L - 1 - i]:",
    "        count += 1",
    "return count",
  ],

  record([n]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const s = n.toString(2), L = s.length, T = [...s].reverse().join(""); let q = n ^ parseInt(T, 2), answer = 0; while (q) { answer += q & 1; q >>>= 1; }
    const df = [...s].map((c, i) => c !== T[i]), pairs = answer / 2;
    push(0, ["Lật bit để thành chuỗi đảo ngược", "Flip bits to become the reversed string"], [`${num(n)} viết nhị phân là <b>${s}</b>. Đích là chính nó đọc ngược: <b>${T}</b>. Lật ít nhất bao nhiêu bit?`, `${numE(n)} in binary is <b>${s}</b>. The target is the same string backwards: <b>${T}</b>. How few flips?`], {});
    push(0, [`Đáp án: ${answer}`, `Answer: ${answer}`], answer ? [`Có <b>${answer}</b> cột mà hai hàng khác nhau, mỗi cột một lần lật.`, `The two rows differ in <b>${answer}</b> columns, one flip each.`] : ["Hai hàng giống hệt nhau, không phải lật gì.", "The two rows are identical, nothing to flip."], { upto: L - 1 });
    push(1, answer ? ["Mỗi cặp lệch lật một bit? Thiếu", "One flip per bad pair? Too few"] : ["Đối xứng thì không cần lật", "Symmetric means no flips"], answer ? [`Làm thế thì được chuỗi <b>đối xứng</b>, tốn ${pairs} lần. Nhưng đích là <b>${T}</b>, cố định từ đầu: cả <b>hai</b> đầu của cặp đều phải đổi.`, `That makes a <b>palindrome</b> with ${pairs} flip${es(pairs)}. But the target <b>${T}</b> is fixed from the start: <b>both</b> ends of the pair must change.`] : ["Coi chừng nhầm: nếu có cặp lệch, phải lật <b>cả hai</b> bit của cặp, vì đích cố định từ đầu.", "Careful: if a pair did differ, <b>both</b> its bits would have to flip, because the target is fixed from the start."], { half: answer > 0 });
    push(1, ["Mỗi vị trí tự lo cho mình", "Each position stands alone"], ["Lật một bit chỉ đổi đúng vị trí đó. Vậy so vị trí i với <b>bit gốc ở vị trí đối xứng</b>, khác nhau thì lật một lần.", "A flip changes only its own position. So compare position i with the <b>original bit at the mirror position</b>: different means one flip."], {});
    push(2, ["Đếm = 0", "Count = 0"], [`Chuỗi dài ${L}. Đi từ trái sang phải.`, `The length is ${L}. Go left to right.`], { upto: -1, cnt: 0, lines: [0, 1, 2] });
    let cnt = 0; for (let i = 0; i < L; i++) { const m = L - 1 - i; if (s[i] !== s[m]) cnt++; push(2, df[i] ? [`Vị trí ${i}: ${s[i]} ≠ ${s[m]}, đếm = ${cnt}`, `Position ${i}: ${s[i]} ≠ ${s[m]}, count = ${cnt}`] : [`Vị trí ${i}: ${s[i]} = ${s[m]}, giữ nguyên`, `Position ${i}: ${s[i]} = ${s[m]}, keep it`], i === m ? ["Đây là bit <b>chính giữa</b>, nó đối xứng với chính nó.", "This is the <b>middle</b> bit, its own mirror."] : [`Vị trí đối xứng là ${L} − 1 − ${i} = <b>${m}</b>.${df[i] ? ` Lật ${s[i]} thành ${s[m]}.` : ""}`, `The mirror position is ${L} − 1 − ${i} = <b>${m}</b>.${df[i] ? ` Flip ${s[i]} to ${s[m]}.` : ""}`], { upto: i, i, m, cnt, lines: df[i] ? [3, 4, 5] : [3, 4] }); }
    if (cnt !== answer) throw new Error("count differs from popcount");
    end([`Cần ít nhất <b>${answer}</b> lần lật.`, `At least <b>${answer}</b> flip${es(answer)}.`], ["Mỗi bit so một lần: <b>O(log n)</b> thời gian.", "Each bit is compared once: <b>O(log n)</b> time."], ["Đích <b>cố định</b> thì chỉ cần đếm chỗ khác nhau. Chỗ lệch luôn đi theo cặp, nên đáp án <b>luôn chẵn</b>.", "With a <b>fixed</b> target, just count the differences. They always come in pairs, so the answer is <b>always even</b>."], { upto: L - 1, cnt });
    return { answer, steps, s, T, L, df };
  },

  draw(st, g, { s, T, L, df, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const up = st.upto === undefined ? -1 : st.upto, q = [...s].map((_, i) => i), hf = (i) => st.half && df[i];
    y += 6;
    table("t", [[...s], [...T], q.map((i) => (st.half ? (df[i] ? (i < L / 2 ? "✓" : "?") : "") : i <= up ? (df[i] ? "✓" : "–") : ""))], (v, i, j) => { if (hf(j)) return j < L / 2 ? "g1" : "red"; if (j > up) return i === 0 && j === st.m ? "g1!" : i === 2 ? "line" : i ? "g3" : "g0"; const now = j === st.i ? "!" : ""; if (i === 0 && j === st.m) return "g1!"; return df[j] ? "g2" + (i === 2 ? "#" : "") + now : "soft" + now; }, { side: [g.t(["ban đầu", "original"]), g.t(["đích", "target"]), g.t(["lật?", "flip?"])], sw: 66, h: 40, max: 48, top: q.map(String) });
    y += 2;
    if (st.half) note("lg", ["đỏ: nửa còn lại cũng phải lật", "red: the other half must flip too"], { size: 13, c: "red" });
    else if (st.i !== undefined && st.i !== st.m) note("lg", [`cam: bit gốc đối xứng, vị trí ${st.m}`, `orange: the mirror bit, position ${st.m}`], { size: 13, c: "g1" });
    if (st.cnt !== undefined) note("c", [`đếm = ${st.cnt}`, `count = ${st.cnt}`], { size: 15, bold: true, c: "g2" });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
