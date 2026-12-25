const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 495, Teemo Attacking. Each attack poisons for the full duration unless the next attack comes sooner, so it counts for the smaller of the two. Viewers play, pause, step or scrub, switch language, change speed and try random attacks. It reads like an interval overlap visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 3, 10], 3] },
    apart: { name: ["Không chồng nhau", "No overlap"], input: [[1, 4], 2] },
    over: { name: ["Có chồng nhau", "An overlap"], input: [[1, 2], 2] },
  },
  random() { const t = [], n = 2 + Math.floor(Math.random() * 4); let x = Math.floor(Math.random() * 3); for (let k = 0; k < n; k++) { t.push(x); x += 1 + Math.floor(Math.random() * 5); } return [t, 1 + Math.floor(Math.random() * 4)]; },
  code: [
    "total = 0",
    "for i in range(len(timeSeries) - 1):",
    "    gap = timeSeries[i + 1] - timeSeries[i]",
    "    total += min(duration, gap)",
    "return total + duration",
  ],

  record([times, d]) {
    const n = times.length, steps = [], got = [], vn = (v) => String(v).replace(/\B(?=(\d{3})+$)/g, "."), us = (v) => String(v).replace(/\B(?=(\d{3})+$)/g, ","), both = (f) => [f(vn), f(us)];
    // Reference answer: merge the poisoned intervals and add up their lengths.
    let plain = 0, reach = -1;
    for (const t of times) { plain += Math.max(0, t + d - Math.max(t, reach)); reach = Math.max(reach, t + d); }
    let total = 0;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, got: [...got], ...extra }), sum = () => [{ c: "g2", t: [`tổng <strong>${vn(total)}</strong>`, `total <strong>${us(total)}</strong>`] }];

    push(0, ["Bị nhiễm độc tổng cộng bao lâu?", "Poisoned for how long in total?"], [`Mỗi đòn gây độc <b>${vn(d)}</b> giây. Trúng đòn mới khi còn độc thì đồng hồ <b>đếm lại từ đầu</b>, không cộng dồn.`, `Each attack poisons for <b>${us(d)}</b> second${d === 1 ? "" : "s"}. A new attack while still poisoned <b>restarts the clock</b>; it does not add up.`]);
    push(0, [`Ở đây là ${vn(plain)} giây`, `Here it is ${us(plain)} second${plain === 1 ? "" : "s"}`], ["Các giây chồng nhau chỉ tính một lần.", "Overlapping seconds count once."], { all: true });
    push(1, [`Nhân số đòn với thời gian?`, `Attacks times duration?`], [`${n} × ${vn(d)} = <b>${vn(n * d)}</b>${n * d === plain ? ": đúng, vì ở đây không có gì chồng nhau" : ": <b>quá nhiều</b>, vì đếm lặp các giây chồng nhau"}.`, `${n} × ${us(d)} = <b>${us(n * d)}</b>${n * d === plain ? ": right, as nothing overlaps here" : ": <b>too many</b>, overlapping seconds are counted twice"}.`], { raw: true });
    push(1, ["Mỗi đòn chỉ cần nhìn đòn kế tiếp", "Each attack only looks at the next one"], ["Đòn này có tác dụng tới khi <b>hết độc</b> hoặc <b>bị đòn sau thay thế</b>, tùy cái nào đến trước.", "An attack matters until it <b>wears off</b> or <b>the next one takes over</b>, whichever comes first."], { raw: true });

    push(2, ["Bắt đầu với 0", "Start at 0"], ["Đi qua từng đòn, trừ đòn cuối.", "Go through the attacks, except the last."], { calc: sum(), lines: [0] });
    for (let i = 0; i < n - 1; i++) {
      const gap = times[i + 1] - times[i], add = Math.min(d, gap);
      total += add;
      got.push(add);
      push(2, both((f) => `min(${f(d)}, ${f(gap)}) = ${f(add)}`), gap < d ? [`Đòn sau đến sau <b>${vn(gap)}</b> giây, <b>cắt ngang</b> đòn này.`, `The next attack comes after <b>${us(gap)}</b>, <b>cutting this one short</b>.`] : [`Đòn sau đến sau <b>${vn(gap)}</b> giây: đòn này <b>đủ ${vn(d)} giây</b>.`, `The next attack comes after <b>${us(gap)}</b>: this one <b>runs its full ${us(d)}</b>.`], { i, cut: gap < d, calc: sum(), lines: [1, 2, 3] });
    }
    total += d;
    got.push(d);
    push(2, [`Đòn cuối: thêm ${vn(d)}`, `The last attack: add ${us(d)}`], ["Không có đòn nào sau nó, nên luôn <b>đủ thời gian</b>.", "Nothing comes after it, so it always <b>runs in full</b>."], { i: n - 1, calc: sum(), lines: [4] });
    if (total !== plain) throw new Error("recorded run differs from merging the intervals");

    push(3, ["Xong", "Done"], [`Trả về <b>${vn(total)}</b>.`, `Return <b>${us(total)}</b>.`], { all: true, lines: [4] });
    push(3, ["Chi phí", "Cost"], ["Một lượt qua các đòn: thời gian <b>O(n)</b>, bộ nhớ <b>O(1)</b>. Không phụ thuộc thời gian dài bao nhiêu.", "One pass over the attacks: <b>O(n)</b> time, <b>O(1)</b> memory. How long the times are does not matter."], { all: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Các đoạn đã <b>xếp theo điểm đầu</b> và dài bằng nhau: phần đóng góp của mỗi đoạn chỉ là <b>min(độ dài, khoảng cách tới đoạn sau)</b>.", "With equal intervals <b>sorted by start</b>, each one contributes just <b>min(length, gap to the next)</b>."], { all: true });
    return { times, d, vn, us, answer: total, steps };
  },

  draw(st, g, { times, d, vn, us }) {
    const { W } = g, n = times.length, a = times[0], z = times[n - 1] + d, span = Math.max(1, z - a), pad = 34, X = (t) => pad + (t - a) / span * (W - 2 * pad), y0 = 26, rh = Math.min(38, 170 / n), bh = rh - 8, axis = y0 + n * rh + 10, tones = ["g0", "g1", "g3", "g4"];
    // One bar per attack: the part it contributes is solid, the part taken over is dashed.
    times.forEach((t, k) => {
      const add = st.got[k] ?? (st.all ? k < n - 1 ? Math.min(d, times[k + 1] - t) : d : undefined), y = y0 + k * rh + bh / 2, now = st.i === k, known = add !== undefined, x1 = X(t), xe = X(t + (known ? add : d)), full = X(t + d);
      if (full - x1 < 1) return;
      if (known && full - xe > 1) g.box("r" + k, (xe + full) / 2, y, full - xe, bh, { t: "", c: "red", fill: "none", dash: true, r: 3 });
      g.box("b" + k, (x1 + xe) / 2, y, Math.max(2, xe - x1), bh, { t: known && xe - x1 > 26 && add < 1000 ? String(add) : "", size: Math.min(17, bh * .6), c: known ? "g2" : tones[k % 4], fill: "tint", r: 3, edge: now ? "ink" : undefined });
    });
    g.line("axis", pad - 10, axis, W - pad + 10, axis, { c: "soft", w: 2 });
    const marks = span <= 20 ? Array.from({ length: span + 1 }, (_, k) => a + k) : [a, z], wide = (W - 2 * pad) / span;
    marks.forEach((t, k) => { g.line("m" + t, X(t), axis - 4, X(t), axis + 4, { c: "soft", w: 2 }); if (span > 20 || wide >= 20 || k % 2 === 0) g.text("t" + t, X(t), axis + 18, [vn(t), us(t)], { size: span > 20 ? 13 : 15, c: times.includes(t) ? "ink" : "soft", bold: times.includes(t), a: span > 20 ? k ? "end" : "start" : undefined }); });
    g.text("floor", 0, axis + 32, "");
  },
};
