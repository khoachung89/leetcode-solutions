const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1736, Latest Time by Replacing Hidden Digits. Compare two times and the leftmost different digit decides, so fill from left to right with the largest digit that can still lead to a valid time. Only the two hour digits depend on each other. Viewers play, pause, step or scrub, switch language, change speed and try random times with hidden digits.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["?4:5?"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["2?:?0"] },
    ex1: { name: ["Che hết cả bốn chữ số", "All four digits hidden"], input: ["??:??"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const p = (x) => String(x).padStart(2, "0"), t = p(r(0, 23)) + ":" + p(r(0, 59)); return [[...t].map((c) => (c !== ":" && r(0, 9) < 6 ? "?" : c)).join("")];
  },
  code: [
    "t = list(time)",
    "if t[0] == \"?\": t[0] = \"2\" if t[1] in \"?0123\" else \"1\"",
    "if t[1] == \"?\": t[1] = \"3\" if t[0] == \"2\" else \"9\"",
    "if t[3] == \"?\": t[3] = \"5\"",
    "if t[4] == \"?\": t[4] = \"9\"",
    "return \"\".join(t)",
  ],

  record([time]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const t = [...time], S = []; let ways = 0, answer = "";
    for (const [p, ln] of [[0, 1], [1, 2], [3, 3], [4, 4]]) { const hid = t[p] === "?", top = p === 0 ? ("?0123".includes(t[1]) ? 2 : 1) : p === 1 ? (t[0] === "2" ? 3 : 9) : p === 3 ? 5 : 9; if (hid) t[p] = String(top); S.push({ p, ln, hid, top, t: [...t] }); }
    answer = t.join("");
    let plain = ""; for (let m = 1439; m >= 0; m--) { const s = String(Math.floor(m / 60)).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0"); if ([...time].every((c, i) => c === "?" || c === s[i])) { ways++; if (!plain) plain = s; } }
    if (plain !== answer) throw new Error("greedy differs from trying all 1440 times");
    const blind = [...time].map((c, i) => (c === "?" ? "23:59"[i] : c)), wrong = blind[0] + blind[1] > "23", bj = blind.join(""), hidden = [...time].filter((c) => c === "?").length;
    push(0, [`${time}: muộn nhất là mấy giờ?`, `${time}: what is the latest time?`], ["Thay mỗi dấu <b>?</b> bằng một chữ số để được giờ hợp lệ, từ 00:00 tới 23:59, và <b>muộn nhất</b> có thể.", "Replace each <b>?</b> with a digit to get a valid time, 00:00 to 23:59, as <b>late</b> as possible."], { t: [...time] });
    push(0, [`Đáp án: ${answer}`, `The answer: ${answer}`], hidden ? ["Các ô xanh ngọc là chữ số vừa điền.", "The teal cells are the digits filled in."] : ["Không có gì bị che nên giữ nguyên.", "Nothing is hidden, so it stays as it is."], { t: [...answer], show: 1 });
    push(1, wrong ? ["Cứ điền số lớn nhất của mỗi chỗ?", "Fill in the most each place allows?"] : ["Thử mọi giờ trong ngày?", "Try every time of the day?"], wrong ? [`Giờ bắt đầu bằng 2 nghe là muộn nhất, nhưng ra <b>${bj}</b>: không có giờ ${blind[0] + blind[1]}.`, `Starting with 2 sounds latest, but it gives <b>${bj}</b>: there is no hour ${blind[0] + blind[1]}.`] : ["Lùi từ 23:59 tới khi khớp: tối đa <b>1.440</b> lần thử. Chạy được, nhưng mỗi chữ số có thể <b>chọn thẳng</b>.", "Go back from 23:59 until one fits: at most <b>1,440</b> tries. It works, but each digit can be <b>chosen directly</b>."], wrong ? { t: blind, wrong: 1 } : { t: [...time] });
    push(1, ["Chữ số bên trái quyết định trước", "The digit on the left decides first"], ["Điền từ trái sang phải, mỗi chỗ lấy số <b>lớn nhất còn hợp lệ</b>. Hai chữ số giờ dính nhau: đã là <b>2</b> thì sau nó chỉ được 0 tới 3.", "Fill from left to right with the <b>largest digit still valid</b>. The two hour digits are tied: after a <b>2</b> only 0 to 3 may follow."], { t: [...time] });
    push(2, ["Bắt đầu từ chữ số đầu", "Start at the first digit"], ["Hàng dưới sẽ cho biết chỗ đang xét được chọn những số nào.", "The row below will show which digits the current place may take."], { t: [...time], lines: [0] });
    const W2 = { 0: ["Hàng chục của giờ", "Tens of the hour"], 1: ["Hàng đơn vị của giờ", "Units of the hour"], 3: ["Hàng chục của phút", "Tens of the minute"], 4: ["Hàng đơn vị của phút", "Units of the minute"] };
    for (const q of S) { const why = q.p === 0 ? (q.top === 2 ? [time[1] === "?" ? "Chữ số sau còn trống nên 2 vẫn được." : `Sau nó là ${time[1]}, giờ 2${time[1]} có thật.`, time[1] === "?" ? "The next digit is still open, so 2 works." : `Next comes ${time[1]}, and hour 2${time[1]} exists.`] : [`Sau nó là ${time[1]}, mà <b>không có giờ 2${time[1]}</b>. Lùi xuống 1.`, `Next comes ${time[1]}, and <b>there is no hour 2${time[1]}</b>. Step down to 1.`]) : q.p === 1 ? (q.top === 3 ? ["Đứng sau số <b>2</b> nên tối đa là 3.", "It follows a <b>2</b>, so 3 is the most."] : [`Đứng sau số ${q.t[0]} nên số nào cũng được.`, `It follows a ${q.t[0]}, so any digit works.`]) : q.p === 3 ? ["Phút tối đa là 59.", "Minutes go up to 59."] : ["Chỗ cuối số nào cũng được.", "At the last place any digit works."]; push(2, q.hid ? [`${W2[q.p][0]}: điền ${q.top}`, `${W2[q.p][1]}: fill in ${q.top}`] : [`${W2[q.p][0]}: đã biết là ${q.t[q.p]}`, `${W2[q.p][1]}: already ${q.t[q.p]}`], q.hid ? why : ["Không bị che, giữ nguyên.", "It is not hidden, so keep it."], { t: q.t, p: q.p, hid: q.hid, top: q.top, lines: [q.ln] }); }
    end([`Muộn nhất là <b>${answer}</b>.`, `The latest is <b>${answer}</b>.`], ["Bốn chỗ, mỗi chỗ một phép chọn: <b>O(1)</b>.", "Four places, one choice each: <b>O(1)</b>."], ["Cần số lớn nhất? <b>Tham lam từ trái sang</b>, nhưng nhìn trước xem lựa chọn đó còn đường đi tiếp không.", "Need the largest value? Be <b>greedy from the left</b>, but look ahead to see the choice can still be completed."], { t: [...answer], show: 1, lines: [5] });
    return { answer, steps, time };
  },

  draw(st, g, { time, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const cw = Math.min(58, (W - 40) / 5), xs = [-2.05, -1.05, 0, 1.05, 2.05].map((v) => W / 2 + v * cw), my = y + 36;
    st.t.forEach((c, i) => { if (i === 2) return g.text("colon", xs[2], my, ":", { size: 32, bold: true, c: "ink" }); const was = time[i] === "?"; g.box("d" + i, xs[i], my, cw - 6, 58, { t: c, size: 30, bold: true, r: 8, ...look(st.wrong && i < 2 ? "red#" : i === st.p ? (st.hid ? "g2#!" : "g1!") : c === "?" ? "g1~" : was ? (st.show ? "g2#" : "g2") : "g0") }); });
    y = my + 40;
    if (st.wrong) note("wr", ["giờ không tồn tại", "no such hour"], { size: 14.5, bold: true, c: "red" });
    if (st.p !== undefined && st.hid) { note("op", [`được chọn 0 tới ${st.top}, lấy ${st.top}`, `0 to ${st.top} allowed, take ${st.top}`], { size: 14, bold: true, c: "ink" }); cells("o", [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], (v) => (v === st.top ? "g2#" : v < st.top ? "g0" : "line-"), { max: 36, h: 32, idx: false }); }
    if (st.done) ans(answer);
    g.text("floor", 0, y, "");
  },
};
