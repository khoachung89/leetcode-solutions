const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3959, Check Good Integer. Each digit d adds d squared minus d to the difference. Take the digits off one by one and check whether the total reaches 50. Viewers play, pause, step or scrub, switch language, change speed and try random whole numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [3214] },
    ex1: { name: ["Một chữ số 9 là đủ", "A single 9 is enough"], input: [19] },
    ex2: { name: ["Chữ số 0 và 1 không góp gì", "Digits 0 and 1 add nothing"], input: [1000000000] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [r(0, 1) ? r(100, 99999) : Number(arr(r(3, 6), () => r(1, 5)).join(""))];
  },
  code: [
    "digit_sum = square_sum = 0",
    "while n > 0:",
    "    d = n % 10",
    "    digit_sum += d",
    "    square_sum += d * d",
    "    n //= 10",
    "return square_sum - digit_sum >= 50",
  ],

  record([N]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const D = [...String(N)].map(Number), k = D.length, sum = (a) => a.reduce((x, v) => x + v, 0), S = sum(D), Q = sum(D.map((d) => d * d)), G = D.map((d) => d * (d - 1)), diff = Q - S, answer = diff >= 50;
    let a = 0, b = 0; for (let v = N; v > 0; v = Math.floor(v / 10)) { a += v % 10; b += (v % 10) ** 2; } if ((b - a >= 50) !== answer || sum(G) !== diff) throw new Error("recorded run differs from the digit loop");
    const w = S * S - S, W0 = w >= 50;
    push(0, [`Số ${num(N)} có "tốt" không?`, `Is ${numE(N)} "good"?`], ["Tốt nghĩa là tổng <b>bình phương</b> các chữ số lớn hơn tổng các chữ số <b>ít nhất 50</b>.", "Good means that the sum of the <b>squares</b> of its digits beats the sum of its digits by <b>at least 50</b>."], { k: 0 });
    push(0, answer ? ["Ví dụ này: true", "This example: true"] : ["Ví dụ này: false", "This example: false"], [`Bình phương cộng lại ${Q}, chữ số cộng lại ${S}. Hiệu ${Q} − ${S} = <b>${diff}</b>, ${answer ? "đủ 50" : "chưa tới 50"}.`, `The squares add up to ${Q}, the digits to ${S}. ${Q} − ${S} = <b>${diff}</b>, ${answer ? "which reaches 50" : "short of 50"}.`], { k, res: 1 });
    push(1, ["Cộng trước rồi mới bình phương?", "Add first, then square?"], W0 !== answer ? [`${S}² − ${S} = <b>${w}</b>, ${W0 ? "tưởng là tốt" : "tưởng là không tốt"}. Sai: phải bình phương <b>từng chữ số</b>, được ${Q}, không phải ${S * S}.`, `${S}² − ${S} = <b>${w}</b>, so it looks ${W0 ? "good" : "not good"}. Wrong: square <b>each digit</b>, which gives ${Q}, not ${S * S}.`] : [`${S}² − ${S} = ${w}. Lần này kết luận không đổi, nhưng tổng bình phương thật là ${Q}. Phải bình phương <b>từng chữ số</b>.`, `${S}² − ${S} = ${w}. The verdict happens to agree, but the real sum of squares is ${Q}. Square <b>each digit</b>.`], { k: 0, trap: [`${S}² − ${S} = ${w}`, W0 !== answer] });
    push(1, ["Mỗi chữ số góp d² − d", "Each digit adds d² − d"], ["0 và 1 góp 0, còn 9 góp 72. Hiệu chỉ là <b>tổng các phần góp</b>, nên lấy từng chữ số ra là xong.", "0 and 1 add 0, while 9 adds 72. The difference is just the <b>total of these</b>, so take the digits one at a time."], { k: 0, tab: 1 });
    push(2, ["Hai tổng đều bắt đầu từ 0", "Both sums start at 0"], ["Lấy chữ số cuối bằng <b>n % 10</b>, bỏ nó đi bằng <b>n // 10</b>.", "Read the last digit with <b>n % 10</b>, drop it with <b>n // 10</b>."], { k: 0, tab: 1, run: 1, lines: [0] });
    for (let i = 1; i <= k; i++) { const d = D[k - i], s = sum(D.slice(k - i)), q = sum(D.slice(k - i).map((v) => v * v)); push(2, [`Chữ số ${d}: góp ${d * d} − ${d} = ${d * d - d}`, `Digit ${d}: adds ${d * d} − ${d} = ${d * d - d}`], [`Tổng bình phương ${q}, tổng chữ số ${s}. Hiệu là <b>${q - s}</b>.`, `Squares ${q}, digits ${s}. The difference is <b>${q - s}</b>.`], { k: i, tab: 1, run: 1, now: 1, lines: [1, 2, 3, 4, 5] }); }
    push(2, answer ? [`${diff} ≥ 50: số tốt`, `${diff} ≥ 50: it is good`] : [`${diff} < 50: không tốt`, `${diff} < 50: not good`], answer ? [`${Q} − ${S} = ${diff}, dư ra ${diff - 50}.`, `${Q} − ${S} = ${diff}, which is ${diff - 50} more than needed.`] : [`${Q} − ${S} = ${diff}, còn thiếu ${50 - diff}.`, `${Q} − ${S} = ${diff}, which is ${50 - diff} short.`], { k, tab: 1, run: 1, res: 1, lines: [6] });
    end(answer ? [`Hiệu ${diff} đạt mốc 50: <b>true</b>.`, `The difference ${diff} reaches 50: <b>true</b>.`] : [`Hiệu ${diff} chưa tới 50: <b>false</b>.`, `The difference ${diff} is short of 50: <b>false</b>.`], ["Mỗi chữ số xem một lần, tối đa 10 chữ số: <b>O(log n)</b>.", "Each digit is read once, at most 10 of them: <b>O(log n)</b>."], ["Cặp <b>% 10</b> và <b>// 10</b> lấy chữ số từ cuối lên. Viết hiệu theo từng chữ số thì thấy ngay chữ số nào quyết định.", "<b>% 10</b> and <b>// 10</b> take digits from the end. Writing the difference digit by digit shows at once which ones decide."], { k, tab: 1, run: 1, res: 1, lines: [6] });
    return { answer, steps, D, k: k, G, diff };
  },

  draw(st, g, { D, k: n, G, diff, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const seen = (j) => j >= n - st.k, now = (j) => st.now && j === n - st.k, fin = answer ? "g2" : "red";
    if (!st.tab) cells("d", D, (v, j) => (st.trap ? (st.trap[1] ? "red" : "g0") : st.res ? fin : "g0"), { idx: false, h: 44, max: 52, size: 22 });
    else table("t", [D, D.map((d, j) => (seen(j) ? String(d * d) : "")), D.map((d, j) => (seen(j) ? String(G[j]) : ""))], (v, i, j) => (i === 0 ? (now(j) ? "g1#" : seen(j) ? "g0" : "g0") : !seen(j) ? "line~" : now(j) ? (i === 2 ? "g1#" : "g1") : i === 2 ? "g3" : "g0"), { side: ["d", "d²", "d² − d"], sw: 48, max: 50, h: 40, size: 18 });
    y += 6;
    if (st.trap) note("tr", st.trap[0], { size: 19, bold: true, c: st.trap[1] ? "red" : "ink" });
    if (st.run || st.res) {
      const got = G.slice(n - st.k).reduce((a, v) => a + v, 0), w = W - 40, mx = Math.max(64, diff * 1.08), sc = w / mx, x0 = 20, col = st.res ? fin : "g3", xt = x0 + 50 * sc;
      note("df", [`hiệu: ${got}`, `difference: ${got}`], { size: 16, bold: true, c: col });
      const yy = y + 16; g.box("tr0", x0 + w / 2, yy, w, 24, { c: "line", fill: "pane", r: 5, layer: 0 });
      if (got) g.box("bar", x0 + got * sc / 2, yy, Math.max(3, got * sc), 24, { c: col, fill: "tint", r: 5 });
      g.line("m50", xt, yy - 16, xt, yy + 17, { c: "g1", w: 3.4, layer: 2 }); g.text("t50", xt, yy + 27, ["cần 50", "need 50"], { size: 13.5, bold: true, c: "g1" });
      y = yy + 40;
    }
    if (st.done) ans(answer ? "true" : "false");
    g.text("floor", 0, y, "");
  },
};
