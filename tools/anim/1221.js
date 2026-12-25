const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1221, Split a String in Balanced Strings. Keep the balance of R and L, and cut every time it returns to zero. Viewers play, pause, step or scrub, switch language, change speed and try random strings. It reads like a running balance visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["RLRRLLRLRL"] },
    nested: { name: ["Đoạn dài", "A long piece"], input: ["RLRRRLLRLL"] },
    whole: { name: ["Không cắt được", "No cut possible"], input: ["LLLRRR"] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n), a = [...("R".repeat(4) + "L".repeat(4))]; for (let i = 7; i > 0; i--) { const j = f(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return [a.join("")]; },
  code: [
    "balance, pieces = 0, 0",
    "for ch in s:",
    "    balance += 1 if ch == 'R' else -1",
    "    if balance == 0:",
    "        pieces += 1",
    "return pieces",
  ],

  record([s]) {
    const n = s.length, steps = [], cuts = [], bal = [0];
    // Reference answer: best split of every prefix by dynamic programming.
    const best = [0];
    for (let i = 1; i <= n; i++) { best[i] = -Infinity; for (let j = 0; j < i; j++) { const t = s.slice(j, i); if (best[j] >= 0 && [...t].filter((c) => c === "R").length * 2 === t.length) best[i] = Math.max(best[i], best[j] + 1); } }
    const plain = best[n];
    let b = 0;
    const show = (v) => String(v).replace("-", "−"), calc = () => [{ c: "g3", t: [`cân bằng <strong>${show(b)}</strong>`, `balance <strong>${show(b)}</strong>`] }, { c: "g2", t: [`đoạn <strong>${cuts.length}</strong>`, `pieces <strong>${cuts.length}</strong>`] }];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, cuts: [...cuts], bal: [...bal], ...extra }), all = [];
    [...s].reduce((v, c, i) => { const x = v + (c === "R" ? 1 : -1); if (!x) all.push(i + 1); return x; }, 0);

    push(0, ["Cắt thành nhiều đoạn cân bằng nhất", "Cut into as many balanced pieces as possible"], ["Đoạn cân bằng có <b>số chữ R bằng số chữ L</b>. Cả chuỗi đã cân bằng sẵn.", "A piece is balanced when it has <b>as many R as L</b>. The whole string is balanced already."]);
    push(0, [`Ở đây là ${plain} đoạn`, `Here it is ${plain} piece${plain === 1 ? "" : "s"}`], [`<b>${all.map((e, k) => s.slice(k ? all[k - 1] : 0, e)).join(" | ")}</b>`, `<b>${all.map((e, k) => s.slice(k ? all[k - 1] : 0, e)).join(" | ")}</b>`], { cuts: all });
    push(1, ["Thử mọi cách cắt?", "Try every way to cut?"], [`${n - 1} khe, mỗi khe cắt hoặc không: <b>2<sup>${n - 1}</sup></b> cách.`, `${n - 1} gap${n === 2 ? "" : "s"}, each cut or not: <b>2<sup>${n - 1}</sup></b> ways.`]);
    push(1, ["Cắt sớm không bao giờ thiệt", "Cutting early never hurts"], ["Cắt xong một đoạn cân bằng thì <b>phần còn lại vẫn cân bằng</b>, vẫn cắt tiếp được. Vậy cứ cân bằng là <b>cắt ngay</b>.", "After a balanced piece, <b>the rest is still balanced</b> and can be cut further. So <b>cut as soon</b> as it balances."]);

    push(2, ["Cân bằng = 0", "Balance = 0"], ["Gặp R thì cộng 1, gặp L thì trừ 1.", "R adds 1, L takes 1 away."], { calc: calc(), lines: [0] });
    [...s].forEach((c, i) => { b += c === "R" ? 1 : -1; bal.push(b); if (!b) cuts.push(i + 1); push(2, [`${c}: cân bằng ${show(b)}`, `${c}: balance ${show(b)}`], b ? ["Chưa về 0, đọc tiếp.", "Not zero yet, read on."] : ["Về 0: <b>cắt ở đây</b>.", "Back to zero: <b>cut here</b>."], { i, calc: calc(), lines: b ? [1, 2, 3] : [1, 2, 3, 4] }); });
    if (cuts.length !== plain) throw new Error("recorded run differs from dynamic programming");

    push(3, ["Xong", "Done"], [`Trả về <b>${cuts.length}</b>.`, `Return <b>${cuts.length}</b>.`], { lines: [5] });
    push(3, ["Chi phí", "Cost"], ["Một lượt, hai con số: thời gian <b>O(n)</b>, bộ nhớ <b>O(1)</b>.", "One pass, two numbers: <b>O(n)</b> time, <b>O(1)</b> memory."]);
    push(3, ["Điều nên nhớ", "What to remember"], ["Hai loại ký hiệu bù nhau thì dùng <b>một bộ đếm lên xuống</b>, và để ý lúc về 0. Bài 1021 cắt cùng kiểu này.", "For two opposite symbols use <b>one counter going up and down</b>, and watch for zero. 1021 cuts the same way."]);
    return { s, answer: cuts.length, steps };
  },

  draw(st, g, { s }) {
    const { W } = g, n = s.length, p = Math.min(56, (W - 24) / Math.max(n, 5)), c = p - Math.min(9, p * .2), y = 14 + c / 2, X = (k) => W / 2 + (k - n / 2) * p, C = ["g0", "g1", "g3", "g4"];
    let run = 0; const all = [0]; for (const ch of s) { run += ch === "R" ? 1 : -1; all.push(run); }
    const hi = Math.max(1, ...all), lo = Math.min(0, ...all), h = Math.min(24, 110 / (hi - lo)), zero = y + c / 2 + 26 + hi * h, bot = zero - lo * h;
    [...s].forEach((ch, i) => { const k = st.cuts.filter((e) => e <= i).length, done = i < (st.cuts[st.cuts.length - 1] ?? 0); g.box("c" + i, X(i + .5), y, c, c, { t: ch, size: c * .54, c: done ? C[k % 4] : "soft", fill: done ? "tint" : "pane", on: st.i === i }); });
    if (st.part > 1) { g.line("z", X(0), zero, X(n), zero, { c: "line", w: 2, dash: true }); st.bal.forEach((v, k) => { if (k) g.line("g" + k, X(k - 1), zero - st.bal[k - 1] * h, X(k), zero - v * h, { c: "g3", w: 3 }); g.box("d" + k, X(k), zero - v * h, 9, 9, { t: "", r: 5, c: v ? "g3" : "g2", fill: "solid", layer: 2 }); }); }
    st.cuts.forEach((e, k) => { if (e < n) g.line("x" + k, X(e), 6, X(e), st.part > 1 ? bot + 8 : y + c / 2 + 8, { c: "g2", w: 3, layer: 0 }); });
    g.text("floor", 0, bot + 18, "");
  },
};
