const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2081, Sum of k-Mirror Numbers. Decimal palindromes are built from their left halves in increasing order, and each is tested in base k. Viewers play, pause, step or scrub, switch language, change speed and try other bases. It reads like a palindrome generator visualizer.",
  samples: {
    main: { name: ["Hệ 3", "Base 3"], input: [3, 7] },
    two: { name: ["Hệ 2", "Base 2"], input: [2, 5] },
    seven: { name: ["Hệ 7", "Base 7"], input: [7, 9] },
  },
  random() { const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), k = R(2, 9); return [k, R(2, { 2: 8, 3: 8, 4: 9, 5: 10, 6: 9, 7: 10, 8: 10, 9: 11 }[k])]; },
  code: [
    ["độ dài = 1, 2, 3, …", "length = 1, 2, 3, …"],
    ["    nửa trái chạy từ nhỏ tới lớn:", "    the left half runs from small to large:"],
    ["        soi gương nửa trái: số đối xứng v", "        mirror the left half: palindrome v"],
    ["        viết v ở hệ k, có đối xứng không?", "        write v in base k: a palindrome too?"],
    ["        có: tổng += v, đếm += 1", "        yes: sum += v, found += 1"],
    ["        đủ n số: return tổng", "        n found: return sum"],
  ],

  record([k, n]) {
    const L = []; let t = 0, c = 0, len = 1, z = 0; const bk = (v) => { const d = []; while (v) { d.push(v % k); v = Math.floor(v / k); } return d.reverse(); }, isP = (v) => { const d = []; let x = v; while (x) { d.push(x % k); x = Math.floor(x / k); } for (let i = 0, j = d.length - 1; i < j; i++, j--) if (d[i] !== d[j]) return false; return true; }; const hits = []; for (; c < n; len++) { const h = (len + 1) >> 1; for (let a = 10 ** (h - 1); a < 10 ** h && c < n; a++) { let r = len % 2 ? Math.floor(a / 10) : a, v = a; while (r) { v = v * 10 + (r % 10); r = Math.floor(r / 10); } z++; const ok = isP(v); if (z <= 45) L.push({ v, len, ok }); if (ok) { t += v; c++; hits.push(v); } } }
    if (hits.at(-1) < 20000) { let s = 0, q = 0; const p = (x) => x === [...x].reverse().join(""); for (let v = 1; q < n; v++) if (p(String(v)) && p(v.toString(k))) { q++; s += v; } if (s !== t) throw new Error("testing every number disagrees"); }
    const small = z <= 45 && hits.at(-1) < 10000, f = (x) => String(x).replace(/\B(?=(\d{3})+$)/g, "\u00a0"), e = (x) => String(x).replace(/\B(?=(\d{3})+$)/g, ","), steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), S = small ? { u: 0 } : {};
    push(0, ["Đối xứng ở cả hai hệ đếm", "A palindrome in two bases"], [`Số gương là số <b>đọc xuôi ngược như nhau</b> ở cả hệ 10 lẫn <b>hệ ${k}</b>. Tính tổng của <b>${n} số nhỏ nhất</b>.`, `A mirror number <b>reads the same both ways</b> in base 10 and in <b>base ${k}</b>. Add up the <b>${n} smallest</b>.`], S);
    push(1, ["Thử từng số một?", "Test every number?"], ["Số gương rất thưa: 30 số đầu của hệ 7 lên tới <b>hàng trăm tỉ</b>. Đếm từng số thì không bao giờ xong.", "Mirror numbers are rare: the first 30 in base 7 reach <b>hundreds of billions</b>. Counting one by one never ends."], S);
    push(2, ["Chỉ dựng số đối xứng", "Build only palindromes"], ["Biết <b>nửa trái</b> là biết cả số: 12 soi gương thành 121 hoặc 1221. Nửa trái tăng dần thì số cũng <b>tăng dần</b>, nên gặp đủ là dừng.", "The <b>left half</b> fixes the number: 12 mirrors to 121 or 1221. As the half grows so does the number, <b>in order</b>, so we stop as soon as we have enough."], { ...S, lines: [0, 1, 2] });
    if (small) { let u = 0, s = 0, q = 0; for (let l = 1; l < len; l++) { const g = L.filter((x) => x.len === l), h = g.filter((x) => x.ok); u += g.length; const o = s; h.forEach((x) => (s += x.v)); q += h.length; const ex = h.at(-1), w = g.find((x) => !x.ok); push(2, [`Số có ${l} chữ số`, `Numbers with ${l} ${l === 1 ? "digit" : "digits"}`], ex ? [`<b>${h.length} số gương</b>. Chẳng hạn ${ex.v} viết ở hệ ${k} là <b>${bk(ex.v).join("")}</b>.${w ? ` Còn ${w.v} thành ${bk(w.v).join("")}: không đối xứng.` : ""}`, `<b>${h.length} mirror ${h.length === 1 ? "number" : "numbers"}</b>. For example ${ex.v} in base ${k} is <b>${bk(ex.v).join("")}</b>.${w ? ` But ${w.v} becomes ${bk(w.v).join("")}: not a palindrome.` : ""}`] : [`<b>Không số nào</b> được. Chẳng hạn ${w.v} viết ở hệ ${k} là ${bk(w.v).join("")}.`, `<b>None</b> works. For example ${w.v} in base ${k} is ${bk(w.v).join("")}.`], { u, l, q, s, ex: (ex || w).v, calc: s > o ? [{ t: [`tổng: ${o} → ${s}`, `sum: ${o} → ${s}`], c: "g2" }] : undefined, lines: [0, 1, 2, 3, ...(h.length ? [4] : [])] }); } }
    else push(2, ["Kiểm tra ở hệ k", "Check in base k"], [`Dựng <b>${f(z)} số đối xứng</b>, số nào ở hệ ${k} cũng đối xứng thì cộng vào.`, `Build <b>${e(z)} palindromes</b> and add those that also mirror in base ${k}.`], { lines: [0, 1, 2, 3, 4] });
    const F = small ? { u: L.length, q: n, s: t, end: true } : {}; push(3, [`Kết quả: ${f(t)}`, `Result: ${e(t)}`], n <= 12 && hits.at(-1) < 1e6 ? [`Đủ ${n} số: <b>${hits.map(f).join(", ")}</b>.`, `All ${n} found: <b>${hits.map(e).join(", ")}</b>.`] : [`Số lớn nhất phải tới là <b>${f(hits.at(-1))}</b>.`, `The largest one needed is <b>${e(hits.at(-1))}</b>.`], { ...F, lines: [5] });
    push(3, ["Chi phí", "Cost"], [`Chỉ dựng ${f(z)} số thay vì đếm tới ${f(hits.at(-1))}. Số có 12 chữ số thì <b>nửa trái chỉ 6 chữ số</b>.`, `Only ${e(z)} built, instead of counting to ${e(hits.at(-1))}. A 12-digit number has a <b>left half of just 6 digits</b>.`], F);
    push(3, ["Điều nên nhớ", "What to remember"], ["Hai điều kiện, một cái <b>rất hiếm</b>? <b>Dựng thẳng</b> các số thỏa điều kiện hiếm, rồi mới kiểm tra cái kia.", "Two conditions, one of them <b>rare</b>? <b>Generate</b> what satisfies the rare one, then test the other."], F);
    return { answer: t, steps, k, n, L, bk, small };
  },

  draw(st, g, { k, n, L, bk, small }) {
    const { W } = g, side = W > 640; if (!small) { g.text("big", W / 2, 60, [`hệ ${k}, cần ${n} số`, `base ${k}, ${n} ${n === 1 ? "number" : "numbers"}`], { size: 16 }); g.text("floor", 0, 200, ""); return; }
    const w4 = L.some((x) => x.v > 999), c = side ? 15 : w4 ? 7 : 9, u = Math.min(56, (W - 4) / c); g.text("t", W / 2, 12, ["các số đối xứng ở hệ 10", "palindromes in base 10"], { size: 14 }); const R = Math.ceil(L.length / c); L.forEach((x, i) => { const s = i < st.u; g.box("v" + i, W / 2 + ((i % c) - (c - 1) / 2) * u, 42 + ((i / c) | 0) * 38, u - 5, 32, { t: s ? String(x.v) : "", size: 15, bold: x.ok, c: s ? (x.ok ? "g2" : "soft") : "line", fill: s && x.ok ? "tint" : "pane", on: s && x.v === st.ex, dim: s ? !x.ok && !st.end && x.v !== st.ex : true, r: 5 }); }); const y = 42 + R * 38 + 18; if (st.ex) { const d = bk(st.ex), v = Math.min(34, (W - 130) / d.length), ok = d.join() === [...d].reverse().join(), x0 = W / 2 - (d.length * v) / 2 + 50; g.text("e", x0 - 8, y, [`${st.ex} ở hệ ${k}:`, `${st.ex} in base ${k}:`], { size: 15, a: "end" }); d.forEach((q, i) => g.box("d" + i, x0 + (i + 0.5) * v, y, v - 3, 30, { t: String(q), size: 16, bold: true, c: d[i] === d[d.length - 1 - i] ? "g2" : "red", fill: "tint", r: 4 })); } g.text("s", W / 2, y + 36, st.u ? [`đã có ${st.q} trong ${n} số, tổng ${st.s}`, `${st.q} of ${n} found, sum ${st.s}`] : [`cần ${n} số`, `${n} needed`], { size: 15, bold: true, c: st.end ? "g2" : "ink" }); g.text("floor", 0, y + 50, "");
  },
};
