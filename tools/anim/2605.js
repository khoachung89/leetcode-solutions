const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2605, Form Smallest Number From Two Digit Arrays. A digit that is in both arrays is an answer on its own, and any one-digit number beats any two-digit one. Without a shared digit, join the two smallest digits with the smaller one in front. Viewers play, pause, step or scrub, switch language, change speed and try random pairs of digit arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 5, 2, 6], [3, 1, 7]] },
    ex1: { name: ["Không có chữ số chung", "No shared digit"], input: [[4, 1, 3], [5, 7]] },
    ex2: { name: ["Số nhỏ nằm ở mảng hai", "The smaller digit is in the second"], input: [[9], [2]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const pick = () => { const D = [1, 2, 3, 4, 5, 6, 7, 8, 9]; return arr(r(1, 4), () => D.splice(r(0, D.length - 1), 1)[0]); }; return [pick(), pick()];
  },
  code: [
    "common = set(nums1) & set(nums2)",
    "if common:",
    "    return min(common)",
    "a, b = min(nums1), min(nums2)",
    "return min(a, b) * 10 + max(a, b)",
  ],

  record([A, B]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const a = Math.min(...A), b = Math.min(...B), com = A.filter((x) => B.includes(x)).sort((x, y) => x - y), join = Math.min(a, b) * 10 + Math.max(a, b), answer = com.length ? com[0] : join, C = com[0];
    for (let v = 1; ; v++) { const D = [...String(v)].map(Number); if (D.some((d) => A.includes(d)) && D.some((d) => B.includes(d))) { if (v !== answer) throw new Error("recorded run differs from trying 1, 2, 3, ..."); break; } }
    push(0, ["Số nhỏ nhất có mặt ở cả hai mảng", "The smallest number touching both arrays"], ["Trong các chữ số của nó phải có ít nhất một chữ số của mảng 1 và ít nhất một chữ số của mảng 2.", "Its digits must include at least one digit from the first array and at least one from the second."]);
    push(0, [`Đáp án: ${answer}`, `The answer: ${answer}`], C ? [`Một mình chữ số ${C} đã có trong cả hai mảng.`, `The single digit ${C} is already in both arrays.`] : [`${Math.floor(join / 10)} và ${join % 10} đến từ hai mảng khác nhau.`, `${Math.floor(join / 10)} and ${join % 10} come from different arrays.`], { hit: C ? [C] : [a, b] });
    push(1, ["Cứ ghép hai chữ số nhỏ nhất?", "Just join the two smallest digits?"], C ? [a === b ? `Nhỏ nhất của hai mảng đều là ${a}. Ghép lại được ${a}${b}, trong khi chỉ cần <b>${C}</b>.` : `${a} và ${b} ghép lại được <b>${join}</b>. Nhưng ${C} nằm ở cả hai mảng, và ${C} nhỏ hơn ${join} nhiều.`, a === b ? `Both arrays have ${a} as their smallest. Joining gives ${a}${b}, while <b>${C}</b> alone is enough.` : `Joining ${a} and ${b} gives <b>${join}</b>. But ${C} is in both arrays, and ${C} is far below ${join}.`] : [`Ở đây được ${join}, đúng. Nhưng nếu hai mảng có <b>chữ số chung</b> thì cách này trả về số quá lớn.`, `Here it gives ${join}, which is right. But if the arrays <b>shared a digit</b>, it would return too large a number.`], { hit: [a, b], bad: C ? 1 : 0 });
    push(1, ["Hỏi về độ dài trước", "Ask about the length first"], ["Mọi số một chữ số đều nhỏ hơn mọi số hai chữ số. Nên trước hết xem <b>một chữ số</b> có đủ không, tức là có chữ số chung không.", "Every one-digit number is smaller than every two-digit one. So first see if <b>one digit</b> is enough, that is, if some digit is shared."]);
    for (let d = 1; d <= 9; d++) {
      const p = A.includes(d), q = B.includes(d); let e = d;
      if (!p && !q) while (e < 9 && !A.includes(e + 1) && !B.includes(e + 1)) e++;
      push(2, p && q ? [`${d} có ở cả hai mảng: dừng`, `${d} is in both arrays: stop`] : p || q ? [`${d} chỉ có ở mảng ${p ? 1 : 2}`, `${d} is only in array ${p ? 1 : 2}`] : e > d ? [`${d} ${e === d + 1 ? "và" : "tới"} ${e} không có ở đâu cả`, `${d} ${e === d + 1 ? "and" : "to"} ${e} are in neither array`] : [`${d} không có ở đâu cả`, `${d} is in neither array`], p && q ? ["Tìm từ nhỏ lên, nên đây là chữ số chung nhỏ nhất.", "Going upwards, so this is the smallest shared digit."] : e === 9 ? ["Hết chữ số, không có chữ số nào chung.", "That was the last digit: nothing is shared."] : ["Chưa phải chữ số chung, xem tiếp.", "Not shared, so go on."], { lo: d, hi: e, both: p && q, lines: p && q ? [0, 1, 2] : [0] });
      if (p && q) break; d = e;
    }
    if (!C) {
      push(2, ["Phải dùng hai chữ số", "Two digits are needed"], [`Lấy chữ số nhỏ nhất của mỗi mảng: <b>${a}</b> và <b>${b}</b>.`, `Take the smallest digit of each array: <b>${a}</b> and <b>${b}</b>.`], { hit: [a, b], lines: [3] });
      push(2, [`${Math.min(a, b)} đứng trước, ${Math.max(a, b)} đứng sau`, `${Math.min(a, b)} in front, ${Math.max(a, b)} behind`], [`Hàng chục nặng gấp 10 lần hàng đơn vị, nên để số nhỏ ở đó: ${join}, không phải ${Math.max(a, b)}${Math.min(a, b)}.`, `The tens place weighs 10 times the ones place, so the smaller digit goes there: ${join}, not ${Math.max(a, b)}${Math.min(a, b)}.`], { hit: [a, b], two: join, lines: [4] });
    }
    end([`Số nhỏ nhất là <b>${answer}</b>.`, `The smallest number is <b>${answer}</b>.`], ["Mỗi mảng chỉ duyệt một lần: <b>O(n + m)</b>.", "Each array is read once: <b>O(n + m)</b>."], ["Khi tìm số nhỏ nhất, so <b>độ dài</b> trước, rồi mới so từng chữ số từ trái sang.", "When looking for the smallest number, compare the <b>length</b> first, then the digits from the left."], { hit: C ? [C] : [a, b], two: C ? 0 : join, lines: C ? [2] : [4] });
    return { answer, steps, A, B };
  },

  draw(st, g, { A, B, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    note("h", ["Hai mảng xếp theo chữ số 1 đến 9", "The two arrays, laid out by digit 1 to 9"], { size: 13.5 });
    y += 2;
    const D = [1, 2, 3, 4, 5, 6, 7, 8, 9], side = [["mảng 1", "array 1"], ["mảng 2", "array 2"]];
    table("t", [A, B].map((L) => D.map((d) => (L.includes(d) ? String(d) : ""))), (v, i, j) => {
      const d = j + 1, on = st.lo && d >= st.lo && d <= st.hi, hit = st.hit && st.hit.includes(d);
      if (st.both && on) return "g2#";
      if (on) return v ? "g1#" : "line!";
      if (st.lo && d < st.lo) return v ? "soft-" : "line-";
      if (hit && v && (st.hit.length === 1 || st.hit[i] === d)) return st.bad ? "red" : "g2#";
      return v ? "g0" : "line-";
    }, { side, sw: 56, h: 38 });
    if (st.two) { y += 6; table("two", [[...String(st.two)]], () => "g2", { top: [["chục", "tens"], ["đơn vị", "ones"]], h: 38, max: 52 }); }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
