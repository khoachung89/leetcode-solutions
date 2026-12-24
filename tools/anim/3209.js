const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3209, Number of Subarrays With AND Value of K. Extending a stretch can only clear bits, so the stretches ending at one place have few different AND values, in consecutive blocks. Keep each value with its count and update the blocks for every new number. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a grouped row by row bit visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[14, 7, 15, 6, 6, 12, 7], 6] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 1, 2], 1] },
    zero: { name: ["k = 0", "k = 0"], input: [[7, 3, 1, 6, 4], 0] },
  },
  random() { const n = 6 + Math.floor(Math.random() * 3), A = Array.from({ length: n }, () => { let v = 15; for (let b = 0; b < 4; b++) if (Math.random() < .28) v &= ~(1 << b); return v; }), l = Math.floor(Math.random() * (n - 1)); let k = 15; for (let i = l; i <= l + 1 + Math.floor(Math.random() * 2) && i < n; i++) k &= A[i]; return [A, k]; },
  code: [
    ["groups = []                # (giá trị AND, số đoạn)", "groups = []                # (AND value, how many)"],
    "for x in nums:",
    ["    mỗi nhóm (v, c) thành (v & x, c)", "    each group (v, c) becomes (v & x, c)"],
    ["    gộp các nhóm kề nhau có giá trị bằng nhau", "    merge neighbouring groups with equal values"],
    ["    thêm (x, 1): đoạn chỉ có x", "    add (x, 1): the stretch with just x"],
    ["    total += số đoạn của nhóm có giá trị k", "    total += the count of the group with value k"],
  ],

  record([A, k]) {
    const n = A.length, steps = [], num = (z) => String(z).replace(/\B(?=(\d{3})+(?!\d))/g, "."), numE = (z) => String(z).replace(/\B(?=(\d{3})+(?!\d))/g, ","), es = (z) => (z === 1 ? "" : "s"), push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text, ...extra }); };
    let G = [], answer = 0; const R = [], B = Math.max(1, Math.max(k, ...A).toString(2).length), pic = n <= 9 && B <= 5; A.forEach((x, i) => { const N = []; for (const [v, c] of G) { const w = v & x; if (N.length && N[N.length - 1][0] === w) N[N.length - 1][1] += c; else N.push([w, c]); } const bf = N.length; if (bf && N[bf - 1][0] === x) N[bf - 1][1]++; else N.push([x, 1]); G = N; const h = N.find((z) => z[0] === k), c = h ? h[1] : 0; answer += c; if (pic) R.push({ g: N.map((z) => [...z]), c, t: answer }); });
    if (n <= 60) { let b = 0, lz = 0; for (let i = 0; i < n; i++) { let v = -1, all = true; for (let j = i; j < n; j++) { v &= A[j]; all = all && (A[j] & k) === k; if (v === k) b++; if (all) lz++; } } if (b !== answer) throw new Error("the groups differ from testing every stretch"); var lazy = lz; } const bad = lazy !== undefined && lazy !== answer, bin = (v) => v.toString(2).padStart(B, "0"), ex = pic && n > 1 ? [A[0], A[1]] : null;

    push(0, ["AND của một đoạn", "The AND of a stretch"], [`AND giữ lại một bit khi <b>mọi số trong đoạn đều có bit đó</b>.${ex ? ` Ví dụ ${ex[0]} AND ${ex[1]} = ${ex[0] & ex[1]} (${bin(ex[0])}, ${bin(ex[1])} → ${bin(ex[0] & ex[1])}).` : ""}`, `AND keeps a bit only when <b>every number in the stretch has it</b>.${ex ? ` For example ${ex[0]} AND ${ex[1]} = ${ex[0] & ex[1]} (${bin(ex[0])}, ${bin(ex[1])} → ${bin(ex[0] & ex[1])}).` : ""}`], {});
    push(0, [`Bao nhiêu đoạn có AND bằng ${num(k)}?`, `How many stretches give ${numE(k)}?`], [`Ở đây có <b>${num(answer)}</b> đoạn liền nhau.`, `Here there ${answer === 1 ? "is" : "are"} <b>${numE(answer)}</b> contiguous stretch${answer === 1 ? "" : "es"}.`], {});
    push(1, ["Mọi số đều chứa k là đủ?", "Enough that all contain k?"], bad ? [`Đếm các đoạn mà mọi số đều có đủ các bit của ${num(k)} thì ra <b>${num(lazy)}</b>, không phải <b>${num(answer)}</b>. AND có thể còn <b>dư bit khác</b>.`, `Counting stretches where every number has all the bits of ${numE(k)} gives <b>${numE(lazy)}</b>, not <b>${numE(answer)}</b>. The AND may keep <b>other bits too</b>.`] : ["Ở đây tình cờ đúng. Nói chung, AND có thể còn <b>dư bit khác</b> ngoài các bit của k.", "It happens to be right here. In general the AND may keep <b>other bits</b> beyond those of k."], {});
    push(1, ["Thử mọi đoạn?", "Try every stretch?"], ["100.000 số có <b>5 tỉ</b> đoạn.", "100,000 numbers have <b>5 billion</b> stretches."], {});
    push(2, ["AND chỉ mất bit", "AND only loses bits"], ["Kéo đoạn dài ra bên trái thì AND <b>chỉ mất bit</b>, không bao giờ thêm. Số dưới 1 tỉ chỉ có 30 bit, nên các đoạn cùng kết thúc ở một chỗ có <b>tối đa 31 giá trị khác nhau</b>.", "Extending a stretch to the left <b>only clears bits</b>, never adds any. Numbers up to a billion have 30 bits, so the stretches ending at one place have <b>at most 31 different values</b>."], { lines: [0] });
    push(2, ["Gộp thành từng nhóm", "Keep them in groups"], ["Các đầu trái cho cùng giá trị luôn <b>nằm liền nhau</b>, nên chỉ cần nhớ <b>giá trị và số đoạn</b>. Thêm một số x: mỗi nhóm AND với x, nhóm bằng nhau thì gộp lại, rồi thêm đoạn chỉ có x.", "Starts with the same value are always <b>next to each other</b>, so remember just <b>the value and how many</b>. For a new x: AND each group with x, merge equal ones, then add the stretch with x alone."], { lines: [0, 1, 2, 3, 4] });
    if (pic) R.forEach((r, i) => { const o = i ? R[i - 1].g : []; push(2, [`Kết thúc ở số ${A[i]}`, `Ending at ${A[i]}`], [`${o.length ? `${o.map(([v]) => `${v} → ${v & A[i]}`).join(", ")}; thêm ${A[i]}. Các nhóm: ` : "Chỉ một đoạn: "}${r.g.map(([v, c]) => `<b>${v}</b> (${c} đoạn)`).join(", ")}. ${r.c ? `Thêm ${r.c}, tổng <b>${r.t}</b>` : `Không nhóm nào bằng ${k}, tổng ${r.t}`}.`, `${o.length ? `${o.map(([v]) => `${v} → ${v & A[i]}`).join(", ")}; add ${A[i]}. Groups: ` : "Just one stretch: "}${r.g.map(([v, c]) => `<b>${v}</b> (${c})`).join(", ")}. ${r.c ? `Add ${r.c}, total <b>${r.t}</b>` : `No group equals ${k}, total ${r.t}`}.`], { row: i + 1, now: i, tot: r.t, lines: [1, 2, 3, 4, 5] }); }); else push(2, ["Đi qua từng số", "Number by number"], [`Qua <b>${num(n)}</b> số, tổng <b>${num(answer)}</b>.`, `Over <b>${numE(n)}</b> number${es(n)}, the total is <b>${numE(answer)}</b>.`], { lines: [1, 2, 3, 4, 5] });
    const end = { row: n, tot: answer, final: true }; push(3, ["Đáp án", "Answer"], [`<b>${num(answer)}</b> đoạn.`, `<b>${numE(answer)}</b> stretch${answer === 1 ? "" : "es"}.`], end);
    push(3, ["Chi phí", "Cost"], ["100.000 số, mỗi số tối đa 31 nhóm: khoảng <b>3 triệu</b> bước.", "100,000 numbers with at most 31 groups each: about <b>3 million</b> steps."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["AND, OR, ước chung lớn nhất của các đoạn cùng kết thúc ở một chỗ chỉ có <b>rất ít giá trị khác nhau</b>. Nhớ theo nhóm là đếm được hết.", "AND, OR and gcd over stretches ending at one place take <b>very few different values</b>. Keep them in groups and you can count everything."], end);
    return { A, k, n, B, R, pic, answer, steps };
  },

  draw(st, g, { A, k, n, B, R, pic }) {
    const { W } = g, side = W >= 640; if (!pic) { g.text("big", W / 2, 60, [`${n} số`, `${n} number${n === 1 ? "" : "s"}`], { size: 16, c: "soft" }); g.text("floor", 0, 120, ""); return; }
    const small = { size: side ? 14 : 12.5, c: "soft" }, bin = (v) => v.toString(2).padStart(B, "0"), lw = side ? 110 : 36, rw = 38, w = Math.min(56, (W - lw - rw) / n), x0 = (W - lw - rw - n * w) / 2 + lw, X = (i) => x0 + (i + .5) * w, y0 = 100, h = 28, F = y0 + n * h + 46;
    for (let i = 0; i < n; i++) { const now = st.now === i; g.box("a" + i, X(i), 18, w - 5, 30, { t: A[i], size: 17, bold: true, r: 7, c: now ? "g1" : "line", ink: "ink", fill: now ? "tint" : "pane", on: now }); g.text("b" + i, X(i), 47, bin(A[i]), { size: Math.min(14, (w - 3) / B / .53), c: now ? "g1" : "soft", bold: now }); } g.text("bl", x0 - 8, 47, side ? ["viết theo bit", "in bits"] : "bit", { ...small, a: "end" });
    g.box("k", W / 2, 72, 150, 24, { t: `k = ${k} = ${bin(k)}`, size: 14, bold: true, r: 7, c: "g2", fill: "tint" });
    for (let i = 0; i < n; i++) { const ok = i < (st.row || 0), y = y0 + i * h; if (!ok) continue; g.text("e" + i, x0 - 8, y, side ? [`kết thúc ở ${A[i]}`, `ending at ${A[i]}`] : A[i], { size: 14, bold: st.now === i, a: "end", c: st.now === i ? "g1" : "soft" }); let a = 0; R[i].g.forEach(([v, c]) => { const hit = v === k; g.box(`g${i}_${a}`, (X(a) + X(a + c - 1)) / 2, y, c * w - 4, h - 5, { t: v, size: 14.5, bold: true, r: 6, c: hit ? "g2" : "g0", ink: hit ? undefined : "ink", fill: hit ? "solid" : "tint", on: st.now === i && !hit, layer: 1 }); a += c; }); g.text("c" + i, x0 + n * w + 8, y, R[i].c ? `+${R[i].c}` : "", { size: 15, bold: true, a: "start", c: "g2" }); }
    if (st.tot !== undefined) g.box("tot", W / 2, F - 18, 150, 30, { t: [`tổng ${st.tot} đoạn`, `total ${st.tot}`], size: 16, bold: true, r: 8, c: "g2", fill: st.final ? "solid" : "tint" });
    g.text("floor", 0, F, "");
  },
};
