const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1732, Find the Highest Altitude. The gains are only differences, so add them up one by one to get the real altitude at each point, and keep the highest one seen, the start at 0 included. Viewers play, pause, step or scrub, switch language, change speed and try random trips of 4 to 8 gains.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[-5, 1, 5, 0, -7]] },
    ex1: { name: ["Chỉ toàn đi xuống", "Downhill all the way"], input: [[-4, -3, -2, -1]] },
    ex2: { name: ["Lên xuống nhiều lần", "Up and down"], input: [[3, -1, 4, -6, 2, 5]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 8), () => r(-6, 6))];
  },
  code: [
    "altitude = 0",
    ["highest = 0      # điểm xuất phát cũng tính", "highest = 0      # the start counts too"],
    "for g in gain:",
    "    altitude += g",
    "    highest = max(highest, altitude)",
    "return highest",
  ],

  record([G]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = G.length, H = [0]; for (const g of G) H.push(H.at(-1) + g);
    let answer = 0; for (const h of H) answer = Math.max(answer, h);
    let plain = -Infinity; for (let i = 0; i <= n; i++) plain = Math.max(plain, G.slice(0, i).reduce((a, b) => a + b, 0)); if (plain !== answer) throw new Error("altitude differs");
    const mg = Math.max(...G), at = H.indexOf(answer), sg = (x) => (x > 0 ? "+" : "") + num(x), sgE = (x) => (x > 0 ? "+" : "") + numE(x);
    push(0, ["Chuyến đi lên tới độ cao nào?", "How high does the trip get?"], ["Xuất phát ở độ cao <b>0</b>. Mỗi số cho biết lên hay xuống <b>bao nhiêu</b> để tới điểm kế tiếp.", "It starts at altitude <b>0</b>. Each number says <b>how much</b> it climbs or drops to the next point."], { k: 0 });
    push(0, [`Đáp án: ${num(answer)}`, `The answer: ${numE(answer)}`], at ? [`Điểm cao nhất tới được là điểm thứ ${at} sau khi xuất phát.`, `The highest is point ${at} after the start.`] : ["Không điểm nào cao hơn chỗ xuất phát.", "No point is higher than the start."], { k: n, hi: answer, show: 1 });
    push(1, ["Lấy số lớn nhất trong mảng?", "Take the largest number in the array?"], mg !== answer ? [`Số lớn nhất là <b>${num(mg)}</b>, nhưng đó là <b>mức thay đổi</b>, không phải độ cao. Đáp án là ${num(answer)}.`, `The largest is <b>${numE(mg)}</b>, but that is a <b>change</b>, not an altitude. The answer is ${numE(answer)}.`] : ["Ở đây tình cờ trùng, nhưng số đó là <b>mức thay đổi</b>, không phải độ cao.", "It happens to match here, but that number is a <b>change</b>, not an altitude."], { k: 0, mg: G.indexOf(mg) });
    push(1, ["Cộng dồn ra độ cao thật", "Running sums give real altitudes"], ["Độ cao một điểm = tổng mọi số đứng trước nó. Cứ <b>cộng thêm một số</b> là tới điểm sau, không phải cộng lại từ đầu.", "The altitude of a point is the sum of all numbers before it. <b>Add one more number</b> to reach the next; no need to start over."], { k: 0 });
    push(2, ["Ở điểm xuất phát: 0", "At the start: 0"], ["Điểm này <b>cũng được tính</b>, nên cao nhất tới giờ là 0.", "This point <b>counts too</b>, so the highest so far is 0."], { k: 0, hi: 0, now: 1, lines: [0, 1] });
    let hi = 0;
    G.forEach((x, i) => { const h = H[i + 1], up = h > hi; hi = Math.max(hi, h); push(2, [`${num(H[i])} ${x < 0 ? "−" : "+"} ${num(Math.abs(x))} = ${num(h)}`, `${numE(H[i])} ${x < 0 ? "−" : "+"} ${numE(Math.abs(x))} = ${numE(h)}`], up ? [`Cao hơn mọi điểm trước: cao nhất giờ là <b>${num(hi)}</b>.`, `Higher than every point before: the highest is now <b>${numE(hi)}</b>.`] : h === hi ? [`Bằng mức cao nhất ${num(hi)}, không đổi.`, `Level with the highest, ${numE(hi)}. No change.`] : [`Không vượt được mức cao nhất ${num(hi)}.`, `It does not beat the highest, ${numE(hi)}.`], { k: i + 1, hi, now: 1, lines: [2, 3, 4] }); });
    end([`Độ cao lớn nhất: <b>${num(answer)}</b>.`, `The highest altitude: <b>${numE(answer)}</b>.`], ["Một lượt, hai biến: <b>O(n)</b>, bộ nhớ O(1).", "One pass, two variables: <b>O(n)</b>, O(1) memory."], ["Cho chênh lệch, hỏi giá trị thật? <b>Cộng dồn</b> (tổng tiền tố). Đừng quên <b>điểm bắt đầu</b>. Xem thêm bài 303, 724.", "Given differences, asked for real values? Use <b>running sums</b> (prefix sums), and do not forget <b>the start</b>. See also 303 and 724."], { k: n, hi: answer, show: 1, lines: [5] });
    return { answer, steps, G, H, n, as: [num(answer), numE(answer)], lab: H.map(num), gl: G.map(sg) };
  },

  draw(st, g, { G, H, n, answer, as, lab, gl }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const c = Math.min(62, (W - 34) / n), X = (i) => W / 2 + (i - n / 2) * c, R = Math.min(14, c * .42), top = Math.max(...H), low = Math.min(...H), sp = Math.max(1, top - low), PH = 130, Y = (v) => y + R + 6 + (top - v) / sp * PH;
    g.line("zero", 4, Y(0), W - 4, Y(0), { c: "line", w: 1.6, dash: true });
    if (st.hi !== undefined) g.line("hi", 4, Y(st.hi), W - 4, Y(st.hi), { c: "g2", w: 2.2, dash: true });
    for (let i = 0; i <= st.k; i++) { if (i) g.line("e" + i, X(i - 1), Y(H[i - 1]), X(i), Y(H[i]), { c: i === st.k && st.now ? "g1" : "g0", w: i === st.k && st.now ? 3.4 : 2.4 }); g.box("p" + i, X(i), Y(H[i]), 2 * R, 2 * R, { t: lab[i], size: Math.min(15, (2 * R - 6) / lab[i].length * 1.75), bold: true, r: R, ...look(st.show && H[i] === answer ? "g2#" : i === st.k && st.now ? "g1#" : "g0") }); }
    y += PH + 2 * R + 18;
    G.forEach((v, i) => g.box("g" + i, (X(i) + X(i + 1)) / 2, y + 16, c - 4, 30, { t: gl[i], size: Math.min(16, (c - 8) / gl[i].length * 1.75), bold: true, r: 6, ...look(st.mg === i ? "red#" : st.now && i === st.k - 1 ? "g1#" : i < st.k ? "g0" : "line") }));
    y += 38; note("gt", ["lên (+) hay xuống (−) bao nhiêu", "climb (+) or drop (−)"], { size: 13.5 });
    note("ht", st.hi === undefined ? [" ", " "] : [`cao nhất${st.show ? "" : " tới giờ"}: ${st.hi}`, `highest${st.show ? "" : " so far"}: ${st.hi}`], { size: 15, bold: true, c: "g2" });
    if (st.done) ans(as);
    g.text("floor", 0, y, "");
  },
};
