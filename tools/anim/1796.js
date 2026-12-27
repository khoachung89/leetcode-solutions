const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1796, Second Largest Digit in a String. Keep the two largest different digits while reading once: a new largest pushes the old one down, a digit equal to the largest is ignored, and anything between them becomes the second. Viewers play, pause, step or scrub, switch language, change speed and try random strings of 5 to 11 characters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["k3v7a7c5b7"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["dfa12321afd"] },
    ex1: { name: ["Chỉ có một chữ số", "Only one distinct digit"], input: ["abc1111"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(5, 11), () => (r(0, 2) ? r(0, 9) : "abcdehkmn"[r(0, 8)])).join("")];
  },
  code: [
    "first = second = -1",
    "for ch in s:",
    "    if ch.isdigit():",
    "        d = int(ch)",
    "        if d > first:",
    "            first, second = d, first",
    "        elif second < d < first:",
    "            second = d",
    "return second",
  ],

  record([s]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, S = []; let a = -1, b = -1;
    for (let i = 0; i < n; i++) { if (!/\d/.test(s[i])) continue; const d = +s[i], pa = a, pb = b; let k = "low"; if (d > a) { b = a; a = d; k = "top"; } else if (d === a) k = "same"; else if (d === b) k = "dup"; else if (d > b) { b = d; k = "mid"; } S.push({ i, d, a, b, pa, pb, k }); }
    const answer = b, D = (s.match(/\d/g) || []).map(Number).sort((x, y) => y - x), U = [...new Set(D)], plain = U.length > 1 ? U[1] : -1; if (answer !== plain) throw new Error("recorded run differs from sorting the distinct digits");
    const nv = D[1], sh = (x) => (x < 0 ? "−1" : String(x)), last = { a, b, upto: n }, shown = D.slice(0, 12).join(", ") + (D.length > 12 ? ", …" : "");
    push(0, ["Chữ số lớn thứ hai", "The second largest digit"], ["Chỉ xét chữ số, bỏ qua chữ cái, và chỉ tính các chữ số <b>khác nhau</b>. Không có số thứ hai thì trả về −1.", "Look only at digits, skip letters, and count only <b>different</b> digits. If there is no second one, return −1."]);
    push(0, [`Đáp án: ${sh(answer)}`, `The answer: ${sh(answer)}`], answer >= 0 ? [`Lớn nhất là ${a}, ngay sau đó là <b>${b}</b>.`, `The largest is ${a}, and the next one down is <b>${b}</b>.`] : a >= 0 ? [`Chỉ có duy nhất chữ số ${a}, không có số thứ hai.`, `The only digit is ${a}, so there is no second one.`] : ["Không có chữ số nào.", "There are no digits."], { ...last, show: 1 });
    push(1, ["Sắp xếp rồi lấy số thứ hai?", "Sort and take the second?"], nv === undefined ? ["Ở đây chưa đủ hai chữ số để lấy. Mà khi đủ cũng dễ sai: 9, 9, 8 có số đứng thứ hai là 9, trong khi đáp án là <b>8</b>.", "There are not even two digits to take here. And with enough of them it can still fail: in 9, 9, 8 the second is 9, while the answer is <b>8</b>."] : nv !== answer ? [`Xếp giảm dần được ${shown}. Số đứng thứ hai là <b>${nv}</b>, vẫn là số lớn nhất lặp lại. Đáp án phải là ${sh(answer)}: <b>sai</b>.`, `In falling order: ${shown}. The second one is <b>${nv}</b>, just the largest again. The answer must be ${sh(answer)}: <b>wrong</b>.`] : [`Xếp giảm dần được ${shown}, lấy ${nv} thì lần này trúng. Nhưng 9, 9, 8 sẽ cho ra 9 thay vì <b>8</b>, vì số lớn nhất lặp lại.`, `In falling order: ${shown}. Taking ${nv} is right this time. But 9, 9, 8 would give 9 instead of <b>8</b>, because the largest repeats.`], { sort: D.slice(0, 12) });
    push(1, ["Giữ hai chữ số khác nhau", "Keep two different digits"], ["Đọc một lần, nhớ số <b>lớn nhất</b> và <b>lớn nhì</b>. Có số lớn hơn cả thì số lớn nhất cũ lùi xuống thứ nhì. Bằng số lớn nhất thì <b>bỏ qua</b>.", "Read once, remember the <b>largest</b> and the <b>second</b>. A new largest pushes the old one down to second. A digit equal to the largest is <b>ignored</b>."]);
    push(2, ["Chưa có số nào: cả hai là −1", "Nothing yet: both are −1"], ["−1 nhỏ hơn mọi chữ số, và cũng là đáp án khi không có số thứ hai.", "−1 is below every digit, and it is also the answer when there is no second one."], { a: -1, b: -1, upto: 0, lines: [0] });
    S.forEach((q) => { const T = { top: [[`${q.d} > ${sh(q.pa)}: số lớn nhất mới`, `${q.d} > ${sh(q.pa)}: a new largest`], q.pa < 0 ? ["Đây là chữ số đầu tiên, chưa có số thứ nhì.", "This is the first digit, so there is no second yet."] : [`Số lớn nhất cũ là ${q.pa} lùi xuống <b>thứ nhì</b>.`, `The old largest, ${q.pa}, moves down to <b>second</b>.`], [1, 2, 3, 4, 5]], same: [[`${q.d} bằng số lớn nhất: bỏ qua`, `${q.d} equals the largest: ignore it`], [`Không phải chữ số mới, <b>không được</b> đẩy xuống thứ nhì. Thứ nhì vẫn là ${sh(q.b)}.`, `Not a new digit, so it must <b>not</b> become the second. The second stays ${sh(q.b)}.`], [1, 2, 3, 4, 6]], dup: [[`${q.d} bằng số thứ nhì: bỏ qua`, `${q.d} equals the second: ignore it`], ["Đã có rồi, không đổi gì.", "Already there, nothing changes."], [1, 2, 3, 4, 6]], mid: [[`${q.d} nằm giữa ${sh(q.pb)} và ${q.a}`, `${q.d} lies between ${sh(q.pb)} and ${q.a}`], [`Nhỏ hơn số lớn nhất, lớn hơn số thứ nhì: <b>${q.d}</b> thành số thứ nhì mới.`, `Below the largest and above the second: <b>${q.d}</b> becomes the new second.`], [1, 2, 3, 6, 7]], low: [[`${q.d} < ${q.b}: bỏ qua`, `${q.d} < ${q.b}: ignore it`], ["Nhỏ hơn cả hai số đang giữ.", "Below both of the digits we keep."], [1, 2, 3, 4, 6]] }[q.k]; push(2, T[0], T[1], { i: q.i, upto: q.i + 1, a: q.a, b: q.b, lines: T[2] }); });
    if (!S.length) push(2, ["Không gặp chữ số nào", "No digit turns up"], ["Cả hai vẫn là −1.", "Both stay −1."], { ...last, lines: [1, 2] });
    end([`Trả về số thứ nhì: <b>${sh(answer)}</b>.`, `Return the second: <b>${sh(answer)}</b>.`], ["Đọc chuỗi một lần: <b>O(n)</b>. Chỉ nhớ hai số, không cần sắp xếp.", "One reading of the string: <b>O(n)</b>. Two numbers are kept and nothing is sorted."], ["Cần hai giá trị lớn nhất thì giữ <b>hai biến</b>. Luôn hỏi: các giá trị <b>bằng nhau</b> có được tính hai lần không?", "For the two largest values keep <b>two variables</b>. Always ask: may <b>equal</b> values count twice?"], { ...last, lines: [8] });
    return { answer, steps, s };
  },

  draw(st, g, { s, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const isD = (c) => c >= "0" && c <= "9", sg = (x) => (x < 0 ? "−1" : String(x));
    cells("c", [...s], (v, i) => (!isD(v) ? "line-" : i === st.i ? "g1#" : st.upto !== undefined && i >= st.upto ? "line" : "g0"), { idx: false });
    if (st.sort) { note("sl", ["các chữ số xếp giảm dần, đỏ: số đứng thứ hai", "digits in falling order, red: the second one"], { size: 13 }); cells("o", st.sort.map(String), (v, i) => (i === 1 ? "red#" : "g0"), { idx: false, max: 40 }); }
    if (st.a !== undefined) {
      y += 4; note("dl", ["các chữ số đã gặp", "digits seen so far"], { size: 13 });
      const got = [...s.slice(0, st.upto)]; cells("d", [..."0123456789"], (v) => (+v === st.a ? "g3#" : +v === st.b ? "g2#" : got.includes(v) ? "g0" : "line-"), { idx: false, max: 40, h: 32 });
      y += 4; const w = Math.min(130, W / 2 - 12), at = y + 40;
      [[-1, "g3", ["lớn nhất", "largest"], st.a], [1, "g2", ["lớn nhì", "second"], st.b]].forEach(([k, c, nm, v]) => { g.text("nm" + k, W / 2 + k * (w / 2 + 5), y + 9, nm, { size: 14, c, bold: true }); g.box("vv" + k, W / 2 + k * (w / 2 + 5), at, w, 36, { t: sg(v), size: 20, bold: true, c, fill: "tint", r: 8, dash: v < 0 }); }); y += 66;
    }
    if (st.done || st.show) ans(sg(answer));
    g.text("floor", 0, y, "");
  },
};
