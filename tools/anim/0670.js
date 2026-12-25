const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 670, Maximum Swap. The leftmost digit counts most. So find the first digit that has something larger to its right, and trade it with the largest such digit, taking its last copy. Viewers play, pause, step or scrub, switch language, change speed and try random numbers of up to eight digits.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [98368] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [2736] },
    ex1: { name: ["Chữ số lớn nhất lặp lại", "The largest digit repeats"], input: [1993] },
    ex2: { name: ["Đã lớn nhất rồi", "Already the largest"], input: [9973] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(0, 2) ? r(10, 99999) : r(0, 10 ** r(1, 8))];
  },
  code: [
    ["cuối[d] = vị trí cuối cùng của chữ số d", "last[d] = last position of digit d"],
    ["với i từ trái sang phải:", "for i from left to right:"],
    ["    với d từ 9 xuống tới chữ số thứ i cộng 1:", "    for d from 9 down to digit i plus 1:"],
    ["        cuối[d] > i:     đổi chỗ i với cuối[d],     trả về", "        last[d] > i:     swap i with last[d],     return"],
    ["trả về số ban đầu", "return the number as it is"],
  ],

  record([x]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const D = [...String(x)].map(Number), n = D.length, L = {}; D.forEach((d, i) => { L[d] = i; }); let at = -1, to = -1; const S = []; for (let i = 0; i < n && at < 0; i++) { let f = -1; for (let d = 9; d > D[i]; d--) if ((L[d] ?? -1) > i) { f = L[d]; break; } S.push({ i, f }); if (f >= 0) { at = i; to = f; } } const sw = (a, b) => { const E = [...D]; [E[a], E[b]] = [E[b], E[a]]; return +E.join(""); }, answer = at < 0 ? x : sw(at, to), mx = Math.max(...D), fm = D.indexOf(mx), nv = sw(0, fm), ff = at >= 0 ? D.findIndex((d, i) => i > at && d === D[to]) : -1, pr = n * (n - 1) / 2;
    push(0, ["Đổi chỗ hai chữ số để được số lớn nhất", "Swap two digits for the largest number"], [`Được đổi chỗ <b>nhiều nhất một lần</b> hai chữ số của ${x}. Số lớn nhất có thể là bao nhiêu?`, `You may swap two digits of ${x} <b>at most once</b>. What is the largest number you can get?`], { a: -1 });
    push(0, at < 0 ? ["Để nguyên là lớn nhất", "Leaving it is best"] : [`Được ${answer}`, `We get ${answer}`], at < 0 ? ["Không cách đổi nào làm số lớn hơn.", "No swap makes it larger."] : [`Đổi ${D[at]} với ${D[to]}.`, `Swap ${D[at]} with ${D[to]}.`], { a: at, b: to, sw: at >= 0 ? 1 : 0 });
    push(1, ff >= 0 && ff !== to ? [`Đổi với chữ số ${D[to]} đầu tiên?`, `Swap with the first ${D[to]}?`] : nv !== answer || at < 0 ? ["Đưa chữ số lớn nhất lên đầu?", "Bring the largest digit to the front?"] : ["Thử mọi cặp?", "Try every pair?"], ff >= 0 && ff !== to ? [`Ra <b>${sw(at, ff)}</b>, nhỏ hơn ${answer}. Chữ số nhỏ bị đẩy về sau nên nằm <b>càng xa bên phải càng tốt</b>.`, `That gives <b>${sw(at, ff)}</b>, less than ${answer}. The small digit goes back, so it should land <b>as far right as possible</b>.`] : nv !== answer || at < 0 ? [`Chữ số lớn nhất ${mx} ${fm === 0 ? "đã đứng đầu rồi, đổi nó với chính nó thì được gì" : "không phải lúc nào cũng cần lên đầu"}. Còn thử hết ${num(pr)} cặp thì được, nhưng không cần.`, `The largest digit ${mx} ${fm === 0 ? "is already in front, so that changes nothing" : "need not always go to the front"}. Trying all ${numE(pr)} pair${es(pr)} works but is not needed.`] : [`Có ${num(pr)} cặp. Làm được, nhưng nhìn kỹ thì chỉ cần <b>một lượt đọc</b>.`, `There are ${numE(pr)} pair${es(pr)}. It works, but a closer look needs only <b>one pass</b>.`], ff >= 0 && ff !== to ? { a: at, b: ff, sw: 1, bad: 1 } : { a: -1 });
    push(2, ["Sửa chỗ càng bên trái càng lợi", "Improve as far left as possible"], ["Chữ số bên trái quan trọng nhất. Tìm chữ số <b>đầu tiên</b> mà bên phải nó còn chữ số lớn hơn. Muốn hỏi nhanh, ghi sẵn <b>vị trí cuối cùng</b> của mỗi chữ số.", "The leftmost digit counts most. Find the <b>first</b> digit with something larger to its right. To ask quickly, note the <b>last position</b> of every digit."], { a: -1, ls: 1, lines: [0] });
    S.forEach((t) => push(2, t.f < 0 ? [`Chữ số ${D[t.i]}: giữ nguyên`, `Digit ${D[t.i]}: keep it`] : [`Chữ số ${D[t.i]}: đổi với ${D[t.f]}`, `Digit ${D[t.i]}: swap with ${D[t.f]}`], t.f < 0 ? [t.i === n - 1 ? "Bên phải không còn chữ số nào." : `Bên phải không có chữ số nào lớn hơn ${D[t.i]}.`, t.i === n - 1 ? "Nothing is to its right." : `Nothing larger than ${D[t.i]} is to its right.`] : [`Lớn nhất ở bên phải là <b>${D[t.f]}</b>, lần cuối ở vị trí ${t.f}.`, `The largest to its right is <b>${D[t.f]}</b>, last seen at position ${t.f}.`], { a: t.i, b: t.f, ls: 1, rg: 1, lines: t.f < 0 ? [1, 2] : [1, 2, 3] }));
    if (at >= 0) push(2, [`Đổi chỗ: ${answer}`, `Swapped: ${answer}`], ["Các chữ số trước đó không cải thiện được nữa, nên đây là số lớn nhất.", "Nothing before this place could be improved, so this is the largest."], { a: at, b: to, sw: 1, ls: 1, lines: [3] }); else push(2, ["Các chữ số đã giảm dần", "The digits already go down"], ["Không chỗ nào cần sửa.", "Nothing needs to be improved."], { a: -1, ls: 1, lines: [4] });
    end([`Số lớn nhất: <b>${answer}</b>.`, `The largest: <b>${answer}</b>.`], ["Mỗi chữ số thử nhiều nhất 9 giá trị: <b>O(số chữ số)</b>.", "At most 9 tries per digit: <b>O(number of digits)</b>."], ["Muốn số lớn nhất: sửa chỗ <b>trái nhất</b>, lấy chữ số <b>lớn nhất</b>, bản <b>cuối cùng</b>.", "For the largest number: fix the <b>leftmost</b> place, take the <b>largest</b> digit, its <b>last</b> copy."], { a: at, b: to, sw: at >= 0 ? 1 : 0 });
    return { answer, steps, D, n, L: Object.entries(L).map(([a, b]) => [+a, b]).reverse(), answer };
  },

  draw(st, g, { D, n, L, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const cw = Math.min(48, (W - 20) / n), x0 = (W - n * cw) / 2, X = (i) => x0 + (i + 0.5) * cw, t0 = y + 66, r = Math.min(40, cw - 4), swp = st.sw && st.b >= 0, P = (i) => (swp && i === st.a ? st.b : swp && i === st.b ? st.a : i); D.forEach((d, i) => { const a = i === st.a, b = i === st.b && st.b >= 0, big = st.rg && i > st.a && d > D[st.a]; g.box("d" + i, X(P(i)), t0, r, r + 4, { t: String(d), size: Math.min(22, r * 0.62), bold: true, r: 7, c: a ? "g1" : b ? (st.bad ? "red" : "g2") : big ? "g2" : st.rg && i < st.a ? "soft" : "g0", fill: a || b ? "solid" : "tint", on: a || b }); g.text("i" + i, X(i), t0 + r / 2 + 14, String(i), { size: 12, c: "soft" }); }); if (st.b >= 0) { const a = Math.min(st.a, st.b), b = Math.max(st.a, st.b); g.line("ar", X(a), t0 - r / 2 - 6, X(b), t0 - r / 2 - 6, { c: st.bad ? "red" : "g2", w: 2.6, bend: Math.min(34, 14 + (b - a) * 5), arrow: true, layer: 0 }); } y = t0 + r / 2 + 32; if (st.ls) { note("ln", ["vị trí cuối cùng của mỗi chữ số", "last position of every digit"], { size: 12.5, c: "soft" }); chips("ls", L.map(([d, p]) => `${d}: ${p}`), (v, i) => (st.rg && L[i][1] > st.a && L[i][0] > D[st.a] ? (L[i][1] === st.b ? "g2!" : "g2") : "line"), { size: 14, h: 28 }); }
    if (st.done) ans([String(answer), String(answer)]);
    g.text("floor", 0, y, "");
  },
};
