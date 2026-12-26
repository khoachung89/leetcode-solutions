const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3280, Convert Date to Binary. Split the date at the dashes, turn each part into a whole number so that leading zeros vanish, write that number in binary, and join with dashes again. Viewers play, pause, step or scrub, switch language, change speed and try random dates between 1900 and 2100.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["2080-02-29"] },
    ex1: { name: ["Ngày đầu năm 1900", "New Year's Day 1900"], input: ["1900-01-01"] },
    ex2: { name: ["Ngày cuối năm 2100", "The last day of 2100"], input: ["2100-12-31"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const p = (v) => String(v).padStart(2, "0"); return [r(1900, 2100) + "-" + p(r(1, 12)) + "-" + p(r(1, 28))];
  },
  code: [
    "def convertDateToBinary(date):",
    "    res = []",
    "    for part in date.split(\"-\"):",
    "        value = int(part)",
    "        res.append(bin(value)[2:])",
    "    return \"-\".join(res)",
  ],

  record([D]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const P = D.split("-"), N = P.map(Number), B = N.map((v) => { let s = ""; for (; v; v = v >> 1) s = (v & 1) + s; return s; }), answer = B.join("-"), nm = [["năm", "year"], ["tháng", "month"], ["ngày", "day"]];
    if (answer !== N.map((v) => v.toString(2)).join("-")) throw new Error("differs");
    const dig = P[2].split("").map((c) => (+c).toString(2)), wr = dig.join(""), out = ["", "", ""];
    push(0, ["Viết ngày tháng bằng hệ nhị phân", "Write a date in binary"], ["Đổi riêng năm, tháng, ngày sang nhị phân, <b>không có số 0 thừa ở đầu</b>, rồi nối lại bằng dấu gạch.", "Turn the year, month and day into binary one by one, <b>without leading zeros</b>, then join them with dashes."], { out: [...out] });
    push(0, ["Đáp án của ngày này", "The answer for this date"], [`<b>${answer}</b>`, `<b>${answer}</b>`], { out: [...B] });
    push(1, ["Dễ nhầm: đổi từng chữ số", "Easy slip: digit by digit"], [`“${P[2]}”: ${P[2][0]} → ${dig[0]}, ${P[2][1]} → ${dig[1]}, ghép lại được ${wr}, tức là <b>${parseInt(wr, 2)}</b> chứ không phải ${N[2]}.`, `“${P[2]}”: ${P[2][0]} → ${dig[0]}, ${P[2][1]} → ${dig[1]}, glued together that is ${wr}, which means <b>${parseInt(wr, 2)}</b>, not ${N[2]}.`].map((s) => (parseInt(wr, 2) === N[2] ? s.replace(/, tức là.*/, wr[0] === "0" ? ", <b>thừa số 0</b> ở đầu." : ": lần này tình cờ đúng.").replace(/, which means.*/, wr[0] === "0" ? ", with an <b>extra 0</b> in front." : ": right only by luck here.") : s)), { out: ["", "", wr], bad: 1, k: 2 });
    push(1, ["Đổi cả phần thành một số trước", "Make each part one number first"], ["Đọc cả phần như <b>một số nguyên</b>: “02” thành 2, số 0 ở đầu tự mất. Rồi mới viết số đó thành <b>tổng các lũy thừa của 2</b>.", "Read the whole part as <b>one whole number</b>: “02” becomes 2 and the leading zero vanishes. Only then write it as a <b>sum of powers of 2</b>."], { out: [...out] });
    push(2, ["Tách ở dấu gạch", "Split at the dashes"], [`Được ba phần: ${P.join(", ")}.`, `That gives three parts: ${P.join(", ")}.`], { out: [...out], lines: [1, 2] });
    P.forEach((p, k) => {
      const z = p[0] === "0", pw = [...B[k]].map((b, i) => (b === "1" ? 2 ** (B[k].length - 1 - i) : 0)).filter(Boolean);
      push(2, z ? [`“${p}” là số ${N[k]}`, `“${p}” is the number ${N[k]}`] : [`Lấy ${nm[k][0]}: ${N[k]}`, `Take the ${nm[k][1]}: ${N[k]}`], z ? ["Số 0 ở đầu biến mất khi thành số nguyên.", "The leading zero is gone once it is a whole number."] : ["Phần này không có số 0 ở đầu.", "This part has no leading zero."], { out: [...out], k, v: 1, lines: [2, 3] });
      out[k] = B[k];
      push(2, [`${N[k]} → ${B[k]}`, `${N[k]} → ${B[k]}`], pw.length > 1 ? [`${N[k]} = <b>${pw.join(" + ")}</b>. Lũy thừa nào có mặt thì ghi 1, không thì ghi 0.`, `${N[k]} = <b>${pw.join(" + ")}</b>. Write 1 for each power used, 0 for the others.`] : [`${N[k]} chính là một lũy thừa của 2: một số 1${B[k].length > 1 ? ", sau đó toàn số 0" : ""}.`, `${N[k]} is itself a power of 2: a single 1${B[k].length > 1 ? " followed by zeros" : ""}.`], { out: [...out], k, v: 1, b: 1, lines: [4] });
    });
    push(2, ["Nối lại bằng dấu gạch", "Join with dashes"], ["Giữ nguyên thứ tự năm, tháng, ngày.", "Keep the order year, month, day."], { out: [...out], lines: [5] });
    end([`<b>${answer}</b>`, `<b>${answer}</b>`], ["Một số có khoảng log₂(giá trị) chữ số nhị phân, nhiều nhất 12: <b>O(1)</b>.", "A number has about log₂(value) binary digits, at most 12 here: <b>O(1)</b>."], ["<b>Tách, đổi từng phần, nối lại</b>. Muốn bỏ số 0 ở đầu thì đổi chuỗi sang số nguyên trước.", "<b>Split, convert each part, join</b>. To drop leading zeros, turn the text into a whole number first."], { out: [...B], lines: [5] });
    return { answer, steps, P, N, B, nm };
  },

  draw(st, g, { P, N, B, nm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    y += 20;
    const cw = [.46, .22, .32], ww = Math.min(W - 8, 420); let x = W / 2 - ww / 2; const top = y;
    P.forEach((p, k) => { const w = cw[k] * ww, cx = x + w / 2, on = st.k === k, o = st.out[k]; x += w;
      g.text("l" + k, cx, 10, nm[k], { size: 13 });
      g.box("p" + k, cx, top + 18, w - 10, 34, { t: p, size: 19, bold: true, r: 8, c: on ? "g1" : "g0", fill: "tint", on });
      g.text("a" + k, cx, top + 47, "↓", { size: 15, c: "soft" });
      g.box("o" + k, cx, top + 76, w - 6, 34, { t: o, size: Math.min(16, (w - 14) / Math.max(1, o.length) * 1.7), bold: true, r: 8, c: o ? (st.bad ? "red" : "g2") : "line", fill: o ? (st.done ? "solid" : "tint") : "pane" }); });
    y = top + 104;
    if (st.v) { const b = B[st.k], n = b.length; note("nv", [`số nguyên: ${N[st.k]}`, `whole number: ${N[st.k]}`], { size: 15, bold: true, c: "g1" });
      if (st.b) { y += 34; const R = cells("b", [...b], (v) => (v === "1" ? "g2#" : "line"), { idx: false, max: 40, h: 34 }); [...b].forEach((v, i) => g.text("w" + i, R.X(i), R.y - 26 - (n > 7 && i % 2 ? 16 : 0), 2 ** (n - 1 - i), { size: 12.5, bold: v === "1", c: v === "1" ? "g2" : "soft" })); note("nb", ["số nhỏ phía trên: lũy thừa của 2", "small numbers above: powers of 2"], { size: 13 }); } }
    g.text("floor", 0, y, "");
  },
};
