const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 982, Triples with Bitwise AND Equal To Zero. Pairs are grouped by the value of their AND, then a sum over subsets table says how many third numbers fit each group. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a bitmask and subset sum visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 1, 3]] },
    four: { name: ["Bốn số", "Four numbers"], input: [[1, 2, 4, 6]] },
    never: { name: ["Không có bộ nào", "No triple"], input: [[5, 7, 1]] },
  },
  random() { const R = (a) => Math.floor(Math.random() * a), n = 3 + R(2); return [Array.from({ length: n }, () => R(8))]; },
  limit: 60,
  code: [
    "pair = [0] * 2**B",
    "for a in nums:",
    "    for b in nums: pair[a & b] += 1",
    "sub = count of each value in nums",
    "for bit in range(B):",
    "    for m in range(2**B):",
    "        if m has bit: sub[m] += sub[m without bit]",
    "return sum(pair[m] * sub[FULL ^ m] for m in range(2**B))",
  ],

  record([nums]) {
    const n = nums.length, steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra });
    let B = 3; while (Math.max(...nums) >> B) B++;
    const N = 1 << B, FULL = N - 1, small = B === 3, bin = (v) => v.toString(2).padStart(B, "0"), pair = Array(N).fill(0), sub = Array(N).fill(0);
    let answer = 0, slow = 0; for (const a of nums) for (const b of nums) for (const c of nums) if ((a & b & c) === 0) slow++;
    const s = (k, one, many) => `${k} ${k === 1 ? one : many}`;
    const hit = (() => { for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) for (let k = 0; k < n; k++) if (!(nums[i] & nums[j] & nums[k])) return [i, j, k]; return null; })(), three = hit || [0, 0, n - 1], v3 = three.map((i) => nums[i]), and3 = v3[0] & v3[1] & v3[2];

    push(0, ["Các số viết dạng nhị phân", "Numbers in binary"], [`Dãy có <b>${n} số</b>. Phép <b>AND</b> chỉ giữ lại bit 1 mà mọi số đều có.`, `The array holds <b>${s(n, "number", "numbers")}</b>. <b>AND</b> keeps a 1 only where every number has it.`], { nums: true });
    push(0, ["Đếm bộ ba có AND bằng 0", "Count triples whose AND is 0"], [`${v3.join(" & ")} = ${and3}, ${and3 ? "<b>không tính</b>" : "<b>tính một bộ</b>"}. Được chọn lại cùng một vị trí, và đổi thứ tự là bộ khác.`, `${v3.join(" & ")} = ${and3}, ${and3 ? "which <b>does not count</b>" : "so it <b>counts</b>"}. A position may repeat, and a new order is a new triple.`], { nums: true, three: v3 });
    push(1, ["Thử mọi bộ ba?", "Try every triple?"], [`Ở đây chỉ có ${n}³ = ${n ** 3} bộ. Nhưng đề cho tới 1000 số, là <b>1 tỉ bộ</b>, quá chậm.`, `Here that is only ${n}³ = ${n ** 3} triples. But with up to 1000 numbers it becomes <b>a billion</b>, far too slow.`], { nums: true });
    push(1, ["Nhiều cặp cho cùng một kết quả", "Many pairs give the same result"], [`Có ${n * n} cặp nhưng giá trị AND của cặp chỉ có <b>${N} khả năng</b>. Số thứ ba chỉ cần biết giá trị đó.`, `There are ${n * n} pairs, but their AND has only <b>${N} possible values</b>. The third number only cares about that value.`], { nums: true });
    push(2, ["Gom cặp, rồi hỏi số thứ ba", "Group pairs, then ask the third"], ["Đếm cặp theo giá trị m = a & b. Với mỗi m, đếm số c <b>không chạm bit nào của m</b>.", "Count pairs by the value m = a & b. For each m, count the numbers c that <b>touch no bit of m</b>."], { pair: [...pair], lines: [0] });
    nums.forEach((a, i) => { const add = {}; nums.forEach((b) => { pair[a & b]++; add[a & b] = (add[a & b] || 0) + 1; }); if (small) push(2, [`Cặp bắt đầu bằng ${a}`, `Pairs starting with ${a}`], [`Lấy ${a} AND với từng số trong dãy, được <b>${nums.map((b) => a & b).join(", ")}</b>. Cộng vào hàng “cặp”.`, `AND ${a} with every number to get <b>${nums.map((b) => a & b).join(", ")}</b>. Add them to the “pairs” row.`], { pair: [...pair], add, i, lines: [1, 2], calc: nums.map((b, j) => ({ t: `${a} & ${b} = ${a & b}`, c: "g0" })) }); });
    const top = pair.reduce((b, v, m) => v && m > b ? m : b, 0), M = top || 0;
    push(2, [`Số nào hợp với m = ${M}?`, `Which numbers fit m = ${M}?`], M ? [`m = ${bin(M)} nên c chỉ được có bit 1 ở chỗ m bằng 0, tức là c <b>nằm gọn trong ${bin(FULL ^ M)}</b>.`, `m = ${bin(M)}, so c may only have 1s where m has 0. In other words c <b>fits inside ${bin(FULL ^ M)}</b>.`] : ["m = 0 thì không có bit nào phải tránh, <b>số nào cũng hợp</b>.", "With m = 0 there is nothing to avoid, so <b>every number fits</b>."], { pair: [...pair], at: M, mate: FULL ^ M, lines: [7] });
    nums.forEach((v) => sub[v]++);
    push(2, ["Hàng thứ hai: số nằm gọn trong m", "Second row: numbers inside m"], ["Lúc đầu mỗi cột chỉ đếm <b>số đúng bằng nó</b>. Ta sẽ cộng dần cho đủ mọi số nằm gọn trong cột.", "At first each column counts only <b>numbers equal to it</b>. We add until it covers every number that fits inside."], { pair: [...pair], sub: [...sub], lines: [3] });
    for (let bit = 0; bit < B; bit++) {
      const flow = []; for (let m = 0; m < N; m++) if (m >> bit & 1) { sub[m] += sub[m ^ (1 << bit)]; flow.push([m ^ (1 << bit), m]); }
      const e = flow.at(-1);
      push(2, [`Cho bit ${1 << bit} được tự do`, `Let bit ${1 << bit} be free`], [`Cột có bit ${1 << bit} nhận thêm từ cột giống hệt nhưng <b>thiếu bit đó</b>. Ví dụ ${bin(e[1])} nhận từ ${bin(e[0])}.`, `A column with bit ${1 << bit} also takes the count of its twin <b>without that bit</b>. For instance ${bin(e[1])} takes from ${bin(e[0])}.`], { pair: [...pair], sub: [...sub], flow, lines: [4, 5, 6] });
    }
    sub.forEach((v, m) => { if (v !== nums.filter((x) => (x & m) === x).length) throw new Error("subset count"); });
    const live = pair.map((v, m) => m).filter((m) => pair[m]), terms = [];
    live.forEach((m) => {
      const f = FULL ^ m, got = pair[m] * sub[f]; answer += got; terms.push(got);
      if (small) push(2, [`m = ${m}: thêm ${got}`, `m = ${m}: add ${got}`], [`<b>${pair[m]} cặp</b> có AND bằng ${m}. Số thứ ba phải nằm trong ${bin(f)}, có <b>${sub[f]} số</b>.`, `<b>${s(pair[m], "pair has", "pairs have")}</b> AND equal to ${m}. The third must fit inside ${bin(f)}: <b>${s(sub[f], "number", "numbers")}</b>.`], { pair: [...pair], sub: [...sub], at: m, mate: f, total: answer, lines: [7], calc: [{ t: `${pair[m]} × ${sub[f]} = ${got}`, c: "g2" }, { t: [`tổng: ${answer}`, `total: ${answer}`] }] });
    });
    if (answer !== slow) throw new Error("brute force says " + slow);
    const end = { pair: [...pair], sub: [...sub], total: answer, done: true };
    push(3, [`Kết quả: ${answer}`, `Result: ${answer}`], [terms.length > 1 && terms.length < 9 ? `${terms.join(" + ")} = <b>${answer} bộ ba</b> trong ${n ** 3} bộ.` : `Có <b>${answer} bộ ba</b> trong ${n ** 3} bộ.`, `${terms.length > 1 && terms.length < 9 ? `${terms.join(" + ")} = ` : ""}<b>${s(answer, "triple", "triples")}</b> out of ${n ** 3}.`], { ...end, lines: [7] });
    push(3, ["Chi phí", "Cost"], ["Đếm cặp tốn O(n²), bảng tập con tốn O(B · 2^B) với B = 16 bit: <b>vài triệu phép tính</b> thay cho 1 tỉ. Bộ nhớ <b>O(2^B)</b>.", "Counting pairs takes O(n²) and the subset table O(B · 2^B) with B = 16 bits: <b>a few million steps</b> instead of a billion. Memory is <b>O(2^B)</b>."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["“Không chung bit với m” nghĩa là <b>nằm gọn trong phần bù của m</b>. Cộng dồn từng bit một sẽ đếm được mọi tập con.", "“Shares no bit with m” means <b>fits inside the complement of m</b>. Adding one bit at a time counts all subsets."], end);
    return { answer, steps, nums, B, N, small };
  },

  draw(st, g, { nums, B, N }) {
    const { W } = g, side = W > 640, cols = N > 8 ? Math.min(N, 16) : 8;
    g.text("floor", 0, 246, "");
    const bits = (key, x, y, v, z, on, c = "g0") => { for (let b = 0; b < B; b++) { const o = v >> (B - 1 - b) & 1; g.box(`${key}${b}`, x + (b - (B - 1) / 2) * z, y, z - 3, z - 3, { t: o, size: z > 24 ? 17 : 14, bold: !!o, r: 4, c: o ? c : "line", fill: o ? "tint" : "pane", on: on && !!o, ink: o ? undefined : "soft" }); } };
    if (st.nums) {
      if (st.three) {
        st.three.forEach((v, i) => { const y = 26 + i * 44; g.text("tv" + i, W / 2 - B * 17 - 34, y, v, { size: 18, bold: true }); bits("tb" + i, W / 2, y, v, 34); if (i) g.text("ta" + i, W / 2 - B * 17 - 62, y, "&", { size: 17, c: "soft" }); });
        const r = st.three.reduce((a, b) => a & b), y = 172, w = B * 17 + 70; g.line("tl", W / 2 - w, 138, W / 2 + w - 40, 138, { c: "ink", w: 1.5 });
        g.text("tr", W / 2 - B * 17 - 34, y, r, { size: 18, bold: true, c: r ? "red" : "g2" }); bits("trb", W / 2, y, r, 34, true, "red");
      } else {
        const n = nums.length, p = Math.min(side ? 170 : 116, (W - 8) / n), z = Math.min(30, (p - 10) / B);
        nums.forEach((v, i) => { const x = W / 2 + (i - (n - 1) / 2) * p; g.text("nv" + i, x, 62, v, { size: 24, bold: true }); bits("nb" + i, x, 104, v, z); });
      }
      return;
    }
    const lab = side ? 100 : 0, p = Math.min(side ? 80 : 60, (W - 6 - lab) / cols), x0 = W / 2 - cols * p / 2 + lab / 2, X = (m) => x0 + (m + .5) * p, cw = Math.min(p - 6, 54);
    const names = [["m", "m"], ["cặp", "pairs"], ["nằm trong m", "inside m"]], ys = side ? [40, 92, 160] : [28, 98, 174], row = (k, y) => side ? g.text("nm" + k, x0 - 12, y, names[k], { a: "end", size: 14, c: "soft" }) : k && g.text("nm" + k, x0 + 3, y - 29, names[k], { a: "start", size: 14, c: "soft" });
    row(0, ys[0]); row(1, ys[1]); if (st.sub) row(2, ys[2]);
    for (let m = 0; m < cols; m++) {
      const at = st.at === m, mate = st.mate === m, add = st.add?.[m];
      g.text("h" + m, X(m), ys[0] - 9, m, { size: 16, bold: true, c: at ? "g1" : mate ? "g3" : "ink" });
      g.text("hb" + m, X(m), ys[0] + 9, m.toString(2).padStart(B, "0"), { size: 14, c: at ? "g1" : mate ? "g3" : "soft" });
      g.box("p" + m, X(m), ys[1], cw, 36, { t: st.pair[m] || "", size: 17, bold: true, c: at ? "g1" : add ? "g0" : st.pair[m] ? "g0" : "line", fill: st.pair[m] ? "tint" : "pane", on: at || !!add, pop: !!add });
      if (st.sub) { const f = st.flow?.some((e) => e[1] === m), src = st.flow?.some((e) => e[0] === m); g.box("s" + m, X(m), ys[2], cw, 36, { t: st.sub[m], size: 17, bold: true, c: mate ? "g3" : f ? "g2" : st.sub[m] ? "g3" : "line", fill: st.sub[m] || mate ? "tint" : "pane", on: mate || f, pop: f, dim: src ? .7 : undefined }); }
      else if (mate) g.box("mt" + m, X(m), ys[0], cw, 42, { t: "", c: "g3", fill: "none", on: true });
    }
    st.flow?.filter((e) => e[1] < cols).forEach(([a, b]) => g.line(`f${b}`, X(a) + 4, ys[2] + 21, X(b) - 4, ys[2] + 21, { bend: -(8 + (b - a) * 6), arrow: true, c: "g2", w: 2 }));
    if (st.at !== undefined && st.sub) g.line("link", X(st.at), ys[1] + 21, X(st.mate), ys[2] - 21, { c: "g1", w: 2.5, arrow: true, layer: 2 });
    if (st.total !== undefined) g.text("tot", W / 2, 230, [`Tổng: ${st.total} bộ ba`, `Total: ${st.total} ${st.total === 1 ? "triple" : "triples"}`], { size: 19, bold: true, c: "g2" });
  },
};
