const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2544, Alternating Digit Sum. The remainder by 10 gives digits from the right, but the plus sign is fixed to the leftmost digit. Alternate from the right anyway, and flip the whole sum at the end if the leftmost digit got a minus. Viewers play, pause, step or scrub, switch language, change speed and try random numbers of 1 to 7 digits.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [4382] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [521] },
    ex1: { name: ["Tổng ra số âm", "A negative sum"], input: [27] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const k = r(1, 7); return [r(10 ** (k - 1), 10 ** k - 1)];
  },
  code: [
    "total, sign = 0, 1",
    "while n:",
    "    total += sign * (n % 10)",
    "    sign = -sign",
    "    n //= 10",
    "return -total if sign == 1 else total",
  ],

  record([N]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const D = String(N).split("").map(Number), k = D.length, m = (v) => String(v).replace("-", "−");
    const plus = D.map((_, i) => (i % 2 ? -1 : 1)), plain = D.reduce((a, d, i) => a + plus[i] * d, 0), guess = D.map((_, i) => ((k - 1 - i) % 2 ? -1 : 1));
    const show = (sg) => D.map((d, i) => (i ? (sg[i] > 0 ? " + " : " − ") : sg[i] > 0 ? "" : "−") + d).join("");
    const wrong = D.reduce((a, d, i) => a + guess[i] * d, 0);
    push(0, ["Dấu cộng, trừ xen kẽ", "Alternating plus and minus"], ["Chữ số <b>ngoài cùng bên trái</b> mang dấu cộng, chữ số kế tiếp mang dấu trừ, rồi cứ thế.", "The <b>leftmost</b> digit gets a plus, the next one a minus, and so on."], {});
    push(0, [`Tổng là ${m(plain)}`, `The sum is ${m(plain)}`], [`${show(plus)} = <b>${m(plain)}</b>.`, `${show(plus)} = <b>${m(plain)}</b>.`], { sg: plus });
    push(1, ["n % 10 lại đọc từ bên phải", "But n % 10 reads from the right"], ["Lấy số dư cho 10 thì gặp chữ số <b>cuối</b> trước, còn dấu lại tính từ chữ số <b>đầu</b>.", "The remainder by 10 gives the <b>last</b> digit first, while the signs are counted from the <b>first</b> digit."], { i: k - 1 });
    push(1, k % 2 ? ["Bắt đầu bằng dấu cộng từ bên phải?", "Start with a plus on the right?"] : [`Cộng, trừ từ phải: ra ${m(wrong)}, sai`, `Plus, minus from the right: ${m(wrong)}, wrong`], k % 2 ? [`Số này có ${k} chữ số, là số lẻ, nên may mắn đúng. Có <b>chẵn</b> chữ số thì mọi dấu đều ngược.`, `This number has ${k} digit${es(k)}, an odd count, so it happens to work. With an <b>even</b> count every sign is reversed.`] : [`Có ${k} chữ số, là số chẵn, nên <b>mọi dấu đều ngược</b>. Đúng phải là ${m(plain)}.`, `There are ${k} digits, an even count, so <b>every sign is reversed</b>. It should be ${m(plain)}.`], { sg: guess, bad: k % 2 === 0 });
    push(2, ["Cứ làm từ phải, sai thì đổi dấu cả tổng", "Go from the right, flip the sum if needed"], ["Dấu chỉ có thể đúng hết hoặc <b>ngược hết</b>, nên cuối cùng đổi dấu một lần là đủ.", "The signs are either all right or <b>all reversed</b>, so one flip at the end is enough."], { sg: D.map(() => 0), tot: 0, lines: [0] });
    let t = 0, sign = 1; const sg = D.map(() => 0);
    for (let i = k - 1; i >= 0; i--) { const was = t; t += sign * D[i]; sg[i] = sign; push(2, [`${sign > 0 ? "Cộng" : "Trừ"} ${D[i]}: tổng ${m(t)}`, `${sign > 0 ? "Add" : "Subtract"} ${D[i]}: total ${m(t)}`], [`${m(was)} ${sign > 0 ? "+" : "−"} ${D[i]} = ${m(t)}. ` + (i ? "Đổi dấu cho chữ số tiếp theo." : "Đã hết chữ số."), `${m(was)} ${sign > 0 ? "+" : "−"} ${D[i]} = ${m(t)}. ` + (i ? "Switch the sign for the next digit." : "No digits are left.")], { sg: [...sg], i, tot: t, lines: [1, 2, 3, 4] }); sign = -sign; }
    const flip = sign === 1, before = t; if (flip) t = -t; const answer = t + 0 === 0 ? 0 : t;
    if (answer !== plain) throw new Error("recorded run differs from the left to right sum");
    push(2, flip ? [`Chữ số đầu bị trừ: đổi ${m(before)} thành ${m(answer)}`, `The first digit was subtracted: ${m(before)} becomes ${m(answer)}`] : ["Chữ số đầu đã mang dấu cộng: giữ nguyên", "The first digit has a plus: keep the sum"], flip ? [`${D[0]} đáng lẽ mang dấu cộng, nên <b>đổi dấu cả tổng</b>.`, `${D[0]} should have a plus, so <b>flip the whole sum</b>.`] : [`Mọi dấu đều đúng, tổng là ${m(answer)}.`, `Every sign is right, the sum is ${m(answer)}.`], { sg: plus, tot: answer, flip, lines: [5] });
    end([`${show(plus)} = <b>${m(answer)}</b>.`, `${show(plus)} = <b>${m(answer)}</b>.`], ["Mỗi chữ số một lần: <b>O(log n)</b> thời gian, O(1) bộ nhớ, không tạo chuỗi.", "Each digit once: <b>O(log n)</b> time, O(1) memory, no string needed."], ["Phải đọc ngược chiều với luật? Cứ đọc, rồi <b>sửa một lần ở cuối</b>.", "Forced to read against the rule? Read anyway, then <b>correct once at the end</b>."], { sg: plus });
    return { answer, steps, D };
  },

  draw(st, g, { D, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const m = (v) => String(v).replace("-", "−"), top = y + 20; y += 38;
    const C = cells("d", D, (v, i) => (st.done ? "g2" : i === st.i ? "g1#" : st.bad ? "red" : st.sg && st.sg[i] ? "g0" : "line"), { idx: false, max: 56, h: 44, size: 22 });
    if (st.sg) D.forEach((_, i) => { if (st.sg[i]) g.text("s" + i, C.X(i), top, st.sg[i] > 0 ? "+" : "−", { size: 22, bold: true, c: st.bad ? "red" : st.flip ? "g1" : "ink" }); });
    if (st.tot !== undefined) note("t", [`tổng: ${m(st.tot)}`, `total: ${m(st.tot)}`], { size: 17, bold: true, c: "ink" });
    if (st.bad) note("bd", ["mọi dấu đều ngược", "every sign is reversed"], { size: 14, c: "red", bold: true });
    if (st.done) ans(m(answer));
    g.text("floor", 0, y, "");
  },
};
