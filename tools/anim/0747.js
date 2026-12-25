const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 747, Largest Number At Least Twice of Others. Only the second largest number needs checking, so two variables are enough. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a bar chart visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 6, 1, 0]] },
    no: { name: ["Không đủ gấp đôi", "Not twice as large"], input: [[1, 2, 3, 4]] },
    exact: { name: ["Vừa đúng gấp đôi", "Exactly twice"], input: [[10, 0, 5, 4]] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n), a = Array.from({ length: 4 + f(5) }, () => f(20)), top = Math.max(...a); a.splice(f(a.length + 1), 0, Math.random() < .6 ? Math.max(1, 2 * top + f(4)) : top + 1 + f(3)); return [a]; },
  code: [
    "best, second, idx = -1, -1, -1",
    "for i, x in enumerate(nums):",
    "    if x > best: best, second, idx = x, best, i",
    "    elif x > second: second = x",
    "return idx if best >= 2 * second else -1",
  ],

  record([nums]) {
    const n = nums.length, steps = [], show = (v) => v < 0 ? "–" : String(v), max = Math.max(...nums), at = nums.indexOf(max);
    // Reference answer: test the largest against every other number.
    const plain = nums.every((x, i) => i === at || max >= 2 * x) ? at : -1;
    let best = -1, second = -1, bi = -1, si = -1;
    const calc = () => [{ c: "g2", t: [`lớn nhất <strong>${show(best)}</strong>`, `largest <strong>${show(best)}</strong>`] }, { c: "g1", t: [`lớn nhì <strong>${show(second)}</strong>`, `second <strong>${show(second)}</strong>`] }];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, bi, si, ...extra });

    push(0, ["Số lớn nhất có gấp đôi mọi số khác?", "Is the largest twice every other?"], ["Nếu nó <b>ít nhất gấp đôi từng số còn lại</b>, trả về vị trí của nó. Không thì trả về −1.", "If it is <b>at least twice each other number</b>, return its place. Otherwise return −1."]);
    push(0, plain < 0 ? ["Ở đây là không: −1", "Here it is not: −1"] : [`Ở đây là vị trí ${plain}`, `Here it is place ${plain}`], [`Số lớn nhất là <b>${max}</b>.`, `The largest is <b>${max}</b>.`], { bi: at });
    push(1, ["So với từng số một?", "Compare with every number?"], ["Đúng, nhưng phải tìm số lớn nhất trước rồi <b>đi thêm một lượt</b> để so.", "Right, but first find the largest, then <b>walk again</b> to compare."]);
    push(1, ["Chỉ cần so với số lớn nhì", "Comparing with the second is enough"], ["Gấp đôi được <b>số lớn nhì</b> thì chắc chắn gấp đôi được mọi số nhỏ hơn.", "If it is twice <b>the second largest</b>, it is surely twice everything smaller."]);

    push(2, ["Chưa đọc số nào", "Nothing read yet"], ["Nhớ hai số: lớn nhất và lớn nhì.", "Remember two numbers: the largest and the second."], { calc: calc(), lines: [0] });
    nums.forEach((x, i) => {
      const was = best;
      let say, lines;
      if (x > best) { second = best; si = bi; best = x; bi = i; say = was < 0 ? ["Số đầu tiên: tạm là lớn nhất.", "The first number: the largest so far."] : [`${x} &gt; ${was}: thành <b>lớn nhất</b>, ${was} lùi xuống <b>lớn nhì</b>.`, `${x} &gt; ${was}: the new <b>largest</b>, and ${was} drops to <b>second</b>.`]; lines = [1, 2]; }
      else if (x > second) { const old = second; second = x; si = i; say = old < 0 ? [`Không lớn hơn ${best}: là <b>lớn nhì</b>.`, `Not above ${best}: it is the <b>second</b>.`] : [`Không lớn hơn ${best}, nhưng hơn ${old}: thành <b>lớn nhì</b>.`, `Not above ${best}, but above ${old}: the new <b>second</b>.`]; lines = [1, 3]; }
      else { say = ["Không đổi gì.", "Nothing changes."]; lines = [1]; }
      push(2, [`Vị trí ${i}: số ${x}`, `Place ${i}: ${x}`], say, { i, calc: calc(), lines });
    });
    const answer = best >= 2 * second ? bi : -1;
    if (answer !== plain) throw new Error("recorded run differs from comparing with all");
    push(2, second < 0 ? ["Chỉ có một số", "There is only one number"] : [`${best} ${answer < 0 ? "&lt;" : "≥"} 2 × ${second} = ${2 * second}`, `${best} ${answer < 0 ? "&lt;" : "≥"} 2 × ${second} = ${2 * second}`], answer < 0 ? ["<b>Không đủ</b> gấp đôi.", "<b>Not</b> twice as large."] : ["<b>Đủ</b> gấp đôi.", "<b>Large enough.</b>"], { twice: true, calc: calc(), lines: [4] });

    push(3, ["Xong", "Done"], [`Trả về <b>${answer < 0 ? "−1" : answer}</b>.`, `Return <b>${answer < 0 ? "−1" : answer}</b>.`], { twice: true, lines: [4] });
    push(3, ["Chi phí", "Cost"], ["Một lượt: thời gian <b>O(n)</b>, bộ nhớ <b>O(1)</b>.", "One pass: <b>O(n)</b> time, <b>O(1)</b> memory."], { twice: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Tìm lớn nhất và lớn nhì trong một lượt: khi có số lớn nhất mới, <b>đừng quên đẩy số cũ xuống lớn nhì</b>.", "Largest and second in one pass: when a new largest comes, <b>do not forget to pass the old one down</b>."], { twice: true });
    return { nums, answer, steps };
  },

  draw(st, g, { nums, answer }) {
    const { W } = g, n = nums.length, p = Math.min(68, (W - 14) / Math.max(n, 5)), w = p - Math.min(8, p * .16), top = 28, H = 190, base = top + H, max = Math.max(...nums, 1), s = nums[st.si] ?? 0, scale = Math.min(H / max, st.si >= 0 ? H / Math.max(max, 2 * s) : 1e9), X = (i) => W / 2 + (i - (n - 1) / 2) * p;
    nums.forEach((v, i) => {
      const b = st.bi === i, q = st.si === i, h = Math.max(4, v * scale), t = String(v);
      g.box("b" + i, X(i), base - h / 2, w, h, { t: "", c: b ? "g2" : q ? "g1" : "g0", fill: b || q || st.i === i ? "tint" : "pane", on: st.i === i || b && st.twice, r: Math.min(7, h / 2), layer: 0 });
      g.text("v" + i, X(i), base + 17, t, { size: Math.min(20, (p - 4) / t.length * 1.7), bold: true, c: b ? "g2" : q ? "g1" : "ink" });
      g.text("i" + i, X(i), base + 40, String(i), { size: Math.min(14, p * .4), c: "soft" });
    });
    // A ghost copy of the second bar on top of itself: twice its height.
    if (st.twice && st.si >= 0) {
      const y = base - 2 * s * scale, x1 = Math.min(X(st.bi), X(st.si)) - p / 2, x2 = Math.max(X(st.bi), X(st.si)) + p / 2;
      if (s > 0) g.box("ghost", X(st.si), base - 1.5 * s * scale, w, Math.max(4, s * scale), { t: "", c: "g1", fill: "none", dash: true, r: 6 });
      g.line("need", Math.max(6, x1), y, Math.min(W - 6, x2), y, { c: answer < 0 ? "red" : "g2", w: 3, dash: true });
      g.text("nt", X(st.si), y - 14, `2 × ${s}`, { size: 15, bold: true, c: answer < 0 ? "red" : "g2" });
    }
    g.text("floor", 0, base + 54, "");
  },
};
