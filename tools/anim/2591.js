const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2591, Distribute Money to Maximum Children. Give every child 1 dollar first, then add 7 to as many children as possible. Only two leftovers cause trouble: money nobody may keep, and a last child who would end up with exactly 4. Viewers play, pause, step or scrub, switch language, change speed and try random amounts of money for 2 to 6 children.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [20, 3] },
    ex1: { name: ["Thừa tiền khi ai cũng có 8", "Money left when all have 8"], input: [17, 2] },
    ex2: { name: ["Không đủ mỗi em 1 đô", "Not even 1 each"], input: [2, 3] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const c = r(2, 6); return [r(Math.max(1, c - 1), c * 8 + 4), c];
  },
  code: [
    "if money < children: return -1",
    "money -= children",
    "count = min(money // 7, children)",
    "money -= count * 7",
    "if count == children and money > 0:",
    "    count -= 1",
    "elif count == children - 1 and money == 3:",
    "    count -= 1",
    "return count",
  ],

  record([M, C]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    let f = Array(M + 1).fill(-1); f[0] = 0;
    for (let c = 0; c < C; c++) { const h = Array(M + 1).fill(-1); for (let m = 0; m <= M; m++) if (f[m] >= 0) for (let v = 1; m + v <= M; v++) if (v !== 4) h[m + v] = Math.max(h[m + v], f[m] + (v === 8)); f = h; }
    const plain = f[M], S = []; let answer = -1, cnt = 0, left = 0, F = null;
    const q8 = Math.min(Math.floor(M / 8), C), rem = M - 8 * q8, oth = C - q8, d = (x) => `${x} dollar${es(x)}`, kid = (x) => (x === 1 ? "1 child" : x + " children");
    if (M >= C) {
      left = M - C; const P = Array(C).fill(1); S.push([["Phát trước mỗi em 1 đô", "First, 1 dollar for each child"], [`Điều kiện "ít nhất 1 đô" đã xong. Còn ${left} đô.`, `The "at least 1" rule is now met. ${d(left)} left.`], { P: [...P], left, lines: [0, 1] }]);
      cnt = Math.min(Math.floor(left / 7), C);
      if (C <= 8) for (let i = 0; i < cnt; i++) { P[i] = 8; left -= 7; S.push([[`Thêm 7 đô: em ${i + 1} có 8`, `Add 7: child ${i + 1} has 8`], [i + 1 === C ? `Em nào cũng có 8 đô rồi. Còn ${left} đô.` : left >= 7 ? `Còn ${left} đô, vẫn đủ 7 cho em tiếp theo.` : `Còn ${left} đô, không đủ 7 nữa.`, i + 1 === C ? `Every child has 8 now. ${d(left)} left.` : left >= 7 ? `${d(left)} left, enough for another 7.` : `${d(left)} left, less than 7.`], { P: [...P], left, now: i, lines: [2, 3] }]); }
      else { for (let i = 0; i < cnt; i++) P[i] = 8; left -= 7 * cnt; S.push([[`Thêm 7 đô cho ${cnt} em`, `Add 7 for ${kid(cnt)}`], [`Còn ${left} đô.`, `${d(left)} left.`], { P: [...P], left, lines: [2, 3] }]); }
      if (!cnt) S.push([["Không đủ 7 đô để thêm cho ai", "Not enough to add 7 for anyone"], ["Không em nào lên được 8 đô.", "No child can reach 8."], { P: [...P], left, lines: [2, 3] }]);
      answer = cnt; F = [...P];
      if (cnt === C && left > 0) { answer--; F[C - 1] = 8 + left; S.push([[`Thừa ${left} đô mà không được giữ lại`, `${d(left)} over, and none may be kept`], [`Phải phát hết tiền, nên một em nhận thêm và có ${8 + left}. Mất một em 8 đô.`, `All the money must go out, so one child gets it and has ${8 + left}. One child with 8 is lost.`], { P: [...F], left: 0, bad: C - 1, lines: [4, 5] }]); }
      else if (cnt === C - 1 && left === 3) {
        const T = [...P]; T[C - 1] = 4; S.push([["Em cuối nhận 1 + 3 = 4: bị cấm!", "The last child gets 1 + 3 = 4: forbidden!"], ["Chỉ còn một em chưa có 8, nên 3 đô thừa chỉ có thể vào tay em đó.", "Only one child is not at 8, so the 3 left over can only go there."], { P: T, left: 0, bad: C - 1, lines: [6] }]);
        answer--; F[C - 1] = 5; F[C - 2] = 7; S.push([["Chuyển 1 đô giữa hai em", "Move 1 dollar between two children"], ["8 và 4 thành <b>7 và 5</b>: hợp lệ, nhưng mất một em 8 đô.", "8 and 4 become <b>7 and 5</b>: allowed, but one child with 8 is lost."], { P: [...F], left: 0, now: C - 1, now2: C - 2, lines: [6, 7] }]);
      } else if (left === 0) S.push([["Vừa hết tiền", "The money is exactly gone"], ["Không thừa đồng nào, không phải sửa gì.", "Nothing is left over, so nothing needs fixing."], { P: [...F], left: 0, lines: [4, 6] }]);
      else if (left === 3) { F[C - 1] = 3; F[C - 2] = 2; S.push([["3 đô thừa: chia cho hai em", "3 left over: split between two"], ["Một em nhận hết thì có 4, bị cấm. Vẫn còn hai em chưa có 8, nên chia thành 2 và 3 đô.", "One child taking it all would have 4, which is forbidden. Two children are not at 8, so make them 2 and 3."], { P: [...F], left: 0, now: C - 1, now2: C - 2, lines: [4, 6] }]); }
      else { F[C - 1] = 1 + left; S.push([[`${left} đô thừa: đưa cho em cuối`, `${d(left)} left over: the last child takes ${left === 1 ? "it" : "them"}`], [`Em đó có ${1 + left}, không phải 4 cũng không phải 8. Hợp lệ.`, `That child has ${1 + left}, neither 4 nor 8. That is allowed.`], { P: [...F], left: 0, now: C - 1, lines: [4, 6] }]); }
      if (F.reduce((a, v) => a + v, 0) !== M || F.some((v) => v < 1 || v === 4) || F.filter((v) => v === 8).length !== answer) throw new Error("bad final split");
    }
    if (plain !== answer) throw new Error("recorded run differs from trying every split");
    const Z = Array(C).fill(0);
    push(0, [`Chia ${M} đô cho ${C} em`, `Share ${d(M)} among ${C} children`], ["Phải chia hết, em nào cũng có <b>ít nhất 1 đô</b>, không em nào có <b>đúng 4 đô</b>. Nhiều nhất mấy em có <b>đúng 8 đô</b>?", "All of it must go out, everyone gets <b>at least 1</b>, and nobody gets <b>exactly 4</b>. How many can get <b>exactly 8</b>?"], { P: Z, left: M });
    push(0, F ? [`Nhiều nhất ${answer} em có 8 đô`, `At most ${kid(answer)} can have 8`] : ["Không chia được: −1", "Impossible: −1"], F ? [`Một cách chia: ${F.slice(0, 12).join(" + ")}${C > 12 ? " + …" : ""} = ${M}.`, `One way to do it: ${F.slice(0, 12).join(" + ")}${C > 12 ? " + …" : ""} = ${M}.`] : [`Có ${C} em mà chỉ có ${M} đô.`, `There are ${C} children and only ${d(M)}.`], F ? { P: F, left: 0 } : { P: Z, left: M });
    const Q = Z.map((_, i) => (i < q8 ? 8 : 0));
    push(1, ["Cứ phát 8 đô tới khi hết?", "Just hand out 8s?"], !F ? [`${M} đô không đủ cho mỗi em 1 đô, nên chưa cần nghĩ tới số 8.`, `${d(M)} cannot even give everyone 1, so there is no point thinking about 8.`] : oth === 1 && rem === 4 ? [`${M} ÷ 8 được ${q8} em, còn 4 đô cho em cuối. Đúng <b>4 đô thì bị cấm</b>. Đáp án chỉ là ${answer}.`, `${M} ÷ 8 covers ${kid(q8)} and leaves 4 for the last one. Exactly <b>4 is forbidden</b>. The answer is only ${answer}.`] : oth === 0 && rem > 0 ? [`Được ${q8} em, nhưng còn thừa ${rem} đô. Phải <b>chia hết</b>, nên một em sẽ có hơn 8.`, `That covers ${kid(q8)} but leaves ${d(rem)}. It must <b>all go out</b>, so someone ends up with more than 8.`] : rem < oth ? [`Được ${q8} em, còn ${rem} đô cho ${oth} em. Có em sẽ <b>không có đồng nào</b>.`, `That covers ${kid(q8)} and leaves ${d(rem)} for ${kid(oth)}. Someone <b>gets nothing</b>.`] : ["Ở đây thì được. Nhưng có lúc các em sau không còn đồng nào, hoặc em cuối có đúng 4 đô.", "It works here. But sometimes the others get nothing, or the last child ends up with exactly 4."], F ? { P: Q.map((v, i) => (i === C - 1 && oth === 1 ? rem : v)), left: oth === 1 ? 0 : rem, bad: oth === 1 && rem === 4 ? C - 1 : -1 } : { P: Z, left: M });
    push(1, ["Phát 1 trước, rồi thêm 7", "Give 1 first, then add 7"], ["Mỗi em 1 đô trước thì không ai bị bỏ quên. Sau đó thêm <b>đúng 7 đô</b> là có một em 8 đô. Cuối cùng xem tiền thừa.", "With 1 each, nobody is forgotten. Then <b>exactly 7 more</b> makes a child with 8. At the end, look at what is left."], { P: Z, left: M });
    if (F) S.forEach((s) => push(2, ...s)); else push(2, [`${M} < ${C}: trả về −1`, `${M} < ${C}: return −1`], ["Không đủ tiền để mỗi em có 1 đô.", "There is not enough for 1 each."], { P: Z, left: M, lines: [0] });
    end(F ? [`Nhiều nhất <b>${answer}</b> em có đúng 8 đô.`, `At most <b>${kid(answer)}</b> can have exactly 8.`] : ["Không có cách chia hợp lệ: <b>−1</b>.", "No valid split exists: <b>−1</b>."], ["Vài phép tính, không thử từng cách chia: <b>O(1)</b>.", "A few calculations, with no splits to try: <b>O(1)</b>."], ["Phát phần <b>bắt buộc</b> trước rồi mới tham lam. Sau đó xét riêng <b>phần thừa</b>, vì lỗi thường nằm ở đó.", "Hand out the <b>required</b> part first, then be greedy. Then check the <b>leftover</b> on its own: that is where mistakes hide."], { P: F || Z, left: F ? 0 : M, lines: F ? [8] : [0] });
    return { answer, steps, C };
  },

  draw(st, g, { C, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    note("h", ["số đô của từng em", "dollars each child has"], { size: 13.5 });
    cells("k", st.P.map(String), (v, i) => (i === st.bad ? "red#" : v === "8" ? "g2#" : i === st.now || i === st.now2 ? "g1#" : v === "0" ? "line" : "g0"), { max: 58, h: 46, base: 1, size: 21 });
    g.box("lf", W / 2, y + 21, 170, 34, { t: [`chưa phát: ${st.left}`, `not given yet: ${st.left}`], size: 15.5, bold: true, c: st.left ? "g1" : "line", ink: "ink", fill: "tint", r: 8 }); y += 48;
    if (st.done) ans(String(answer).replace("-", "−"));
    g.text("floor", 0, y, "");
  },
};
