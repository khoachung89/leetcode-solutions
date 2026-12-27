const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2869, Minimum Operations to Collect Elements. Numbers can only be taken from the end, so walk backwards and tick off each different value from 1 to k until all of them are ticked. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 5 to 9 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 3, 1, 2, 6, 2, 1], 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 1, 5, 4, 2], 2] },
    ex1: { name: ["Số 1 nằm tận đầu", "The 1 is at the very front"], input: [[1, 2, 3, 4, 5], 1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(5, 9), k = r(1, 4), A = arr(n, (i) => (i < k ? i + 1 : r(1, n))); for (let i = n - 1; i > 0; i--) { const j = r(0, i); [A[i], A[j]] = [A[j], A[i]]; } return [A, k];
  },
  code: [
    "seen, ops = set(), 0",
    "for x in reversed(nums):",
    "    ops += 1",
    "    if x <= k:",
    "        seen.add(x)",
    "    if len(seen) == k:",
    "        return ops",
  ],

  record([A, k]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, need = Array.from({ length: k }, (_, i) => i + 1); let brute = 0; while (!need.every((v) => A.slice(n - brute).includes(v))) brute++;
    let c = 0, wr = 0; while (wr < n && c < k) { wr++; if (A[n - wr] <= k) c++; } const got = (t) => need.filter((v) => A.slice(n - t).includes(v)), miss = need.filter((v) => !got(wr).includes(v)), goal = k === 1 ? ["số 1", "the number 1"] : [`đủ các số từ 1 đến ${k}`, `all the numbers from 1 to ${k}`];
    push(0, [`Gom cho đủ ${k === 1 ? "số 1" : "các số 1 đến " + k}`, k === 1 ? "Collect the number 1" : `Collect every number from 1 to ${k}`], ["Mỗi thao tác chỉ được lấy đi <b>số cuối cùng</b> của mảng. Cần ít nhất mấy thao tác?", "Each operation may only take the <b>last number</b> of the array. How few operations are enough?"], { t: 0 });
    push(0, [`Đáp án: ${brute} thao tác`, `The answer: ${brute} operation${es(brute)}`], [`${brute} số cuối là đoạn ngắn nhất có ${goal[0]}.`, `The last ${brute === 1 ? "number is" : brute + " numbers are"} the shortest ending with ${goal[1]}.`], { t: brute, all: 1, got: need });
    push(1, [`Đếm đủ ${k} số nhỏ là dừng?`, `Stop after ${k} small number${es(k)}?`], miss.length ? [`Sau ${wr} thao tác đã có ${k} số không quá ${k}, nhưng có số <b>bị trùng</b>: vẫn thiếu ${miss.join(", ")}.`, `After ${wr} operations we hold ${k} numbers up to ${k}, but some are <b>repeats</b>: ${miss.join(", ")} ${miss.length === 1 ? "is" : "are"} still missing.`] : ["Ở đây không có số nhỏ nào bị trùng nên vẫn đúng. Có số trùng là <b>đếm nhầm</b>, vì cùng một số mà tính hai lần.", "Here no small number repeats, so it works. With repeats it <b>miscounts</b>, because one value is counted twice."], { t: wr, all: 1, got: got(wr), miss });
    push(1, ["Đánh dấu từng số khác nhau", "Tick off each different number"], ["Các số đã lấy luôn là một <b>đoạn cuối</b> của mảng. Lấy thêm thì chỉ có thêm chứ không mất, nên lần đầu tiên đủ chính là đáp án.", "What we have taken is always an <b>ending</b> of the array. Taking more never loses anything, so the first time we have them all is the answer."], { t: 0 });
    push(2, ["Chưa lấy số nào", "Nothing taken yet"], [`Còn thiếu ${k === 1 ? "số 1" : "cả " + k + " số"}. Đi từ cuối về đầu.`, `${k === 1 ? "The number 1 is" : (k === 2 ? "Both" : "All " + k) + " numbers are"} still missing. Walk from the end to the front.`], { t: 0, lines: [0] });
    const seen = new Set(); let answer = 0; for (let i = n - 1; i >= 0; i--) { const x = A[i]; answer++; const big = x > k, dup = seen.has(x); if (!big) seen.add(x); const left = need.filter((v) => !seen.has(v)), fin = !left.length; push(2, big ? [`Lấy ${x}: lớn hơn ${k}, không cần`, `Take ${x}: above ${k}, not needed`] : dup ? [`Lấy ${x}: đã có rồi`, `Take ${x}: we already have it`] : [`Lấy ${x}: đánh dấu`, `Take ${x}: tick it off`], fin ? [`Đã đủ sau <b>${answer} thao tác</b>. Dừng.`, `Everything is ticked after <b>${answer} operation${es(answer)}</b>. Stop.`] : big || dup ? ["Vẫn tốn <b>một thao tác</b>, vì phải lấy nó đi mới tới số phía trước.", "It still costs <b>one operation</b>, because it blocks the numbers before it."] : [`Còn thiếu ${left.join(", ")}.`, `Still missing: ${left.join(", ")}.`], { t: answer, got: [...seen], x: big || dup ? 0 : x, bad: big || dup, lines: fin ? [1, 2, 3, 4, 5, 6] : big ? [1, 2, 3] : [1, 2, 3, 4] }); if (fin) break; }
    if (answer !== brute) throw new Error("recorded run differs from trying each length");
    end([`<b>${answer}</b> thao tác.`, `<b>${answer}</b> operation${es(answer)}.`], ["Mỗi số xem một lần: <b>O(n)</b>. Tập hợp chứa nhiều nhất k số.", "Each number is looked at once: <b>O(n)</b>. The set holds at most k numbers."], ["Cần “đủ mọi loại”? Đếm bằng <b>tập hợp</b>, đừng đếm số lượng, vì phần tử có thể trùng.", "Need “one of every kind”? Count with a <b>set</b>, not a plain counter, because elements can repeat."], { t: answer, all: 1, got: need, lines: [6] });
    return { answer, steps, A, k, n };
  },

  draw(st, g, { A, k, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    note("la", ["mảng (lấy từ cuối)", "array (take from the end)"], { size: 13 });
    cells("a", A, (v, i) => { const tk = i >= n - st.t; if (!tk) return "g0"; if (st.miss) return v <= k ? (st.miss.length ? "red" : "g2") : "line-"; if (st.all) return "g2"; return i === n - st.t ? (st.bad ? "line!" : "g1#") : "line-"; }, { max: 46, h: 38, idx: false });
    y += 4; note("lb", [k === 1 ? "cần có" : `cần có 1 đến ${k}`, k === 1 ? "needed" : `needed: 1 to ${k}`], { size: 13 });
    const G = st.got || []; cells("n", Array.from({ length: k }, (_, i) => i + 1), (v) => (v === st.x ? "g1#" : G.includes(v) ? "g2#" : st.miss ? "red~" : "line~"), { max: 46, h: 38, idx: false });
    y += 2; note("op", [`số thao tác: ${st.t}`, `operations: ${st.t}`], { size: 16, bold: true, c: "ink" });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
