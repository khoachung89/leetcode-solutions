const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1745, Palindrome Partitioning IV. A table first learns which pieces read the same both ways, then two cuts are tried with three quick lookups each. Viewers play, pause, step or scrub, switch language, change speed and try random words. It reads like a palindrome table visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["abcbdd"] },
    no: { name: ["Không cắt được", "No way to cut"], input: ["bcbddxy"] },
    long: { name: ["Từ dài hơn", "A longer word"], input: ["abacaddc"] },
  },
  random() { const R = (a) => Math.floor(Math.random() * a); return [Array.from({ length: 5 + R(4) }, () => "abc"[R(3)]).join("")]; },
  code: [
    ["for i từ cuối về đầu, j từ i tới cuối:", "for i from the end back, j from i on:"],
    ["    pal[i][j] = hai đầu giống nhau", "    pal[i][j] = the two ends match"],
    ["                và phần ruột cũng đối xứng", "                and the inside is one too"],
    ["for i nếu pal[0][i−1]:       # đoạn đầu", "for i if pal[0][i−1]:        # first piece"],
    ["    for j nếu pal[i][j] và pal[j+1][n−1]:", "    for j if pal[i][j] and pal[j+1][n−1]:"],
    ["        return true", "        return true"],
    ["return false", "return false"],
  ],

  record([s]) {
    const n = s.length, small = n <= 8, steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), P = Array.from({ length: n }, () => new Uint8Array(n)); for (let i = n - 1; i >= 0; i--) for (let j = i; j < n; j++) P[i][j] = +(s[i] === s[j] && (j - i < 2 || P[i + 1][j - 1]));
    let ans = false, cut = null; const log = []; for (let i = 1; i < n - 1 && !ans; i++) { if (!P[0][i - 1]) { if (small) log.push([i]); continue; } for (let j = i; j < n - 1; j++) { const a = P[i][j], b = P[j + 1][n - 1]; if (small) log.push([i, j, a, b]); if (a && b) { ans = true; cut = [i, j]; break; } } }
    if (n <= 60) { const ip = (t) => t === [...t].reverse().join(""); let z = false; for (let i = 1; i < n - 1; i++) for (let j = i; j < n - 1; j++) z ||= ip(s.slice(0, i)) && ip(s.slice(i, j + 1)) && ip(s.slice(j + 1)); if (z !== ans) throw new Error("trying every cut disagrees"); }
    const S = small ? { on: true } : {}, q = (a, b) => `“${s.slice(a, b + 1)}”`;
    push(0, ["Cắt thành ba đoạn đối xứng", "Cut into three palindromes"], ["Có cắt được từ này thành <b>đúng ba đoạn</b>, không đoạn nào rỗng, mà đoạn nào cũng <b>đọc xuôi ngược như nhau</b> không?", "Can this word be cut into <b>exactly three pieces</b>, none empty, each <b>reading the same both ways</b>?"], S);
    push(1, ["Cắt đâu cũng phải đọc lại", "Every cut means reading again"], ["2000 chữ có gần <b>hai triệu cặp vết cắt</b>. Mỗi cặp lại đọc cả từ để kiểm tra thì thành <b>bốn tỉ bước</b>.", "2000 letters have nearly <b>two million pairs of cuts</b>. Reading the whole word for each pair makes <b>four billion steps</b>."], S);
    push(2, ["Lập bảng trước", "Make a table first"], ["Ô (i, j) cho biết đoạn từ chữ i tới chữ j có đối xứng không: <b>hai đầu giống nhau</b> và <b>phần ruột đã đối xứng</b>.", "Cell (i, j) says whether the piece from letter i to letter j is a palindrome: <b>its ends match</b> and <b>its inside already is one</b>."], { ...S, ...(small ? { P: [] } : {}), lines: [0, 1, 2] });
    if (small) { const got = []; for (let d = 1; d <= n; d++) { const nw = []; for (let i = 0; i + d <= n; i++) if (P[i][i + d - 1]) nw.push([i, i + d - 1]); if (!nw.length) continue; got.push(...nw); const nm = [...new Set(nw.map(([a, b]) => q(a, b)))].join(", "); push(2, [`Đoạn dài ${d}`, `Pieces of length ${d}`], d === 1 ? ["Một chữ thì <b>luôn đối xứng</b>.", "A single letter is <b>always a palindrome</b>."] : [`Hai đầu giống nhau${d > 2 ? " và ruột đã đối xứng" : ""}: <b>${nm}</b>.`, `Matching ends${d > 2 ? " around a known palindrome" : ""}: <b>${nm}</b>.`], { on: true, P: got.slice(), nw, lines: [0, 1, 2] }); }
      const all = got.slice(), pick = log.length > 7 ? [...log.slice(0, 4), ...log.slice(-3)] : log; pick.forEach((e, x) => { const [i, j, a, b] = e, gap = log.length > 7 && x === 4 ? [`Bỏ qua ${log.length - 7} lần thử trượt. `, `Skipping ${log.length - 7} failed tries. `] : ["", ""]; if (j === undefined) push(2, [`Đoạn đầu ${q(0, i - 1)}`, `First piece ${q(0, i - 1)}`], [`${gap[0]}Đoạn đầu <b>không đối xứng</b>: khỏi thử vết cắt thứ hai.`, `${gap[1]}The first piece <b>is not a palindrome</b>: no need for a second cut.`], { on: true, P: all, cut: [i], ok: [0], lines: [3] }); else { const bad = !a ? q(i, j) : q(j + 1, n - 1); push(2, [`${s.slice(0, i)} | ${s.slice(i, j + 1)} | ${s.slice(j + 1)}`, `${s.slice(0, i)} | ${s.slice(i, j + 1)} | ${s.slice(j + 1)}`], a && b ? [`${gap[0]}Tra ba ô, cả ba đều có dấu: <b>cắt được</b>!`, `${gap[1]}Three lookups, all three marked: <b>it works</b>!`] : [`${gap[0]}${bad} <b>không đối xứng</b>.`, `${gap[1]}${bad} <b>is not a palindrome</b>.`], { on: true, P: all, cut: [i, j], ok: [1, a, b], lines: a && b ? [4, 5] : [3, 4] }); } }); }
    else push(2, ["Thử hai vết cắt", "Try two cuts"], ["Mỗi cặp vết cắt chỉ cần <b>tra ba ô</b> trong bảng.", "Each pair of cuts needs just <b>three lookups</b> in the table."], { lines: [3, 4, 5] });
    const E = small ? { on: true, P: P.flatMap((r, i) => [...r].flatMap((v, j) => (v ? [[i, j]] : []))), ...(ans ? { cut, ok: [1, 1, 1] } : {}), end: true } : {}; push(3, [`Kết quả: ${ans}`, `Result: ${ans}`], ans ? (small ? [`Cắt thành <b>${s.slice(0, cut[0])} | ${s.slice(cut[0], cut[1] + 1)} | ${s.slice(cut[1] + 1)}</b>.`, `Cut it as <b>${s.slice(0, cut[0])} | ${s.slice(cut[0], cut[1] + 1)} | ${s.slice(cut[1] + 1)}</b>.`] : ["<b>Có cách cắt</b>.", "<b>There is a way</b>."]) : ["Thử hết mọi cặp vết cắt, <b>không cặp nào được</b>.", "Every pair of cuts was tried and <b>none works</b>."], { ...E, lines: ans ? [5] : [6] });
    push(3, ["Chi phí", "Cost"], ["Bảng có n² / 2 ô, số cặp vết cắt cũng vậy, mỗi thứ một bước: <b>O(n²)</b>.", "The table has n² / 2 cells and there are as many pairs of cuts, one step each: <b>O(n²)</b>."], E);
    push(3, ["Điều nên nhớ", "What to remember"], ["Hỏi đi hỏi lại <b>đoạn này có đối xứng không</b>? Lập bảng một lần, từ đoạn ngắn tới đoạn dài, rồi chỉ việc tra.", "Asking <b>is this piece a palindrome</b> again and again? Fill the table once, from short to long, then just look up."], E);
    return { answer: ans, steps, s, n, small };
  },

  draw(st, g, { s, n, small }) {
    const { W } = g, side = W > 640; if (!small) { g.text("big", W / 2, 60, [`Từ dài ${n} chữ`, `A word of ${n} letters`], { size: 16 }); g.text("floor", 0, 200, ""); return; }
    const c = st.cut, seg = (i) => (!c ? -1 : i < c[0] ? 0 : c[1] === undefined ? -1 : i <= c[1] ? 1 : 2), gap = 12, u = Math.min(42, (W - 30) / n), k = c ? (c[1] === undefined ? 1 : 2) : 0, w = n * u + k * gap, X = (i) => W / 2 - w / 2 + (i + 0.5) * u + (c ? (i >= c[0]) * gap + (c[1] !== undefined && i > c[1]) * gap : 0); for (let i = 0; i < n; i++) { const q = seg(i), ok = q >= 0 && st.ok[q]; g.box("s" + i, X(i), 22, u - 5, 36, { t: s[i], size: 19, bold: true, c: q < 0 ? "soft" : ok ? "g2" : "red", fill: q < 0 ? "pane" : "tint", r: 5 }); }
    if (st.P) { const v = side ? 34 : 31, h = 29, x0 = W / 2 - (n * v) / 2 + 12, y0 = 90, has = new Set(st.P.map((p) => p.join())), nw = new Set((st.nw || []).map((p) => p.join())), use = c ? [[0, c[0] - 1], ...(c[1] === undefined ? [] : [[c[0], c[1]], [c[1] + 1, n - 1]])].map((p) => p.join()) : []; for (let i = 0; i < n; i++) { g.text("ch" + i, x0 + (i + 0.5) * v, y0 - 25, s[i], { size: 15, bold: true }); g.text("rh" + i, x0 - 12, y0 + i * h, s[i], { size: 15, bold: true }); for (let j = i; j < n; j++) { const key = i + "," + j, on = has.has(key), z = use.indexOf(key), n1 = nw.has(key), col = z >= 0 ? (st.ok[z] ? "g2" : "red") : n1 ? "g1" : on ? "g0" : "line"; g.box("p" + key, x0 + (j + 0.5) * v, y0 + i * h, v - 4, h - 4, { t: on ? "✓" : "", size: 14, bold: true, c: col, fill: on || z >= 0 ? "tint" : "pane", on: z >= 0 || n1, dim: !on && z < 0, r: 4 }); } } }
    g.text("floor", 0, 90 + n * 29 - 8, "");
  },
};
