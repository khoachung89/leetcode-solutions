const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3448, Count Substrings Divisible By Last Digit. For every divisor 1 to 9 a small table counts the substrings ending here by remainder, and each new digit moves remainder r to 10r plus x. Viewers play, pause, step or scrub, switch language, change speed and try random digits. It reads like a remainder table visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["340296"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["12936"] },
    sevens: { name: ["Toàn số 7", "All sevens"], input: ["7777"] },
  },
  random() { const n = 4 + Math.floor(Math.random() * 3); return [Array.from({ length: n }, () => Math.floor(Math.random() * 10)).join("")]; },
  code: [
    ["cnt[d][r] = 0 với d = 1..9, r < d", "cnt[d][r] = 0 for d = 1..9, r < d"],
    "for x in s:",
    "    for d in 1..9:",
    ["        với mỗi r: mới[(10*r + x) % d] += cnt[d][r]", "        for each r: new[(10*r + x) % d] += cnt[d][r]"],
    ["        mới[x % d] += 1        # riêng chữ số x", "        new[x % d] += 1        # the digit x alone"],
    ["        cnt[d] = mới", "        cnt[d] = new"],
    "    if x > 0: ans += cnt[x][0]",
  ],

  record([s]) {
    const n = s.length, D = [...s].map(Number), steps = [], num = (x) => String(x).replace(/\B(?=(\d{3})+(?!\d))/g, "."), numE = (x) => String(x).replace(/\B(?=(\d{3})+(?!\d))/g, ","), es = (x) => (x === 1 ? "" : "s"), push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text, ...extra }); };
    let cnt = Array.from({ length: 10 }, (_, d) => Array(d).fill(0)), ans = 0; const log = [], zero = cnt.map((r) => r.slice()); D.forEach((x, p) => { cnt = cnt.map((old, d) => { const r = Array(d).fill(0); if (d) { old.forEach((c, q) => { r[(q * 10 + x) % d] += c; }); r[x % d]++; } return r; }); const add = x ? cnt[x][0] : 0; ans += add; if (n <= 7) log.push({ p, x, cnt: cnt.map((r) => r.slice()), add, ans }); });
    let lazy = null; if (n <= 60) { let b = 0; lazy = 0; for (let p = 0; p < n; p++) { const x = D[p]; if (!x) continue; for (let l = 0; l <= p; l++) { let v = 0, a = 0, e = 0; for (let i = l; i <= p; i++) v = (v * 10 + D[i]) % x; for (let i = 0; i < l; i++) a = (a * 10 + D[i]) % x; for (let i = 0; i <= p; i++) e = (e * 10 + D[i]) % x; if (!v) b++; if (a === e) lazy++; } } if (b !== ans) throw new Error("the tables differ from testing every substring"); }
    const pic = n <= 7, bad = lazy !== null && lazy !== ans, good = (p) => { const x = D[p], o = []; for (let l = p; l >= 0; l--) if (x && Number(s.slice(l, p + 1)) % x === 0) o.push(s.slice(l, p + 1)); return o; }, seg = pic ? D.map((x, p) => good(p).filter((t) => t.length > 1 && t[0] !== "0").map((t) => [p - t.length + 1, p])).flat()[0] : null;

    push(0, ["Chia hết cho chữ số cuối", "Divisible by the last digit"], [`Lấy một đoạn liền nhau của chuỗi, đọc thành số. Đoạn được tính khi số đó <b>chia hết cho chính chữ số cuối</b> của nó, và chữ số cuối khác 0.${seg ? ` Ví dụ ${s.slice(seg[0], seg[1] + 1)} chia hết cho ${D[seg[1]]}.` : ""}`, `Take a run of neighbouring digits and read it as a number. It counts when the number is <b>divisible by its own last digit</b>, which must not be 0.${seg ? ` For example ${s.slice(seg[0], seg[1] + 1)} is divisible by ${D[seg[1]]}.` : ""}`], seg ? { seg } : {});
    push(0, ["Có bao nhiêu đoạn?", "How many are there?"], [`Tất cả có <b>${num(ans)}</b> đoạn.`, `There ${ans === 1 ? "is" : "are"} <b>${numE(ans)}</b> in all.`], { ans });
    push(1, ["So số dư của hai phần đầu?", "Compare the remainders of two prefixes?"], bad ? [`Với <b>tổng</b> thì hai phần đầu cùng số dư là đoạn giữa chia hết. Nhưng ở đây các chữ số được <b>ghép lại</b>, không phải cộng: cách đó đếm ra <b>${num(lazy)}</b> thay vì <b>${num(ans)}</b>.`, `For <b>sums</b>, two prefixes with equal remainders mean the part between is divisible. But here digits are <b>joined</b>, not added: that way counts <b>${numE(lazy)}</b> instead of <b>${numE(ans)}</b>.`] : ["Ở đây tình cờ ra đúng số. Nhưng các chữ số được <b>ghép lại</b> chứ không cộng, nên mẹo đó thường sai.", "It happens to give the right count here. But digits are <b>joined</b>, not added, so that trick usually fails."], bad ? { ans: lazy, bad: true } : {});
    push(1, ["Thử mọi đoạn?", "Test every run?"], ["Chuỗi 100.000 chữ số có <b>5 tỉ</b> đoạn, có đoạn là số dài 100.000 chữ số.", "100,000 digits give <b>5 billion</b> runs, some of them numbers with 100,000 digits."], {});
    push(2, ["Chỉ nhớ số dư", "Remember only remainders"], ["Chữ số cuối chỉ có 9 khả năng. Với mỗi số chia <b>d từ 1 tới 9</b>, bảng ghi: trong các đoạn <b>kết thúc ở đây</b>, có mấy đoạn dư 0, dư 1, dư 2…", "The last digit has just 9 options. For each divisor <b>d from 1 to 9</b>, the table says: of the runs <b>ending here</b>, how many leave remainder 0, 1, 2…"], { cnt: zero, lines: [0] });
    push(2, ["Thêm một chữ số", "Add one digit"], ["Viết thêm x vào cuối số v thì được 10v + x. Vậy mọi đoạn dư r chuyển thành dư <b>(10r + x) mod d</b>. Thêm một đoạn mới chỉ gồm x.", "Writing x after a number v gives 10v + x. So every run with remainder r moves to <b>(10r + x) mod d</b>. One new run is x alone."], { cnt: zero, lines: [2, 3, 4, 5] });
    if (pic) log.forEach((q) => { const L = good(q.p), pr = q.x && q.p ? log[q.p - 1].cnt[q.x].map((c, r) => (c ? `${r}→${(r * 10 + q.x) % q.x}` : "")).filter(Boolean).slice(0, 4).join(", ") : ""; push(2, [`Đọc chữ số ${q.x}`, `Read digit ${q.x}`], !q.x ? ["Chữ số cuối là 0 nên <b>không đếm</b> đoạn nào ở đây. Vẫn phải cập nhật các số dư.", "The last digit is 0, so <b>nothing counts</b> here. The remainders still have to be updated."] : [`${pr ? `Ở dòng ${q.x}, số dư chuyển: ${pr}. ` : ""}Dòng ${q.x}, cột dư 0 ghi <b>${q.add}</b>: ${L.join(", ")}. Tổng <b>${q.ans}</b>.`, `${pr ? `In row ${q.x} remainders move: ${pr}. ` : ""}Row ${q.x}, column 0 says <b>${q.add}</b>: ${L.join(", ")}. Total <b>${q.ans}</b>.`], { p: q.p, cnt: q.cnt, d: q.x, ans: q.ans, lines: q.x ? [1, 2, 3, 4, 5, 6] : [1, 2, 3, 4, 5] }); }); else push(2, ["Đọc hết chuỗi", "Read the whole string"], [`Mỗi chữ số cập nhật 45 ô. Tổng <b>${num(ans)}</b>.`, `Each digit updates 45 cells. Total <b>${numE(ans)}</b>.`], { lines: [1, 2, 3, 4, 5, 6] });
    const end = { cnt: pic ? log[n - 1].cnt : zero, ans, final: true }; push(3, ["Đáp án", "Answer"], [`Có <b>${num(ans)}</b> đoạn chia hết cho chữ số cuối.`, `<b>${numE(ans)}</b> run${es(ans)} ${ans === 1 ? "is" : "are"} divisible by the last digit.`], end);
    push(3, ["Chi phí", "Cost"], ["Mỗi chữ số cập nhật 1 + 2 + … + 9 = <b>45 ô</b>: chừng 4,5 triệu bước cho 100.000 chữ số.", "Each digit updates 1 + 2 + … + 9 = <b>45 cells</b>: about 4.5 million steps for 100,000 digits."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Hỏi về chia hết thì <b>chỉ cần số dư</b>. Gom mọi đoạn kết thúc ở đây theo số dư, thêm một chữ số là <b>cả nhóm chuyển cùng lúc</b>.", "For divisibility <b>only remainders matter</b>. Group all runs ending here by remainder; one more digit <b>moves whole groups at once</b>."], end);
    return { s, D, n, pic, answer: ans, steps };
  },

  draw(st, g, { D, n, pic }) {
    const { W } = g, side = W >= 640; if (!pic) { g.text("big", W / 2, 60, [`${n} chữ số`, `${n} digits`], { size: 16, c: "soft" }); g.text("floor", 0, 120, ""); return; }
    const small = { size: side ? 14 : 12.5, c: "soft" }, a = Math.min(48, (W - 20) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * a, y1 = 28; D.forEach((v, i) => { const cur = i === st.p, inS = st.seg && i >= st.seg[0] && i <= st.seg[1], past = st.p !== undefined && i < st.p; g.box("s" + i, X(i), y1, Math.min(40, a - 5), 36, { t: v, size: 20, bold: true, r: 8, c: cur ? (v ? "g1" : "soft") : inS ? "g2" : "ink", fill: cur ? "solid" : inS ? "tint" : past ? "tint" : "pane" }); });
    const c = Math.min(32, (W - 100) / 9), h = 22, tw = 40 + c * 9, x0 = (W - tw - 62) / 2 + 40, Cx = (r) => x0 + (r + .5) * c, y2 = 100, Y = (d) => y2 + (d - 1) * h, F = Y(9) + 24, tx = x0 + 9 * c + 38;
    if (st.cnt) { g.text("hr", x0 - 8, y2 - 27, ["dư", "rem"], { a: "end", size: 12.5, c: "soft" }); for (let r = 0; r < 9; r++) g.text("r" + r, Cx(r), y2 - 27, r, { size: 12.5, c: "soft" }); for (let d = 1; d < 10; d++) { const on = d === st.d; g.text("d" + d, x0 - 10, Y(d), `÷${d}`, { a: "end", size: 14.5, bold: on, c: on ? "g1" : "soft" }); for (let r = 0; r < d; r++) { const v = st.cnt[d][r], hit = on && !r; g.box(`c${d}_${r}`, Cx(r), Y(d), c - 3, h - 3, { t: v || "", size: 14, bold: on || hit, r: 4, c: hit ? "g2" : on ? "g1" : v ? "g0" : "line", fill: hit ? "solid" : v ? "tint" : "pane" }); } } }
    if (st.ans !== undefined) { const yy = st.cnt ? y2 + 14 : 100, xx = st.cnt ? tx : W / 2; g.text("tl", xx, yy - 26, ["tổng", "total"], small); g.box("tv", xx, yy, 48, 34, { t: st.ans, size: 18, bold: true, r: 8, c: st.bad ? "red" : "g2", fill: st.final ? "solid" : "tint" }); }
    g.text("floor", 0, F, "");
  },
};
