const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1771, Maximize Palindrome Length From Subsequences. The two words are glued together, and only palindromes whose outer letters come from different words may count. Viewers play, pause, step or scrub, switch language, change speed and try random words. It reads like a palindromic subsequence table visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["cacb", "cbba"] },
    ab: { name: ["Hai từ giống nhau", "Two equal words"], input: ["ab", "ab"] },
    no: { name: ["Không ghép được", "Nothing fits"], input: ["aab", "cdd"] },
  },
  random() { const R = (a) => Math.floor(Math.random() * a), w = (k) => Array.from({ length: k }, () => "abc"[R(3)]).join(""); return [w(3 + R(2)), w(3 + R(2))]; },
  code: [
    ["s = word1 + word2;  a = len(word1)", "s = word1 + word2;  a = len(word1)"],
    ["for đoạn (i, j) từ ngắn tới dài:", "for pieces (i, j) from short to long:"],
    ["    if s[i] == s[j]:", "    if s[i] == s[j]:"],
    ["        dp = dp[i+1][j−1] + 2", "        dp = dp[i+1][j−1] + 2"],
    ["        if i < a ≤ j: tốt nhất = max(…, dp)", "        if i < a ≤ j: best = max(best, dp)"],
    ["    else: dp = max(dp[i+1][j], dp[i][j−1])", "    else: dp = max(dp[i+1][j], dp[i][j−1])"],
    ["return tốt nhất", "return best"],
  ],

  record([p, q]) {
    const s = p + q, a = p.length, n = s.length, small = n <= 9, D = Array.from({ length: n + 1 }, () => new Int16Array(n + 1)); let best = 0, at = null; for (let i = n - 1; i >= 0; i--) { D[i][i] = 1; for (let j = i + 1; j < n; j++) { if (s[i] === s[j]) { D[i][j] = (j - 1 >= i + 1 ? D[i + 1][j - 1] : 0) + 2; if (i < a && j >= a && D[i][j] > best) { best = D[i][j]; at = [i, j]; } } else D[i][j] = Math.max(D[i + 1][j], D[i][j - 1]); } }
    if (n <= 14) { let z = 0; for (let m = 1; m < 1 << n; m++) { if (!(m & ((1 << a) - 1)) || !(m >> a)) continue; const t = [...s].filter((_, i) => (m >> i) & 1).join(""); if (t.length > z && t === [...t].reverse().join("")) z = t.length; } if (z !== best) throw new Error(`trying every choice gives ${z}, not ${best}`); }
    const keep = []; if (at) { let [i, j] = at; const L = [], R = []; while (i <= j) { if (i === j) { L.push(i); break; } if (s[i] === s[j]) { L.push(i++); R.unshift(j--); } else if (D[i + 1][j] === D[i][j]) i++; else j--; } keep.push(...L, ...R); }
    const steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), S = small ? { on: true } : {}, qz = keep.map((i) => s[i]).join("");
    push(0, ["Ghép hai phần thành từ đối xứng", "Join two picks into a palindrome"], ["Từ mỗi từ, giữ lại <b>ít nhất một chữ</b>, đúng thứ tự, rồi nối phần của từ thứ hai vào sau. Từ <b>đọc xuôi ngược như nhau</b> dài nhất là bao nhiêu?", "Keep <b>at least one letter</b> of each word, in order, and put the second pick after the first. How long can a result <b>that reads the same both ways</b> be?"], S);
    push(1, ["Dễ quên một điều kiện", "One condition is easy to forget"], ["Nối hai từ rồi tìm từ đối xứng dài nhất thì gần đúng. Nhưng nó có thể nằm <b>trọn trong một từ</b>, thế là phạm luật.", "Glue the words and find the longest palindrome: nearly right. But it may sit <b>entirely in one word</b>, which is not allowed."], S);
    push(2, ["Nhìn hai chữ ngoài cùng", "Look at the outer two letters"], ["Từ đối xứng dùng cả hai từ thì <b>chữ đầu thuộc từ thứ nhất, chữ cuối thuộc từ thứ hai</b>, và hai chữ đó giống nhau. Chỉ <b>vùng khung cam</b> được tính.", "If both words are used, the <b>first letter is from word one and the last from word two</b>, and they match. Only the <b>orange area</b> counts."], { ...S, ...(small ? { d: 0 } : {}), lines: [0] });
    if (small) { let b = 0; for (let d = 1; d <= n; d++) { const eq = []; for (let i = 0; i + d <= n; i++) if (d > 1 && s[i] === s[i + d - 1]) eq.push([i, i + d - 1]); const cr = eq.filter(([i, j]) => i < a && j >= a), o = b; cr.forEach(([i, j]) => (b = Math.max(b, D[i][j]))); push(2, [`Đoạn dài ${d}`, `Pieces of length ${d}`], d === 1 ? ["Một chữ thì tự nó đối xứng: <b>dài 1</b>.", "One letter alone is a palindrome: <b>length 1</b>."] : !eq.length ? ["Không có hai đầu nào giống nhau: lấy số <b>lớn hơn</b> giữa ô bên trái và ô bên dưới.", "No matching ends: take the <b>larger</b> of the cell to the left and the one below."] : [`Hai đầu giống nhau thì <b>cộng 2</b> vào ruột. ${cr.length ? (b > o ? `Trong vùng cam có đoạn được <b>${b}</b>, dài nhất tới giờ.` : "Trong vùng cam có đoạn khớp, nhưng <b>không dài hơn</b>.") : "Nhưng <b>không đoạn nào vắt qua hai từ</b>."}`, `Matching ends <b>add 2</b> to the inside. ${cr.length ? (b > o ? `One in the orange area reaches <b>${b}</b>, the longest so far.` : "Some in the orange area match but are <b>no longer</b>.") : "But <b>none spans both words</b>."}`], { on: true, d, best: b, lines: d === 1 ? [1] : !eq.length ? [1, 5] : cr.length ? [1, 2, 3, 4] : [1, 2, 3] }); } }
    else push(2, ["Từ ngắn tới dài", "From short to long"], ["Hai đầu giống nhau thì <b>cộng 2</b>. Chỉ ghi nhận khi hai đầu ở <b>hai từ khác nhau</b>.", "Matching ends <b>add 2</b>. Count it only when the ends lie in <b>different words</b>."], { lines: [1, 2, 3, 4, 5] });
    const F = small ? { on: true, d: n, best, keep, end: true, at } : {}; push(3, [`Kết quả: ${best}`, `Result: ${best}`], !best ? ["Hai từ <b>không có chữ chung nào</b>: trả về 0.", "The two words <b>share no letter</b>: return 0."] : small ? [`Một từ dài nhất là <b>${qz}</b>.`, `One longest result is <b>${qz}</b>.`] : [`Dài nhất là <b>${best}</b> chữ.`, `The longest has <b>${best}</b> letters.`], { ...F, lines: [6] });
    push(3, ["Chi phí", "Cost"], ["Hai từ cộng lại dài n thì bảng có <b>n² / 2 ô</b>, mỗi ô một bước. Với 2000 chữ là hai triệu ô.", "With total length n the table has <b>n² / 2 cells</b>, one step each. For 2000 letters that is two million."], F);
    push(3, ["Điều nên nhớ", "What to remember"], ["Bài quen có <b>thêm điều kiện</b>? Giữ nguyên bảng cũ, chỉ <b>đổi ô nào được tính</b> vào kết quả.", "A familiar problem with <b>one more condition</b>? Keep the old table and just <b>change which cells may count</b>."], F);
    return { answer: best, steps, s, a, n, D, small };
  },

  draw(st, g, { s, a, n, D, small }) {
    const { W } = g, side = W > 640; if (!small) { g.text("big", W / 2, 60, [`Tổng cộng ${n} chữ`, `${n} letters in all`], { size: 16 }); g.text("floor", 0, 200, ""); return; }
    const u = Math.min(38, (W - 24) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * u + (i < a ? -8 : 8); for (let i = 0; i < n; i++) { const k = st.keep?.includes(i); g.box("s" + i, X(i), 20, u - 5, 34, { t: s[i], size: 18, bold: true, c: k ? "g2" : i < a ? "g0" : "g3", fill: st.keep && !k ? "pane" : "tint", on: k, dim: st.keep && !k, r: 5 }); }
    if (st.d !== undefined) { const v = side ? 34 : 32, h = n > 7 ? 27 : 30, x0 = W / 2 - (n * v) / 2 + 12, y0 = 86; g.box("zone", x0 + ((a + n) / 2) * v, y0 + ((a - 1) / 2) * h, (n - a) * v + 2, a * h + 2, { c: "g1", fill: "none", r: 6, layer: 0 }); for (let i = 0; i < n; i++) { g.text("ch" + i, x0 + (i + 0.5) * v, y0 - 26, s[i], { size: 15, bold: true, c: i < a ? "g0" : "g3" }); g.text("rh" + i, x0 - 12, y0 + i * h, s[i], { size: 15, bold: true, c: i < a ? "g0" : "g3" }); for (let j = i; j < n; j++) { const d = j - i + 1, on = d <= st.d, now = d === st.d && !st.end, eq = d > 1 && s[i] === s[j], cr = eq && i < a && j >= a, w = st.end && st.at && st.at[0] === i && st.at[1] === j, c = w ? "g2" : !on ? "line" : cr ? "g1" : now && eq ? "g0" : "soft"; g.box(`p${i}-${j}`, x0 + (j + 0.5) * v, y0 + i * h, v - 5, h - 5, { t: on ? String(D[i][j]) : "", size: 15, bold: now || w, c, fill: w || (on && cr) || (now && eq) ? "tint" : "pane", on: w || (now && cr), dim: !on, r: 4, layer: 1 }); } } }
    g.text("floor", 0, 86 + n * (n > 7 ? 27 : 30) - 8, "");
  },
};
