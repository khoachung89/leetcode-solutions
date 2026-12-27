const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2469, Convert the Temperature. Kelvin only shifts the zero point by 273.15. Fahrenheit first stretches every degree by 1.8 and then shifts by 32, and the order of those two steps matters. Viewers play, pause, step or scrub, switch language, change speed and try random temperatures from 0 to 100 degrees.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [36.5] },
    ex1: { name: ["Nước đóng băng", "Water freezes"], input: [0] },
    ex2: { name: ["Nóng hơn 100 độ", "Above 100 degrees"], input: [122.11] },
  },
  expected: (c) => c.output.map((v) => Number(v.toFixed(5))),
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(0, 200) / 2];
  },
  code: [
    "def convertTemperature(celsius):",
    "    kelvin = celsius + 273.15",
    "    fahrenheit = celsius * 1.80 + 32.00",
    "    return [kelvin, fahrenheit]",
  ],

  record([C]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const f = (x) => String(Number(x.toFixed(5))), v = (x) => f(x).replace(".", ","), K = C + 273.15, F = C * 1.8 + 32, mul = C * 1.8, bad = (C + 32) * 1.8, answer = [K, F].map((x) => Number(x.toFixed(5)));
    const c5 = Math.round(C * 100), K2 = (c5 + 27315) / 100, F2 = (c5 * 9 + 16000) / 500; if (Math.abs(K2 - answer[0]) > 1e-6 || Math.abs(F2 - answer[1]) > 1e-6) throw new Error("recorded run differs from whole-number arithmetic");
    const hi = C <= 100 ? 100 : C <= 200 ? 200 : 1000;
    push(0, [`Đổi ${v(C)} °C sang hai thang khác`, `Convert ${f(C)} °C to two other scales`], ["Trả về nhiệt độ đó theo độ <b>Kelvin</b> và độ <b>Fahrenheit</b>.", "Return the same temperature in <b>Kelvin</b> and in <b>Fahrenheit</b>."], { show: "C" });
    push(0, [`Đáp án: ${v(K)} K và ${v(F)} °F`, `The answer: ${f(K)} K and ${f(F)} °F`], ["Ba con số khác nhau nhưng cùng chỉ <b>một</b> độ nóng: chúng thẳng hàng nhau.", "Three different numbers for <b>one</b> and the same warmth: they line up."], { show: "CKF", fin: 1 });
    push(1, ["Cộng 32 trước rồi mới nhân 1,8?", "Add 32 first, then multiply by 1.8?"], [`(${v(C)} + 32) × 1,8 = <b>${v(bad)}</b>, trong khi đúng phải là ${v(F)}. Sai lệch ${v(bad - F)} độ vì số 32 cũng bị nhân lên.`, `(${f(C)} + 32) × 1.8 = <b>${f(bad)}</b>, but the right value is ${f(F)}. It is off by ${f(bad - F)} degrees because the 32 got multiplied too.`], { show: "C", bad: 1 });
    push(1, ["Ý chính: dời mốc 0, và co giãn độ", "Key idea: shift the zero, stretch the degree"], ["Từ lúc nước đóng băng tới lúc sôi: thang C và K đều đi <b>100</b> độ, thang F đi <b>180</b> độ. Vậy 1 °C dài bằng <b>1,8</b> °F.", "From freezing to boiling, C and K both climb <b>100</b> degrees while F climbs <b>180</b>. So 1 °C is as long as <b>1.8</b> °F."], { show: "", ends: 1 });
    push(2, [`Kelvin: ${v(C)} + 273,15 = ${v(K)}`, `Kelvin: ${f(C)} + 273.15 = ${f(K)}`], ["Độ dài một độ giữ nguyên, chỉ <b>dời mốc 0</b>.", "A degree keeps its length; only the <b>zero is shifted</b>."], { show: "CK", now: "K", lines: [1] });
    push(2, [`Fahrenheit, bước 1: ${v(C)} × 1,8 = ${v(mul)}`, `Fahrenheit, part 1: ${f(C)} × 1.8 = ${f(mul)}`], ["Đổi độ dài: đi lên từ điểm đóng băng <b>bấy nhiêu độ F</b>.", "Change the length: this is <b>how many °F</b> we are above freezing."], { show: "CK", now: "F", half: 1, lines: [2] });
    push(2, [`Fahrenheit, bước 2: ${v(mul)} + 32 = ${v(F)}`, `Fahrenheit, part 2: ${f(mul)} + 32 = ${f(F)}`], ["Điểm đóng băng của thang F là <b>32</b>, không phải 0, nên cộng 32 sau cùng.", "Freezing on the F scale is <b>32</b>, not 0, so add 32 last."], { show: "CKF", now: "F", lines: [2] });
    push(2, ["Trả về hai số theo thứ tự K, F", "Return the two numbers in the order K, F"], ["Đề cho phép sai số nhỏ, nên <b>không cần tự làm tròn</b> hay cắt chữ số.", "A tiny error is accepted, so there is <b>no need to round</b> or cut digits."], { show: "CKF", lines: [3] });
    end([`<b>${v(K)}</b> K và <b>${v(F)}</b> °F.`, `<b>${f(K)}</b> K and <b>${f(F)}</b> °F.`], ["Hai phép cộng và một phép nhân: <b>O(1)</b>.", "Two additions and one multiplication: <b>O(1)</b>."], ["Đổi đơn vị là một đường thẳng: <b>nhân để co giãn, rồi cộng để dời mốc</b>. So số thực thì cho phép sai số nhỏ.", "A unit change is a straight line: <b>multiply to stretch, then add to shift</b>. Compare floats with a small tolerance."], { show: "CKF", fin: 1, lines: [3] });
    return { answer, steps, hi, C, K, F, mul, bad };
  },

  draw(st, g, { hi, C, K, F, mul, bad }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const t = (x) => g.t([String(Number(x.toFixed(5))).replace(".", ","), String(Number(x.toFixed(5)))]), ww = Math.min(W - 60, 520), x0 = W / 2 - ww / 2, X = (c) => x0 + c / hi * ww;
    const rows = [["C", "°C", 0, hi, C, "g0"], ["K", "K", 273.15, 273.15 + hi, K, "g3"], ["F", "°F", 32, 32 + 1.8 * hi, F, "g1"]];
    rows.forEach(([k, u, a, b, v, c], i) => { const Yy = y + 46 + i * 74, on = st.show.includes(k), now = st.now === k; g.text("u" + k, x0 - 14, Yy - 24, u, { size: 16, bold: true, c, a: "start" }); g.line("ax" + k, x0, Yy, x0 + ww, Yy, { c, w: 4, dim: !on && !st.ends }); [[0, a], [1, b]].forEach(([p, z]) => { g.line("tk" + k + p, x0 + p * ww, Yy - 7, x0 + p * ww, Yy + 7, { c, w: 3 }); g.text("tx" + k + p, x0 + p * ww, Yy + 19, t(z), { size: 13.5, c: "ink" }); });
    if (st.ends) g.text("d" + k, W / 2, Yy - 16, [`${k === "F" ? t(1.8 * hi) : hi} độ`, `${k === "F" ? t(1.8 * hi) : hi} degrees`], { size: 15, bold: true, c });
    if (st.half && k === "F") { g.line("hf", x0, Yy, X(C), Yy, { c: "g1", w: 9 }); g.text("hft", Math.max(x0 + 64, Math.min(x0 + ww - 34, (x0 + X(C)) / 2 + 26)), Yy - 19, "+ " + t(mul), { size: 15, bold: true, c: "ink" }); }
    if (on) { const s = t(v), bw = s.length * 9 + 16; g.box("m" + k, Math.max(x0 + 14 + bw / 2, Math.min(x0 + ww + 24 - bw / 2, X(C))), Yy - 24, bw, 27, { t: s, size: 15, bold: true, r: 7, c: st.fin && k !== "C" ? "g2" : c, fill: now || (st.fin && k !== "C") || k === "C" ? "solid" : "tint", ink: now || (st.fin && k !== "C") || k === "C" ? undefined : "ink" }); g.box("p" + k, X(C), Yy, 13, 13, { t: "", r: 7, c, fill: "solid" }); } });
    y += 222;
    if (st.bad) note("b", [`(C + 32) × 1,8 = ${t(bad)}   ≠   ${t(F)}`, `(C + 32) × 1.8 = ${t(bad)}   ≠   ${t(F)}`], { size: 15, bold: true, c: "red" }); else if (st.ends && hi === 100) note("b", ["mép trái: nước đóng băng, mép phải: nước sôi", "left end: water freezes, right end: water boils"], { size: 13.5 }); else if (st.ends) note("b", [`mép trái: nước đóng băng, mép phải: ${hi} °C`, `left end: water freezes, right end: ${hi} °C`], { size: 13.5 });
    if (st.done) ans(`[${g.t([t(K) + "; " + t(F), t(K) + ", " + t(F)])}]`);
    g.text("floor", 0, y, "");
  },
};
