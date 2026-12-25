const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3361, Shift Distance Between Two Strings. The alphabet is a circle, so each letter has just two sensible routes: all the way forward or all the way back. Write the alphabet twice and each route is one difference of running totals. Viewers play, pause, step or scrub, switch language, change speed and try random pairs of words and costs.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["boy", "wax", [3,1,2,5,1,4,2,1,3,2,6,1,2,3,1,2,4,1,2,1,3,2,1,5,2,1], [1,2,1,3,2,1,2,4,1,2,1,3,1,2,5,1,1,2,3,1,2,1,4,1,2,1]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["leet", "code", [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1], [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]] },
    ex1: { name: ["Đi vòng rẻ hơn", "The long way is cheaper"], input: ["abab", "baba", [100,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0], [1,100,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(2, 4), w = () => arr(n, () => String.fromCharCode(97 + r(0, 25))).join(""); return [w(), w(), arr(26, () => r(1, 9)), arr(26, () => r(1, 9))];
  },
  code: [
    ["viết bảng chữ cái hai lần,   cộng dồn giá tiến và giá lùi", "write the alphabet twice,   running totals of both costs"],
    ["với mỗi vị trí,   chữ x cần thành chữ y:", "for each position,   letter x must become y:"],
    ["    tiến = giá tiến của x, x+1, …, y−1          (qua z thì vòng về a)", "    forward = next costs of x, x+1, …, y−1          (after z comes a)"],
    ["    lùi = giá lùi của x, x−1, …, y+1          (qua a thì vòng về z)", "    back = previous costs of x, x−1, …, y+1          (before a comes z)"],
    ["    tổng += min(tiến, lùi)", "    total += min(forward, back)"],
    ["trả về tổng", "return total"],
  ],

  record([s, t, N, P]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const a = [0], b = [0]; for (let i = 0; i < 52; i++) { a.push(a[i] + N[i % 26]); b.push(b[i] + P[i % 26]); } let answer = 0; const n = s.length, sm = n <= 6 && [...N, ...P].every((v) => v < 1000), T = []; for (let i = 0; i < n; i++) { const x = s.charCodeAt(i) - 97, z = t.charCodeAt(i) - 97, f = a[z + (z < x ? 26 : 0)] - a[x], k = b[x + (x < z ? 26 : 0) + 1] - b[z + 1]; answer += Math.min(f, k); if (sm) T.push({ i, x, z, f, k, c: answer }); }
    push(0, ["Đổi từng chữ của s thành chữ của t", "Turn each letter of s into that of t"], ["Mỗi bước tiến tới chữ kế hoặc lùi về chữ trước, <b>vòng tròn</b>. Giá tính theo <b>chữ đang rời đi</b>.", "Each step goes to the next or previous letter, <b>in a circle</b>. The price depends on <b>the letter you leave</b>."], {});
    push(0, [`Rẻ nhất là ${num(answer)}`, `The cheapest is ${numE(answer)}`], ["Cộng cách rẻ nhất của từng vị trí.", "Add up the cheapest route at each position."], {});
    push(1, ["Thử tiến lùi lẫn lộn?", "Mix steps forward and back?"], ["Đổi hướng giữa chừng chỉ <b>đi lại chữ đã qua</b>, mà giá không âm, nên không bao giờ lợi.", "Turning around only <b>revisits letters</b>, and no price is negative, so it never helps."], {});
    push(1, ["Luôn chọn đường ngắn hơn?", "Always take the shorter way?"], ["Đường ngắn chưa chắc <b>rẻ</b>, vì mỗi chữ một giá.", "Shorter is not always <b>cheaper</b>: each letter has its own price."], {});
    push(2, ["Chỉ có hai đường: tiến hẳn hoặc lùi hẳn", "Only two routes: all forward or all back"], ["Số ngoài vòng là giá <b>tiến</b>, số trong vòng là giá <b>lùi</b> của mỗi chữ.", "Outside each letter is its price to go <b>forward</b>; inside, to go <b>back</b>."], { c: 0, lines: [0] });
    T.forEach((o) => { const X = s[o.i], Y = t[o.i], fw = o.f <= o.k; push(2, o.x === o.z ? [`${X} đã đúng, không tốn gì`, `${X} is already right, free`] : [`${X} thành ${Y}: ${num(Math.min(o.f, o.k))}`, `${X} to ${Y}: ${numE(Math.min(o.f, o.k))}`], o.x === o.z ? ["Hai chữ giống nhau.", "The two letters match."] : [`Tiến tốn <b>${num(o.f)}</b>, lùi tốn <b>${num(o.k)}</b>. Chọn ${o.f === o.k ? "cách nào cũng được" : fw ? "tiến" : "lùi"}.`, `Forward costs <b>${numE(o.f)}</b>, back costs <b>${numE(o.k)}</b>. ${o.f === o.k ? "Either will do" : fw ? "Go forward" : "Go back"}.`], { ...o, fw, lines: [1, 2, 3, 4] }); }); if (!sm) push(2, ["Mỗi vị trí hai phép trừ", "Two subtractions per position"], ["So giá tiến với giá lùi.", "Compare the forward and back prices."], { lines: [1, 2, 3, 4] });
    end([`Tổng nhỏ nhất: <b>${num(answer)}</b>.`, `The least total: <b>${numE(answer)}</b>.`], ["Mỗi vị trí chỉ hai phép trừ: <b>O(n + 26)</b>.", "Just two subtractions per position: <b>O(n + 26)</b>."], ["Đi trên vòng tròn? <b>Viết vòng hai lần</b> để mọi đoạn thành đoạn thẳng.", "Moving on a circle? <b>Write it out twice</b> so every arc becomes a straight stretch."], { c: answer, lines: [5] });
    return { answer, steps, s, t, N, P, sm };
  },

  draw(st, g, { s, t, N, P, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(từ quá dài hoặc giá quá lớn để vẽ)", "(word too long or prices too large to draw)"]); else { const n = s.length, u = 32, X = (i) => W / 2 + 10 + (i - (n - 1) / 2) * u; [["s", s, 0], ["t", t, 1]].forEach(([k, w, d]) => { const cy = y + 14 + d * 32; g.text("l" + k, X(0) - 30, cy, k, { size: 15, bold: true }); [...w].forEach((ch, i) => g.box(k + i, X(i), cy, 28, 28, { t: ch, size: 16, bold: true, r: 5, ...look(st.i === i ? (d ? "g3!" : "g2!") : st.i != null && i > st.i ? "-" : "") })); }); y += 70; const A = [..."abcdefghijklmnopqrstuvwxyz"], R = 112, on = st.x != null && st.x !== st.z, top = y, cx = W / 2, cy = y + R + 28, at = (i, q) => { const h = -Math.PI / 2 + i * 2 * Math.PI / 26; return [cx + Math.cos(h) * q, cy + Math.sin(h) * q]; };
    const fd = on ? (st.z - st.x + 26) % 26 : 0; for (let i = 0; i < 26; i++) { const j = (i + 1) % 26, d = st.x != null ? (i - st.x + 26) % 26 : 0, f = on && d < fd, [x1, y1] = at(i, R), [x2, y2] = at(j, R); g.line("e" + i, x1, y1, x2, y2, { c: on ? (f ? "g0" : "g1") : "line", w: on ? (f === st.fw ? 9 : 3) : 2 }); }
    A.forEach((ch, i) => { const [a, b] = at(i, R), [c, d] = at(i, R + 21), [e, f] = at(i, R - 21), df = st.x != null ? (i - st.x + 26) % 26 : 0, pf = on && df < fd, pb = on && (df === 0 || df > fd); g.box("n" + i, a, b, 21, 21, { t: ch, size: 13, bold: true, r: 11, ...look(i === st.x ? "g2#" : i === st.z ? "g3#" : "") }); g.text("o" + i, c, d, N[i], { size: N[i] > 99 ? 11 : 12.5, bold: pf, c: pf ? "g0" : "soft" }); g.text("p" + i, e, f, P[i], { size: P[i] > 99 ? 11 : 12.5, bold: pb, c: pb ? "g1" : "soft" }); });
    if (st.x != null) { g.text("cf", cx, cy - 22, [`tiến: ${st.f}`, `forward: ${st.f}`], { size: 16, bold: true, c: "g0" }); g.text("cb", cx, cy, [`lùi: ${st.k}`, `back: ${st.k}`], { size: 16, bold: true, c: "g1" }); } if (st.c != null) g.text("ct", cx, cy + (st.x != null ? 26 : 0), [`tổng: ${st.c}`, `total: ${st.c}`], { size: 16, bold: true, c: "g2" }); y = cy + R + 32; }
    if (st.done) ans([`${answer}`, `${answer}`]);
    g.text("floor", 0, y, "");
  },
};
