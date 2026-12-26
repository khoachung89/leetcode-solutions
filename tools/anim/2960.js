const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2960, Count Tested Devices After Test Operations. When we reach a device it has lost exactly one unit for each device already tested, so one counter replaces all the subtractions. Viewers play, pause, step or scrub, switch language, change speed and try random lists of 4 to 8 battery levels.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 1, 3, 1, 5, 2]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 1, 2, 1, 3]] },
    ex1: { name: ["Pin đều nhau", "All the same"], input: [[3, 3, 3, 3, 3]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 8), () => r(0, 6))];
  },
  code: [
    "tested = 0",
    "for p in batteryPercentages:",
    "    if p - tested > 0:",
    "        tested += 1",
    "return tested",
  ],

  record([A]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, B = [...A]; let plain = 0, ops = 0; for (let i = 0; i < n; i++) if (B[i] > 0) { plain++; for (let j = i + 1; j < n; j++) { ops++; B[j] = Math.max(0, B[j] - 1); } }
    const pos = A.filter((v) => v > 0).length;
    push(0, ["Kiểm tra máy, máy sau hao pin", "Testing one drains the rest"], ["Đi từ trái sang phải. Máy còn pin thì được kiểm tra, và <b>mọi máy phía sau mất 1</b> (không xuống dưới 0). Có mấy máy được kiểm tra?", "Go from left to right. A device with charge is tested, and <b>every device after it loses 1</b> (never below 0). How many get tested?"], { i: -1 });
    push(0, [`Đáp án: ${plain}`, `The answer: ${plain}`], [`Có <b>${plain}</b> máy còn pin khi tới lượt.`, `<b>${plain}</b> device${es(plain)} still ${plain === 1 ? "has" : "have"} charge when the turn comes.`], { i: -1 });
    push(1, ["Đếm máy có pin lúc đầu?", "Count devices that start with charge?"], pos !== plain ? [`Được ${pos}, <b>thừa ${pos - plain}</b>: có máy hết pin <b>trước khi tới lượt</b>.`, `That gives ${pos}, <b>${pos - plain} too many</b>: some run flat <b>before their turn</b>.`] : [`Lần này đúng ${pos}, nhưng máy có thể hết pin <b>trước khi tới lượt</b>.`, `It gives ${pos}, right this time, but a device may run flat <b>before its turn</b>.`], { i: -1, bad: true });
    push(1, ["Không cần trừ thật", "No need to really subtract"], [ops ? `Trừ từng máy phía sau tốn ${ops} phép trừ ở đây, <b>O(n²)</b>. Tới lượt một máy, nó đã mất đúng bằng <b>số máy đã kiểm tra</b>.` : "Trừ từng máy phía sau là <b>O(n²)</b>. Tới lượt một máy, nó đã mất đúng bằng <b>số máy đã kiểm tra</b>.", ops ? `Draining every later device takes ${ops} subtraction${es(ops)} here, <b>O(n²)</b>. At its turn a device has lost exactly <b>the number tested so far</b>.` : "Draining every later device is <b>O(n²)</b>. At its turn a device has lost exactly <b>the number tested so far</b>."], { i: -1 });
    push(2, ["Chưa kiểm tra máy nào", "Nothing tested yet"], ["tested = 0: chưa ai mất pin.", "tested = 0: no charge lost so far."], { i: -1, t: 0, R: [], lines: [0] });
    let t = 0; const R = [];
    A.forEach((p, i) => { const o = t, left = p - t, ok = left > 0; R.push(Math.max(0, left)); if (ok) t++; push(2, ok ? [`${p} − ${o} = ${left}: kiểm tra`, `${p} − ${o} = ${left}: test it`] : [`${p} − ${o} ≤ 0: hết pin`, `${p} − ${o} ≤ 0: flat`], ok ? [`Còn pin. tested lên <b>${t}</b>, các máy sau mất thêm 1.`, `It has charge. tested is now <b>${t}</b>, so later devices lose 1 more.`] : [o ? `Đã mất ${o} trước khi tới lượt. Bỏ qua, tested vẫn là ${o}.` : "Không có pin từ đầu. Bỏ qua.", o ? `It lost ${o} before its turn. Skip it; tested stays ${o}.` : "It had no charge to begin with. Skip it."], { i, t, o, R: [...R], lines: ok ? [1, 2, 3] : [1, 2] }); });
    const answer = t; if (answer !== plain) throw new Error("wrong count");
    end([`<b>${answer}</b> máy được kiểm tra.`, `<b>${answer}</b> device${es(answer)} ${answer === 1 ? "is" : "are"} tested.`], ["Một lượt, một biến đếm: <b>O(n)</b> thời gian, <b>O(1)</b> bộ nhớ.", "One pass and one counter: <b>O(n)</b> time, <b>O(1)</b> memory."], ["Trừ cả đoạn phía sau nhiều lần? <b>Ghi nợ vào một biến</b>, tới đâu mới trừ tới đó (trừ lười).", "Subtracting from everything behind, again and again? <b>Keep the debt in one variable</b> and apply it on arrival (lazy update)."], { i: -1, R: [...R], lines: [4] });
    return { answer, steps, A };
  },

  draw(st, g, { A, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    note("l1", ["pin lúc đầu", "charge at the start"], { size: 13.5 });
    const Q = st.R, X = cells("a", A, (v, i) => (i === st.i ? "g1#" : st.bad && v > 0 ? (dead(i) ? "red#" : "g2") : "g0"), { max: 48, idx: false });
    if (st.bad) note("k", ["đỏ: hết pin trước khi tới lượt", "red: flat before its turn"], { size: 13.5, c: "red" });
    if (Q) { y += 4; if (st.i >= 0) g.text("mn", X.X(st.i), y + 6, `−${st.o}`, { size: 15, bold: true, c: "g1" }); y += 18; note("l2", ["pin khi tới lượt", "charge when its turn comes"], { size: 13.5 }); cells("b", A.map((_, i) => Q[i] ?? ""), (v, i) => (v === "" ? "line" : v > 0 ? (i === st.i ? "g2#" : "g2") : i === st.i ? "red#" : "red"), { max: 48, idx: false }); }
    if (st.t !== undefined) note("t", `tested = ${st.t}`, { size: 16, bold: true, c: "g2" });
    if (st.done) ans(String(answer));
    function dead(i) { let t = 0; for (let k = 0; k < i; k++) if (A[k] > t) t++; return A[i] <= t; }
    g.text("floor", 0, y, "");
  },
};
