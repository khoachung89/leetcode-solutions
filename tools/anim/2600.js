const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2600, K Items With the Maximum Sum. Line the items up from best to worst, 1s, then 0s, then -1s, and take the first k. No sorting is needed, only which zone k falls in. Viewers play, pause, step or scrub, switch language, change speed and try random bags and values of k.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [3, 2, 3, 7] },
    ex1: { name: ["Số 1 đã đủ", "Enough 1s"], input: [4, 2, 1, 3] },
    ex2: { name: ["Chỉ có −1", "Only −1s"], input: [0, 0, 4, 3] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const a = r(0, 5), b = r(0, 4), c = r(0, 4); return [a, b, c, r(0, a + b + c)];
  },
  code: [
    "if k <= numOnes:",
    "    return k",
    "if k <= numOnes + numZeros:",
    "    return numOnes",
    "return numOnes - (k - numOnes - numZeros)",
  ],

  record([o, z, m, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const t1 = Math.min(k, o), t0 = Math.min(k - t1, z), tm = k - t1 - t0, answer = k <= o ? k : k <= o + z ? o : o - (k - o - z), N = o + z + m;
    const S = [...Array(o).fill(1), ...Array(z).fill(0), ...Array(m).fill(-1)]; if (S.slice(0, k).reduce((a, v) => a + v, 0) !== answer) throw new Error("recorded run differs from adding the k best items");
    const it = (x) => `${x} item${es(x)}`;
    push(0, [`Lấy đúng ${k} món, tổng lớn nhất`, `Take exactly ${k} item${es(k)}, largest sum`], [`Trong túi có ${o} món ghi 1, ${z} món ghi 0 và ${m} món ghi −1.`, `The bag has ${it(o)} marked 1, ${it(z)} marked 0 and ${it(m)} marked −1.`], { t: 0 });
    push(0, [`Tổng lớn nhất: ${num(answer)}`, `The largest sum: ${numE(answer)}`], [`Các món được lấy: ${t1} số 1, ${t0} số 0, ${tm} số −1.`, `The items taken: ${t1} of the 1s, ${t0} of the 0s, ${tm} of the −1s.`], { t: k, fin: 1 });
    push(1, ["Lấy hết số 1 rồi dừng?", "Take the 1s and stop?"], tm ? [`Như vậy được ${o}, nhưng mới lấy ${o} món. Đề bắt lấy <b>đúng ${k} món</b>, nên có lúc phải nhận cả số −1.`, `That gives ${o}, but only ${it(o)} would be taken. The rule says <b>exactly ${k}</b>, so some −1s may have to come too.`] : ["Đề bắt lấy <b>đúng k món</b>. Nếu k lớn hơn số món 1 và 0 cộng lại thì buộc phải nhận cả số −1.", "The rule says <b>exactly k</b> items. If k is larger than the 1s and 0s together, some −1s must come too."], { t: Math.min(o, k), fin: 1 });
    push(1, ["Xếp từ tốt nhất tới tệ nhất", "Line them up from best to worst"], ["Số 1, rồi 0, rồi −1. Lấy k món đầu là tốt nhất. Chỉ có ba loại nên <b>không cần sắp xếp</b>, chỉ cần biết k rơi vào vùng nào.", "The 1s, then the 0s, then the −1s. The first k are the best. With only three kinds there is <b>nothing to sort</b>: just see which zone k falls in."], { t: 0 });
    push(2, [`Cần lấy ${k} món`, `${it(k)} to take`], ["Bắt đầu từ đầu hàng.", "Start at the front of the line."], { t: 0, s: 0 });
    push(2, o ? [`Vùng số 1: lấy ${t1}`, `The 1s: take ${t1}`] : ["Không có số 1 nào", "There are no 1s"], t1 === k ? [`${k} ≤ ${o}: vậy là đủ, tổng bằng ${k}.`, `${k} ≤ ${o}: that is enough, and the sum is ${k}.`] : [`${k} > ${o}: còn phải lấy thêm ${k - t1} món.`, `${k} > ${o}: ${k - t1} more to take.`], { t: t1, s: t1, lines: t1 === k ? [0, 1] : [0] });
    if (k > o) push(2, z ? [`Vùng số 0: lấy ${t0}, tổng không đổi`, `The 0s: take ${t0}, the sum stays`] : ["Không có số 0 nào", "There are no 0s"], tm === 0 ? [`${k} ≤ ${o} + ${z}: đã đủ, tổng vẫn là ${o}.`, `${k} ≤ ${o} + ${z}: that is enough, and the sum is still ${o}.`] : [`${k} > ${o} + ${z}: vẫn thiếu ${tm} món.`, `${k} > ${o} + ${z}: still ${tm} short.`], { t: t1 + t0, s: o, lines: tm ? [2] : [2, 3] });
    if (tm && tm <= 8) for (let i = 1; i <= tm; i++) push(2, [`Buộc phải lấy một số −1: tổng ${num(o - i)}`, `Forced to take a −1: sum ${numE(o - i)}`], i < tm ? [`Còn thiếu ${tm - i} món.`, `Still ${tm - i} short.`] : [`Đủ ${k} món.`, `That makes ${it(k)}.`], { t: t1 + t0 + i, s: o - i, lines: [4] });
    if (tm) push(2, ["Tính một lần, khỏi lấy từng món", "One formula instead of taking them singly"], [`Số −1 phải lấy: ${k} − ${o} − ${z} = <b>${tm}</b>. Tổng: ${o} − ${tm} = <b>${num(answer)}</b>.`, `−1s taken: ${k} − ${o} − ${z} = <b>${tm}</b>. The sum: ${o} − ${tm} = <b>${numE(answer)}</b>.`], { t: k, s: answer, lines: [4] });
    end([`Tổng lớn nhất là <b>${num(answer)}</b>.`, `The largest sum is <b>${numE(answer)}</b>.`], ["Vài phép so sánh: <b>O(1)</b>, dù túi có bao nhiêu món.", "A few comparisons: <b>O(1)</b>, however full the bag is."], ["Chỉ có vài loại giá trị? <b>Đếm theo loại</b>, lấy loại tốt nhất trước, khỏi tạo mảng rồi sắp xếp.", "Only a few kinds of values? <b>Count by kind</b> and take the best kind first, with no array to build or sort."], { t: k, fin: 1, lines: tm ? [4] : k > o ? [3] : [1] });
    return { answer, steps, S, k };
  },

  draw(st, g, { S, k, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    chips("b", S.map((v) => (v < 0 ? "−1" : String(v))), (v, i) => { const c = S[i] > 0 ? "g2" : S[i] ? "red" : "g0"; return i < st.t ? c + "#" : c + (st.s !== undefined || st.fin ? "-" : ""); }, { min: 32, h: 36, size: 17 });
    note("lg", ["tô đặc: món đã lấy", "solid: taken"], { size: 13 });
    if (st.s !== undefined) { note("lf", [`còn phải lấy: ${k - st.t}`, `still to take: ${k - st.t}`], { size: 15, bold: true, c: "ink" }); note("sm", [`tổng: ${String(st.s).replace("-", "−")}`, `sum: ${String(st.s).replace("-", "−")}`], { size: 15, bold: true, c: "g1" }); }
    if (st.done) ans(String(answer).replace("-", "−"));
    g.text("floor", 0, y, "");
  },
};
