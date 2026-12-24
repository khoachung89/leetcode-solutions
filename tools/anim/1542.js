const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1542, Find Longest Awesome Substring. After every digit the page notes which digits have been seen an odd number of times, and looks for the earliest similar note. Viewers play, pause, step or scrub, switch language, change speed and try random strings. It reads like a prefix parity bitmask visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["11214253"] },
    lc: { name: ["3242415", "3242415"], input: ["3242415"] },
    none: { name: ["Không số nào lặp", "No repeats"], input: ["1234"] },
  },
  random() { return [Array.from({ length: 8 }, () => "12345"[Math.floor(Math.random() * 5)]).join("")]; },
  code: [
    ["first = {rỗng: 0}     # chỗ sớm nhất của mỗi ghi chú", "first = {empty: 0}    # earliest place of each note"],
    ["for i, d in các chữ số của s:", "for i, d in the digits of s:"],
    ["    đảo d trong note     # lẻ thành chẵn, chẵn thành lẻ", "    flip d in note       # odd to even, even to odd"],
    ["    best = max(best, i - first[note])", "    best = max(best, i - first[note])"],
    ["    for x in 0 .. 9:     # cho phép một số lẻ", "    for x in 0 .. 9:     # one odd digit is fine"],
    "        best = max(best, i - first[note ^ x])",
    ["    nhớ first[note] nếu chưa có", "    store first[note] if it is new"],
    "return best",
  ],

  record([s]) {
    const n = s.length, small = n <= 9 && new Set(s).size <= 6, steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), first = new Map([[0, 0]]), P = [0], tr = []; let m = 0, best = 0, win = null; for (let i = 1; i <= n; i++) { const d = +s[i - 1]; m ^= 1 << d; P.push(m); let b = null, x = -1; if (first.has(m)) b = first.get(m); for (let q = 0; q < 10; q++) { const z = first.get(m ^ (1 << q)); if (z !== undefined && (b === null || z < b)) { b = z; x = q; } } if (b === null) { b = i - 1; x = d; } const len = i - b, up = len > best; if (up) { best = len; win = [b, i]; } if (!first.has(m)) first.set(m, i); tr.push({ i, d, j: b, x, len, up, best, win }); }
    if (n <= 300) { let z = 0; for (let i = 0; i < n; i++) { const c = Array(10).fill(0); let o = 0; for (let j = i; j < n; j++) { c[+s[j]]++; o += c[+s[j]] % 2 ? 1 : -1; if (o <= 1) z = Math.max(z, j - i + 1); } } if (z !== best) throw new Error(`checking every piece gives ${z}, not ${best}`); }
    const odd = (v) => { let t = ""; for (let q = 0; q < 10; q++) if ((v >> q) & 1) t += q; return t; }, sh = (v) => odd(v).split("").join(", "), pal = (t) => { const c = {}; for (const q of t) c[q] = (c[q] || 0) + 1; let h = "", o = ""; Object.keys(c).sort().forEach((q) => { h += q.repeat(c[q] >> 1); if (c[q] % 2) o = q; }); return h + o + [...h].reverse().join(""); }, w = s.slice(win[0], win[1]), ds = (x) => `${x} ${x === 1 ? "digit" : "digits"}`;

    push(0, ["Đoạn xếp lại thành đối xứng", "A piece that can become a palindrome"], ["Tìm đoạn liền nhau <b>dài nhất</b> mà nếu được đổi chỗ các chữ số trong đoạn thì xếp được thành số <b>đọc xuôi ngược như nhau</b>.", "Find the <b>longest</b> contiguous piece whose digits can be rearranged to <b>read the same both ways</b>."], {});
    push(1, ["Thử mọi đoạn?", "Try every piece?"], ["100 000 chữ số có gần <b>năm tỉ đoạn</b>. Nhưng để xếp đối xứng thì chỉ cần: <b>nhiều nhất một chữ số xuất hiện lẻ lần</b>.", "100,000 digits have almost <b>five billion pieces</b>. But a palindrome only needs this: <b>at most one digit appears an odd number of times</b>."], {});
    push(2, ["Ghi lại chữ số đang lẻ", "Note which digits are odd"], ["Sau mỗi chữ số, ghi những số đã gặp <b>lẻ lần</b> từ đầu. Hai ghi chú <b>giống nhau hoặc chỉ khác một số</b> thì đoạn ở giữa xếp đối xứng được.", "After each digit, note the ones seen an <b>odd number of times</b> so far. If two notes are <b>equal or differ in one digit</b>, the piece between them works."], small ? { at: 0, lines: [0] } : { lines: [0] });
    if (small) tr.forEach((r) => { const { i, d, j, x, len, up, best: b } = r, t = s.slice(j, i), o = odd(P[i]); push(2, [`Chữ số thứ ${i} là ${d}`, `Digit ${i} is ${d}`], [`${o ? `Đang lẻ: ${sh(P[i])}. ` : "Mọi số đều chẵn. "}Ghi chú sớm nhất ${x < 0 ? "<b>giống hệt</b>" : "<b>khác đúng một số</b>"} ở vị trí ${j}: đoạn dài ${len}${up ? ", <b>dài nhất tới giờ</b>" : ""}.`, `${o ? `Odd now: ${sh(P[i])}. ` : "Every digit is even. "}The earliest note that ${x < 0 ? "<b>is the same</b>" : "<b>differs in one digit</b>"} is at ${j}: ${ds(len)}${up ? ", <b>the longest so far</b>" : ""}.`], { at: i, r, calc: j ? [{ t: `${i} − ${j} = ${len}`, c: up ? "g2" : "g1" }] : [], lines: x < 0 ? [1, 2, 3, 6] : [1, 2, 4, 5, 6] }); });
    else push(2, ["Đi qua từng chữ số", "Go through the digits"], ["Tìm ghi chú giống hệt, rồi mười ghi chú khác một số, lấy chỗ sớm nhất.", "Look up the same note, then the ten notes that differ in one digit, and take the earliest."], { lines: [1, 2, 3, 4, 5, 6] });
    const E = small ? { at: n, win } : {};
    push(3, [`Kết quả: ${best}`, `Result: ${best}`], w.length <= 14 ? [w === pal(w) ? `Đoạn <b>${w}</b> dài ${best} và vốn đã đối xứng.` : `Đoạn <b>${w}</b> dài ${best}, xếp lại được thành <b>${pal(w)}</b>.`, w === pal(w) ? `The piece <b>${w}</b> has ${ds(best)} and already is one.` : `The piece <b>${w}</b> has ${ds(best)} and can become <b>${pal(w)}</b>.`] : [`Đoạn dài nhất có <b>${best} chữ số</b>.`, `The longest piece has <b>${ds(best)}</b>.`], { ...E, lines: [7] });
    push(3, ["Chi phí", "Cost"], ["Mỗi chữ số tra 11 ghi chú: <b>11 × n</b> bước. Chỉ có 2¹⁰ = 1024 ghi chú khác nhau.", "Each digit looks up 11 notes: <b>11 × n</b> steps. There are only 2¹⁰ = 1024 different notes."], E);
    push(3, ["Điều nên nhớ", "What to remember"], ["Chỉ quan tâm chẵn lẻ? <b>Nén số đếm thành các bit</b>, rồi so hai đoạn đầu với nhau để biết đoạn ở giữa.", "Only odd or even matters? <b>Squeeze the counts into bits</b>, then compare two prefixes to learn about the piece between."], E);
    return { answer: best, steps, s, n, P, odd, small };
  },

  draw(st, g, { s, n, P, odd, small }) {
    const { W } = g, side = W > 640; if (!small) { g.text("big", W / 2, 60, [`${n} chữ số`, `${n} digits`], { size: 16 }); g.text("floor", 0, 200, ""); return; }
    const u = Math.min(side ? 72 : 46, (W - 4) / (n + 1)), B = (i) => W / 2 + (i - n / 2) * u, X = (i) => B(i) - u / 2, r = st.r, seg = r ? [r.j, r.i] : st.win, c0 = r ? (r.up ? "g2" : "g1") : "g2";
    for (let i = 1; i <= n; i++) { const inn = seg && i > seg[0] && i <= seg[1], far = st.at !== undefined && i > st.at; g.box("d" + i, X(i), 40, u - 6, 40, { t: s[i - 1], size: 20, bold: true, c: inn ? c0 : "soft", fill: inn ? "tint" : "pane", on: r && r.i === i, dim: far, r: 6 }); }
    if (st.at !== undefined) { for (let i = 0; i <= st.at; i++) { const hot = r && r.i === i, fr = seg && seg[0] === i, en = seg && seg[1] === i, c = hot || en ? c0 : fr ? "g0" : "soft"; g.line("t" + i, B(i), 64, B(i), 98, { c: c === "soft" ? "line" : c, w: c === "soft" ? 1.5 : 2.5, layer: 0 }); g.box("n" + i, B(i), 114, u - (odd(P[i]).length > 3 ? 2 : 4), 30, { t: odd(P[i]) || "–", size: odd(P[i]).length > 3 && !side ? 13 : 15, bold: c !== "soft", c, fill: c === "soft" ? "pane" : "tint", on: hot, r: 5 }); g.text("p" + i, B(i), 142, String(i), { size: 13 }); } g.text("k", W / 2, 172, ["ghi chú: các số đang lẻ lần (– là không có)", "notes: digits odd so far (– means none)"], { size: 14 }); }
    if (r) g.text("b", W / 2, 200, [`dài nhất tới giờ: ${r.best}`, `longest so far: ${r.best}`], { size: 16, bold: true, c: "g2" }); g.text("floor", 0, 216, "");
  },
};
