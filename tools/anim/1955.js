const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1955, Count Number of Special Subsequences. Three counters follow how far a subsequence of zeros, ones and twos has come. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a three state counting visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[0, 1, 2, 0, 1, 2]] },
    lc: { name: ["Hai số 2", "Two 2s"], input: [[0, 1, 2, 2]] },
    no: { name: ["Sai thứ tự", "Wrong order"], input: [[2, 2, 0, 0]] },
  },
  random() { const n = 5 + Math.floor(Math.random() * 4); return [Array.from({ length: n }, (_, i) => Math.min(2, Math.max(0, Math.floor((i / n) * 3 + Math.random() * 2 - 0.6))))]; },
  code: [
    ["a = b = c = 0   # chỉ 0; 0 rồi 1; đủ 0, 1, 2", "a = b = c = 0   # only 0s; 0s 1s; 0s 1s 2s"],
    ["với mỗi số x:", "for each number x:"],
    ["    x = 0:  a = 2a + 1", "    x = 0:  a = 2a + 1"],
    ["    x = 1:  b = 2b + a", "    x = 1:  b = 2b + a"],
    ["    x = 2:  c = 2c + b", "    x = 2:  c = 2c + b"],
    ["return c  (lấy dư 10⁹ + 7)", "return c  (modulo 10⁹ + 7)"],
  ],

  record([A]) {
    const M = 1000000007, n = A.length, small = n <= 9, L = []; let s = [0, 0, 0]; for (const x of A) { s = [...s]; s[x] = (2 * s[x] + (x ? s[x - 1] : 1)) % M; if (small) L.push(s); } const ans = s[2]; if (n <= 13) { let z = 0; for (let m = 1; m < 1 << n; m++) { let t = ""; for (let i = 0; i < n; i++) if ((m >> i) & 1) t += A[i]; if (/^0+1+2+$/.test(t)) z++; } if (z !== ans) throw new Error("listing every subsequence disagrees"); }
    const steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), S = small ? { u: 0 } : {}, f = (v) => String(v).replace(/\B(?=(\d{3})+$)/g, "\u00a0"), e = (v) => String(v).replace(/\B(?=(\d{3})+$)/g, ",");
    push(0, ["Đếm dãy 0…, 1…, 2…", "Count runs 0…, 1…, 2…"], ["Dãy đặc biệt gồm <b>vài số 0, rồi vài số 1, rồi vài số 2</b>, mỗi loại ít nhất một số. Bỏ bớt số trong mảng thì được <b>bao nhiêu dãy</b> như vậy? Chọn khác vị trí là khác dãy.", "A special sequence is <b>some 0s, then some 1s, then some 2s</b>, at least one of each. Dropping numbers from the array, <b>how many</b> can you get? Different positions count apart."], S);
    push(1, ["Liệt kê mọi cách chọn?", "List every choice?"], ["n số có <b>2 mũ n</b> cách chọn. Với n = 100\u00a0000 thì không thể.", "n numbers have <b>2 to the n</b> choices. With n = 100,000 that is impossible."], S);
    push(2, ["Chỉ có ba chặng", "Only three stages"], ["Dãy đang dở chỉ ở một trong ba chặng: <b>chỉ có 0</b>, <b>đang ở 1</b>, <b>đang ở 2</b>. Chỉ cần đếm mỗi chặng có mấy dãy.", "An unfinished sequence is in one of three stages: <b>only 0s</b>, <b>on the 1s</b>, <b>on the 2s</b>. Just count the sequences in each."], { ...S, lines: [0] });
    if (small) A.forEach((x, i) => { const o = i ? L[i - 1] : [0, 0, 0], v = L[i][x], p = x ? o[x - 1] : 1; push(2, [`Gặp số ${x}`, `Meet a ${x}`], x === 0 ? [`Mỗi dãy chỉ có 0 <b>thêm số này hoặc bỏ qua</b>: gấp đôi. Số này cũng <b>mở một dãy mới</b>: thêm 1.`, `Every sequence of 0s <b>takes it or skips it</b>: doubled. It can also <b>start a new one</b>: plus 1.`] : v ? [`Mỗi dãy đang ở ${x} thêm hoặc bỏ qua: <b>gấp đôi</b>. Mỗi dãy đang ở ${x - 1} có thể <b>bước sang ${x}</b>: cộng thêm ${p}.`, `Every sequence on the ${x}s takes it or skips it: <b>doubled</b>. Every one on the ${x - 1}s may <b>move on to ${x}</b>: plus ${p}.`] : [`Chưa có dãy nào tới số ${x - 1}, nên số ${x} này <b>không dùng được</b>.`, `No sequence has reached ${x - 1} yet, so this ${x} is <b>of no use</b>.`], { u: i + 1, i, x, calc: x === 0 || v ? [{ t: `2 × ${o[x]} + ${p} = ${v}`, c: "g2" }] : undefined, lines: [1, 2 + x] }); });
    else push(2, ["Mỗi số sửa một bộ đếm", "Each number updates one counter"], ["Gặp x: chặng x <b>gấp đôi</b> (thêm hoặc bỏ qua), cộng số dãy ở <b>chặng ngay trước</b>.", "On x, stage x <b>doubles</b> (take or skip) and gains the sequences of <b>the stage before</b>."], { lines: [1, 2, 3, 4] });
    const F = small ? { u: n, end: true } : {}; push(3, [`Kết quả: ${f(ans)}`, `Result: ${e(ans)}`], ans ? [`Có <b>${f(ans)}</b> dãy đã đủ 0, 1, 2${small ? "" : ", lấy dư 10⁹ + 7"}.`, `<b>${e(ans)}</b> ${ans === 1 ? "sequence has" : "sequences have"} all of 0, 1, 2${small ? "" : ", modulo 10⁹ + 7"}.`] : ["<b>Không dãy nào</b> đi đủ 0, 1, 2.", "<b>No sequence</b> gets through 0, 1, 2."], { ...F, lines: [5] });
    push(3, ["Chi phí", "Cost"], ["Một lượt đi qua mảng, <b>ba biến</b>.", "One pass over the array and <b>three variables</b>."], F);
    push(3, ["Điều nên nhớ", "What to remember"], ["Đếm dãy con theo khuôn: chia khuôn thành <b>các chặng</b>, mỗi số chỉ <b>ở lại</b> hoặc <b>bước sang</b> chặng sau.", "To count subsequences of a pattern, split it into <b>stages</b>: each number either <b>stays</b> or <b>moves on</b>."], F);
    return { answer: ans, steps, A, L, n, small };
  },

  draw(st, g, { A, L, n, small }) {
    const { W } = g, side = W > 640; if (!small) { g.text("big", W / 2, 60, [`mảng có ${n} số`, `an array of ${n} numbers`], { size: 16 }); g.text("floor", 0, 200, ""); return; }
    const lab = side ? 110 : 74, u = Math.min(58, (W - lab - 4) / n), x0 = W / 2 - (lab + n * u) / 2 + lab, X = (i) => x0 + (i + 0.5) * u, K = ["g0", "g1", "g3"], N = [["chỉ có 0", "only 0s"], ["đang ở 1", "on the 1s"], ["đang ở 2", "on the 2s"]]; g.text("la", x0 - 8, 24, ["mảng", "array"], { size: 14, a: "end" }); A.forEach((x, i) => g.box("a" + i, X(i), 24, u - 6, 38, { t: String(x), size: 19, bold: true, c: K[x], fill: "tint", on: i === st.i && !st.end, dim: !st.end && st.u > 0 && i >= st.u, r: 6 })); for (let r = 0; r < 3; r++) { const y = 82 + r * 42; g.text("l" + r, x0 - 8, y, N[r], { size: 14, a: "end", bold: st.x === r && !st.end, c: K[r] }); for (let i = 0; i < n; i++) { const d = i < st.u, me = i === st.i && !st.end && r === st.x, src = i === st.i - 1 && !st.end && (r === st.x || r === st.x - 1), fin = st.end && r === 2 && i === n - 1; g.box(`c${r}-${i}`, X(i), y, u - 6, 32, { t: d ? String(L[i][r]) : "", size: u < 34 ? 14 : 16, bold: true, c: !d ? "line" : me || fin ? "g2" : K[r], fill: me || fin || (src && d) ? "tint" : "pane", on: me || fin, dim: !d, r: 5 }); } } g.text("cap", W / 2, 82 + 2 * 42 + 36, ["mỗi cột: số dãy ở từng chặng sau số đó", "each column: sequences per stage so far"], { size: 14 }); g.text("floor", 0, 82 + 2 * 42 + 52, "");
  },
};
