const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2302, Count Subarrays With Score Less Than K. A window grows on the right and shrinks on the left while sum times length is too big, and each right end adds the window's length. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a sliding window visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 1, 4, 3, 5], 10] },
    one: { name: ["Toàn số 1", "All ones"], input: [[1, 1, 1, 1], 5] },
    all: { name: ["k rất lớn", "A huge k"], input: [[1, 2, 3], 1000] },
  },
  random() { const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1)); return [Array.from({ length: R(5, 7) }, () => R(1, 6)), R(6, 30)]; },
  code: [
    ["trái = tổng = kết quả = 0", "left = sum = result = 0"],
    ["với mỗi đầu phải:", "for each right end:"],
    ["    tổng += số[phải]", "    sum += nums[right]"],
    ["    khi tổng · độ dài ≥ k:", "    while sum · length ≥ k:"],
    ["        tổng −= số[trái];  trái += 1", "        sum −= nums[left];  left += 1"],
    ["    kết quả += phải − trái + 1", "    result += right − left + 1"],
  ],

  record([A, k]) {
    const n = A.length, small = n <= 8 && A.every((x) => x < 100), log = []; let l = 0, s = 0, ans = 0; for (let r = 0; r < n; r++) { s += A[r]; const fs = s, fl = r - l + 1, ol = l; while (s * (r - l + 1) >= k && l <= r) s -= A[l++]; const o = ans; ans += r - l + 1; if (small) log.push({ r, l, ol, fs, fl, s, w: r - l + 1, o, ans }); }
    if (n <= 200) { let z = 0; for (let i = 0; i < n; i++) { let t = 0; for (let j = i; j < n; j++) { t += A[j]; if (t * (j - i + 1) < k) z++; } } if (z !== ans) throw new Error("checking every subarray disagrees"); }
    const steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), f = (x) => String(x).replace(/\B(?=(\d{3})+$)/g, "\u00a0"), e = (x) => String(x).replace(/\B(?=(\d{3})+$)/g, ","), all = (n * (n + 1)) / 2, S = (x) => (x === 1 ? "subarray" : "subarrays");
    push(0, ["Đếm đoạn có điểm dưới k", "Count stretches scoring below k"], [`Điểm của một đoạn = <b>tổng × độ dài</b>. Có bao nhiêu đoạn con liền nhau điểm <b>nhỏ hơn ${f(k)}</b>?`, `A stretch scores its <b>sum × its length</b>. How many unbroken stretches score <b>less than ${e(k)}</b>?`], {});
    push(1, ["Tính hết mọi đoạn?", "Score every stretch?"], [`${f(n)} số đã có <b>${f(all)} đoạn</b>. Với 100\u00a0000 số thì hơn <b>5 tỉ</b>.`, `${n === 1 ? "One number gives" : `${e(n)} numbers give`} <b>${e(all)} ${n === 1 ? "stretch" : "stretches"}</b>. With 100,000 it is over <b>5 billion</b>.`], {});
    push(2, ["Dài hơn thì điểm chỉ tăng", "Longer only scores more"], ["Mọi số đều dương nên <b>bớt bên trái thì điểm giảm</b>. Với mỗi đầu phải, tìm cửa sổ dài nhất còn hợp lệ. Mọi đoạn <b>ngắn hơn cùng đầu phải</b> cũng hợp lệ.", "All numbers are positive, so <b>dropping from the left lowers the score</b>. For each right end keep the longest valid window. Every <b>shorter one with that right end</b> is valid too."], { lines: [0, 1, 3] });
    if (small) log.forEach((x) => { const cut = x.l - x.ol; push(2, [`Thêm ${A[x.r]}: ${x.w ? `cửa sổ dài ${x.w}` : "cửa sổ rỗng"}`, `Add ${A[x.r]}: ${x.w ? `window of ${x.w}` : "an empty window"}`], cut ? [`${x.fs} × ${x.fl} = ${x.fs * x.fl} chưa dưới ${k}: bỏ <b>${cut} số bên trái</b>.` + (x.w ? ` Thêm <b>${x.w} đoạn</b> kết thúc ở đây.` : " Không đoạn nào kết thúc ở đây hợp lệ."), `${x.fs} × ${x.fl} = ${x.fs * x.fl} is not below ${k}: drop <b>${cut} on the left</b>.` + (x.w ? ` Adds <b>${x.w} ${S(x.w)}</b> ending here.` : " Nothing ending here is valid.")] : [`Vẫn dưới ${k}. Thêm <b>${x.w} đoạn</b> kết thúc ở đây.`, `Still below ${k}. Adds <b>${x.w} ${S(x.w)}</b> ending here.`], { ...x, on: true, calc: x.w ? [{ t: `${x.s} × ${x.w} = ${x.s * x.w} < ${k}`, c: "g2" }] : [{ t: `${A[x.r]} × 1 ≥ ${k}`, c: "red" }], lines: cut ? [1, 2, 3, 4, 5] : [1, 2, 5] }); });
    else push(2, ["Trượt cửa sổ", "Slide the window"], ["Đầu trái <b>không bao giờ lùi lại</b>, nên tổng cộng hai đầu chỉ đi 2n bước.", "The left end <b>never moves back</b>, so both ends together take 2n steps."], { lines: [1, 2, 3, 4, 5] });
    const F = small ? { r: n, ans, end: true } : {}; push(3, [`Kết quả: ${f(ans)}`, `Result: ${e(ans)}`], small ? [`Cộng theo từng đầu phải: <b>${log.map((x) => x.w).join(" + ")}</b>.`, `Adding over the right ends: <b>${log.map((x) => x.w).join(" + ")}</b>.`] : [`<b>${f(ans)} đoạn</b> có điểm dưới ${f(k)}.`, `<b>${e(ans)} ${S(ans)}</b> score below ${e(k)}.`], F);
    push(3, ["Chi phí", "Cost"], ["Mỗi số vào cửa sổ một lần, ra nhiều nhất một lần: <b>O(n)</b>.", "Each number enters once and leaves at most once: <b>O(n)</b>."], F);
    push(3, ["Điều nên nhớ", "What to remember"], ["Đoạn hợp lệ thì <b>đoạn con của nó cũng hợp lệ</b>: dùng cửa sổ trượt, mỗi đầu phải góp <b>đúng độ dài cửa sổ</b>.", "If a valid stretch makes <b>its parts valid too</b>, slide a window: each right end adds <b>exactly the window's length</b>."], F);
    return { answer: ans, steps, A, k, n, log, small };
  },

  draw(st, g, { A, k, n, log, small }) {
    const { W } = g; if (!small) { g.text("big", W / 2, 60, [`${n} số`, `${n} ${n === 1 ? "number" : "numbers"}`], { size: 16 }); g.text("floor", 0, 200, ""); return; }
    const lab = 60, u = Math.min(74, (W - lab - 6) / n), x0 = W / 2 - (lab + n * u) / 2 + lab, X = (i) => x0 + (i + 0.5) * u, on = st.on; if (on && st.w) { const a = X(st.l) - u / 2 + 1, b = X(st.r) + u / 2 - 1; g.box("w", (a + b) / 2, 52, b - a, 60, { c: "g2", fill: "none", r: 9, layer: 0 }); }
    A.forEach((v, i) => { const q = on && i >= st.l && i <= st.r, c = on && i >= st.ol && i < st.l; g.box("a" + i, X(i), 52, u - 12, 44, { t: String(v), size: 19, bold: true, c: q ? "g2" : c ? "red" : on && i < st.l ? "line" : "g0", fill: q || !on || i > st.r ? "tint" : "pane", on: on && i === st.r, dash: c, dim: on && i < st.l && !c, r: 6 }); }); g.text("la", x0 - 8, 52, ["số", "nums"], { size: 14, a: "end" });
    g.text("s", W / 2, 108, on ? [`tổng ${st.s}, dài ${st.w}, k = ${k}`, `sum ${st.s}, length ${st.w}, k = ${k}`] : `k = ${k}`, { size: 15 }); g.text("lb", x0 - 8, 146, ["thêm", "adds"], { size: 14, a: "end", c: "g3" }); log.forEach((x, i) => { const z = st.r !== undefined && i <= st.r; g.box("c" + i, X(i), 146, u - 12, 34, { t: z ? String(x.w) : "", size: 17, bold: true, c: z ? "g3" : "line", fill: z ? "tint" : "pane", on: on && i === st.r, r: 6 }); }); g.text("t", W / 2, 190, st.ans !== undefined ? [`đã đếm: ${st.ans}`, `counted: ${st.ans}`] : "", { size: 18, bold: true, c: "g3" }); g.text("floor", 0, 208, "");
  },
};
