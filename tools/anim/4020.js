const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4020, Elevator Requests I. The order of the requests is fixed, so the time is just the sum of the distances between neighbouring stops, starting from floor 0. Viewers play, pause, step or scrub, switch language, change speed and try random buildings and request lists.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [5, [2, 1, 4, 3]] },
    ex1: { name: ["Xin lại đúng tầng đang đứng", "Asking for the floor it is on"], input: [3, [2, 0, 0]] },
    ex2: { name: ["Đi một mạch lên", "Straight up only"], input: [7, [1, 3, 6]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(3, 8); return [n, arr(r(3, 6), () => r(0, n - 1))];
  },
  code: [
    "total, floor = 0, 0",
    "for r in requests:",
    "    total += abs(r - floor)",
    "    floor = r",
    "return total",
  ],

  record([n, A]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const S = [0, ...A], d = A.map((v, i) => Math.abs(v - S[i])), sum = (k) => d.slice(0, k).reduce((a, v) => a + v, 0), answer = sum(A.length), hi = Math.max(...A);
    let walk = 0, at = 0; for (const q of A) while (at !== q) { at += q > at ? 1 : -1; walk++; }
    if (walk !== answer) throw new Error("recorded run differs from riding floor by floor");
    push(0, ["Phục vụ các yêu cầu đúng thứ tự", "Serve the requests in order"], ["Thang máy bắt đầu ở <b>tầng 0</b>, mỗi giây đi được một tầng. Hỏi mất bao nhiêu giây?", "The elevator starts on <b>floor 0</b> and moves one floor a second. How many seconds in all?"], { k: 0 });
    push(0, [`Đáp án của ví dụ này: ${answer}`, `This example's answer: ${answer}`], [`Các chặng: ${d.join(" + ")} = <b>${answer}</b> giây.`, `The trips: ${d.join(" + ")} = <b>${answer}</b> second${es(answer)}.`], { k: A.length });
    push(1, [`Đi thẳng lên tầng ${hi} là xong?`, `Just ride up to floor ${hi}?`], hi < answer ? [`Một chuyến ${hi} giây đi ngang qua mọi tầng được gọi. Nhưng thứ tự là <b>cố định</b>, nên phải quay lại: thật ra mất <b>${answer}</b> giây.`, `One trip of ${hi} second${es(hi)} passes every floor asked for. But the order is <b>fixed</b>, so it has to turn back: it really takes <b>${answer}</b>.`] : [`Lần này đúng vì các yêu cầu chỉ đi lên: ${hi} giây. Nếu có lúc phải quay xuống thì cách này sai.`, `Right this time, as the requests only go up: ${hi} second${es(hi)}. With any turn back it would be wrong.`], { k: 0, trap: 1 });
    push(1, ["Chỉ cần cộng từng chặng", "Just add up the trips"], ["Thứ tự đã định sẵn nên không có gì để chọn. Từ tầng a tới tầng b mất <b>|a − b|</b> giây.", "With the order given, there is nothing to choose. Going from floor a to floor b takes <b>|a − b|</b> seconds."], { k: 0 });
    push(2, ["Đứng ở tầng 0, tổng bằng 0", "On floor 0, total 0"], ["Chưa đi chặng nào.", "No trips made yet."], { k: 0, run: 1, lines: [0] });
    A.forEach((v, i) => push(2, d[i] ? [`Tầng ${S[i]} → ${v}: thêm ${d[i]} giây`, `Floor ${S[i]} → ${v}: ${d[i]} more second${es(d[i])}`] : [`Đang ở tầng ${v} rồi: thêm 0 giây`, `Already on floor ${v}: 0 more seconds`], [`|${v} − ${S[i]}| = ${d[i]}. Tổng: ${sum(i)} + ${d[i]} = <b>${sum(i + 1)}</b>.`, `|${v} − ${S[i]}| = ${d[i]}. Total: ${sum(i)} + ${d[i]} = <b>${sum(i + 1)}</b>.`], { k: i + 1, run: 1, now: 1, lines: [1, 2, 3] }));
    end([`Thang máy chạy hết <b>${answer}</b> giây.`, `The elevator runs for <b>${answer}</b> second${es(answer)}.`], ["Mỗi yêu cầu xét một lần: <b>O(m)</b> với m yêu cầu, bộ nhớ O(1).", "Each request is looked at once: <b>O(m)</b> for m requests, O(1) memory."], ["Thứ tự cho sẵn thì chỉ cần <b>mô phỏng</b>: nhớ vị trí hiện tại, cộng khoảng cách. Được chọn thứ tự mới là bài khó.", "When the order is given, just <b>simulate</b>: remember where you are and add the distance. It only gets hard when you may choose the order."], { k: A.length, lines: [4] });
    return { answer, steps, n, A, S, d, hi };
  },

  draw(st, g, { n, A, S, d, hi, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const k = A.length, x0 = 58, pw = Math.min(84, (W - x0 - 20) / k), sh = Math.max(0, (W - x0 - 20 - pw * k) / 2), X = (i) => x0 + sh + i * pw, rh = Math.min(32, 190 / Math.max(1, n - 1)), Y = (f) => 40 + (n - 1 - f) * rh;
    g.text("cap", sh + 4, 12, ["tầng", "floor"], { size: 13, a: "start" });
    for (let f = 0; f < n; f++) { g.text("f" + f, sh + 22, Y(f), f, { size: 14, bold: true }); g.line("r" + f, sh + 36, Y(f), X(k) + 16, Y(f), { c: "line" }); }
    for (let i = 1; i <= st.k; i++) g.line("t" + i, X(i - 1), Y(S[i - 1]), X(i), Y(S[i]), { c: st.now && i === st.k ? "g1" : "g0", w: 3.4 });
    if (st.trap) { g.line("trap", X(0), Y(0) - 14, X(0), Y(hi), { c: "red", w: 4, arrow: true }); }
    S.forEach((f, i) => { const on = i <= st.k, now = st.run && i === st.k; g.box("p" + i, X(i), Y(f), 26, 24, { t: f, size: 15, bold: true, r: 6, c: now ? "g1" : on ? "g0" : "soft", fill: on ? "solid" : "pane", ink: on ? undefined : "soft", dash: !on }); });
    const yb = Y(0) + 34;
    if (st.k) g.text("sec", sh + 4, yb, ["giây", "secs"], { size: 13, a: "start" });
    d.forEach((v, i) => { if (i < st.k) g.text("d" + i, (X(i) + X(i + 1)) / 2, yb, "+" + v, { size: 16, bold: true, c: st.now && i === st.k - 1 ? "g1" : "g0" }); });
    y = yb + 14;
    if (st.run) { const s = d.slice(0, st.k).reduce((a, v) => a + v, 0); note("sum", [`tổng: ${s} giây`, `total: ${s} second${s === 1 ? "" : "s"}`], { size: 16, bold: true, c: "g2" }); }
    if (st.done) { y += 4; ans([`${answer} giây`, `${answer} second${answer === 1 ? "" : "s"}`]); }
    g.text("floor", 0, y, "");
  },
};
