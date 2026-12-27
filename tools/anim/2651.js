const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2651, Calculate Delayed Arrival Time. Hours wrap around a 24-hour clock, so the answer is the sum of both numbers modulo 24. Viewers play, pause, step or scrub, switch language, change speed and try random arrival times and delays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [21, 7] },
    ex1: { name: ["Đúng nửa đêm", "Exactly midnight"], input: [13, 11] },
    ex2: { name: ["Vẫn trong ngày", "Still the same day"], input: [15, 5] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(1, 23), r(1, 24)];
  },
  code: [
    "total = arrivalTime + delayedTime",
    "return total % 24",
  ],

  record([a, d]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const s = a + d, answer = s % 24; let h = a; for (let i = 0; i < d; i++) h = h === 23 ? 0 : h + 1; if (h !== answer) throw new Error("the remainder differs from walking hour by hour");
    const wrap = s >= 24, up = Math.min(d, 24 - a), rest = d - up, hr = (k) => `${k} hour${es(k)}`;
    push(0, ["Tàu trễ thì mấy giờ tới?", "When does the late train arrive?"], [`Tàu đáng lẽ tới lúc <b>${a} giờ</b> nhưng trễ <b>${d} giờ</b>. Hỏi giờ tới thật theo đồng hồ 24 giờ.`, `The train is due at hour <b>${a}</b> but runs <b>${hr(d)}</b> late. Find the real arrival on a 24-hour clock.`], { c: a, w: 0 });
    push(0, [`Tàu tới lúc ${answer} giờ`, `It arrives at hour ${answer}`], [wrap ? `Đi qua nửa đêm, sang <b>ngày hôm sau</b>.` : "Vẫn trong ngày hôm đó.", wrap ? "It passes midnight, into <b>the next day</b>." : "Still on the same day."], { c: answer, w: d, fin: 1 });
    push(1, ["Bẫy: chỉ cộng hai số", "The trap: only adding"], wrap ? [`${a} + ${d} = <b>${s}</b>, nhưng đồng hồ không có ${s} giờ. Sau 23 giờ là <b>0 giờ</b>.`, `${a} + ${d} = <b>${s}</b>, but no clock shows hour ${s}. After hour 23 comes <b>hour 0</b>.`] : [`${a} + ${d} = ${s} thì đúng ở đây. Nhưng nếu tổng từ 24 trở lên thì đồng hồ không có giờ đó: sau 23 giờ là <b>0 giờ</b>.`, `${a} + ${d} = ${s} is right here. But no clock shows a total of 24 or more: after hour 23 comes <b>hour 0</b>.`], { c: a, w: 0, bad: wrap ? 1 : 0, sum: 1 });
    push(1, ["Mỗi vòng đồng hồ là 24 giờ", "One lap of the clock is 24 hours"], ["Đi trọn một vòng thì về đúng chỗ cũ. Vậy chỉ phần <b>dư khi chia cho 24</b> là đáng kể.", "A full lap ends where it began. So only the <b>remainder after dividing by 24</b> matters."], { c: a, w: 0 });
    push(2, [`Bắt đầu ở ${a} giờ`, `Start at hour ${a}`], [`Cần đi tiếp ${d} giờ.`, `There ${d === 1 ? "is" : "are"} ${hr(d)} to go.`], { c: a, w: 0, lines: [0] });
    push(2, wrap ? [`Đi ${up} giờ thì tới nửa đêm`, `${hr(up)} later: midnight`] : [`Đi ${up} giờ`, `Move ${hr(up)}`], wrap ? [`${a} + ${up} = 24, và mặt đồng hồ quay về <b>0</b>.`, `${a} + ${up} = 24, and the clock is back at <b>0</b>.`] : [`${a} + ${d} = <b>${s}</b>, chưa qua nửa đêm.`, `${a} + ${d} = <b>${s}</b>, before midnight.`], { c: (a + up) % 24, w: up, lines: [0] });
    if (wrap) push(2, rest ? [`Còn ${rest} giờ nữa: tới ${rest} giờ`, `${hr(rest)} more: hour ${rest}`] : ["Không còn giờ nào", "Nothing left to go"], rest ? [`Đếm lại từ 0, đi thêm ${rest} giờ.`, `Counting starts again at 0 and goes ${hr(rest)} further.`] : ["Tàu tới đúng nửa đêm, tức là 0 giờ, <b>không phải 24</b>.", "The train arrives exactly at midnight, which is hour 0, <b>not 24</b>."], { c: answer, w: d, lines: [0] });
    push(2, [`${s} % 24 = ${answer}`, `${s} % 24 = ${answer}`], wrap ? [`${s} = 24 + ${answer}. Phép chia lấy dư bỏ đi cả vòng 24 giờ, <b>không cần lệnh if</b>.`, `${s} = 24 + ${answer}. The remainder drops the full lap of 24 hours, <b>with no if needed</b>.`] : [`${s} nhỏ hơn 24 nên phép chia lấy dư giữ nguyên nó, <b>không cần lệnh if</b>.`, `${s} is below 24, so the remainder leaves it alone, <b>with no if needed</b>.`], { c: answer, w: d, fin: 1, sum: 1, lines: [1] });
    end([`Tàu tới lúc <b>${answer} giờ</b>.`, `The train arrives at hour <b>${answer}</b>.`], ["Một phép cộng, một phép chia lấy dư: <b>O(1)</b>.", "One addition and one remainder: <b>O(1)</b>."], ["Thứ gì <b>quay vòng</b> (giờ, thứ trong tuần, vòng tròn ghế) thì dùng <b>phép chia lấy dư</b>.", "For anything that <b>goes around</b> (hours, weekdays, seats in a circle) use <b>the remainder</b>."], { c: answer, w: d, fin: 1 });
    return { answer, steps, a, d, s };
  },

  draw(st, g, { a, d, s, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const ring = (k, list, f = () => "", o = {}) => { const n = list.length, R = o.R || 84, r = o.r || Math.min(18, Math.PI * R / n * .82), cy = y + R + r + 4, at = (i, q = R) => { const a = -Math.PI / 2 + (i + .5 * (o.half || 0)) * 2 * Math.PI / n; return [(o.x || W / 2) + Math.cos(a) * q, cy + Math.sin(a) * q]; }; list.forEach((v, i) => { const [a, b] = at(i); g.box(k + i, a, b, 2 * r, 2 * r, { t: v, size: Math.min(16, sizeOf([v], 2 * r - 6, 16)), bold: true, r, ...look(f(v, i)) }); }); y = cy + R + r + 8; return { at, cy, r, R }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const R = ring("h", Array.from({ length: 24 }, (_, i) => i), (v, i) => { const k = (i - a + 24) % 24, seen = k <= st.w; return i === st.c ? (st.fin ? "g2#" : "g1#") : i === a ? "g3#" : seen && st.w ? "g3" : "line"; }, { R: Math.min(132, W / 2 - 20), r: 14 });
    g.text("c1", W / 2, R.cy - 24, [`hẹn: ${a} giờ`, `due: hour ${a}`], { size: 15, bold: true, c: "g3" });
    g.text("c2", W / 2, R.cy, [`trễ: ${d} giờ`, `delay: ${d} h`], { size: 15, bold: true, c: "ink" });
    g.text("c3", W / 2, R.cy + 26, st.sum ? (st.fin ? `${s} % 24 = ${answer}` : `${a} + ${d} = ${s}`) : st.w && !st.done ? g.t(["đã đi: ", "moved: "]) + st.w : "", { size: 16, bold: true, c: st.bad ? "red" : st.fin ? "g2" : "g1" });
    y += 2;
    if (st.done) ans([`${answer} giờ`, `hour ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
