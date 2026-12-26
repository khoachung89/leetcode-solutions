const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2996, Smallest Missing Integer Greater Than Sequential Prefix Sum. Add up the longest run at the start that rises by exactly one, then walk up from that sum until a number is not in the array. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 5 to 8 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 4, 5, 1, 12, 14, 13]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3, 2, 5]] },
    ex1: { name: ["Đứt ngay từ đầu", "Broken at once"], input: [[5, 5, 6, 7]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const a = r(1, 4), k = r(1, 3), A = arr(k, (i) => a + i), s = A.reduce((p, v) => p + v, 0); A.push(...arr(r(3, 5), () => (r(0, 1) ? s + r(0, 3) : r(1, 9)))); return [A];
  },
  code: [
    "total = nums[0]",
    "i = 1",
    "while i < len(nums) and nums[i] == nums[i - 1] + 1:",
    "    total += nums[i]",
    "    i += 1",
    "present = set(nums)",
    "while total in present:",
    "    total += 1",
    "return total",
  ],

  record([A]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length; let p = 1; while (p < n && A[p] === A[p - 1] + 1) p++; const S = A.slice(0, p).reduce((a, v) => a + v, 0); let plain = S; while (A.includes(plain)) plain++; const sm = [...Array(60).keys()].find((x) => x && !A.includes(x)), pre = A.slice(0, p).join(" + ");
    push(0, ["Số nhỏ nhất còn thiếu, tính từ S", "The smallest missing number from S up"], ["S là tổng của <b>đoạn đầu tăng đúng 1 mỗi bước</b>. Tìm số nhỏ nhất ≥ S mà <b>không có</b> trong mảng.", "S is the sum of the <b>starting run that rises by exactly 1</b>. Find the smallest number ≥ S that is <b>not</b> in the array."], { i: -1, p: 0 });
    push(0, [`Đáp án: ${plain}`, `The answer: ${plain}`], [`Đoạn đầu là ${A.slice(0, p).join(", ")}, nên S = <b>${S}</b>. Số thiếu đầu tiên từ đó là <b>${plain}</b>.`, `The run is ${A.slice(0, p).join(", ")}, so S = <b>${S}</b>. The first missing number from there is <b>${plain}</b>.`], { i: -1, p });
    push(1, [`Trả về luôn ${S}?`, `Return ${S} right away?`], plain !== S ? [`Không được: ${S} <b>đang có trong mảng</b>. Phải đi tiếp lên trên.`, `No: ${S} <b>is in the array</b>. We have to keep going up.`] : [`Lần này đúng, nhưng nếu mảng có sẵn ${S} thì <b>phải đi tiếp lên</b>.`, `Right this time, but if ${S} were in the array we would <b>have to go up</b>.`], { i: -1, p, v: plain !== S ? S : undefined, bad: true });
    push(1, [sm < S ? `Cũng không phải ${sm}` : "Hai việc tách rời", sm < S ? `Not ${sm} either` : "Two separate jobs"], [(sm < S ? `${sm} thiếu thật, nhưng <b>nhỏ hơn S</b>. ` : "") + "Làm hai việc: tính S, rồi đi từ S lên, tra <b>tập hợp</b> cho nhanh.", (sm < S ? `${sm} is missing, but <b>below S</b>. ` : "") + "Do two jobs: work out S, then walk up from it, looking numbers up in a <b>set</b>."], { i: -1, p: 0 });
    push(2, [`Bắt đầu với ${A[0]}`, `Start with ${A[0]}`], ["Đoạn đầu luôn có ít nhất số đầu tiên.", "The run always holds at least the first number."], { i: 0, p: 1, t: A[0], lines: [0, 1] });
    let tot = A[0];
    for (let i = 1; i < p; i++) { tot += A[i]; push(2, [`${A[i]} = ${A[i - 1]} + 1: nối tiếp`, `${A[i]} = ${A[i - 1]} + 1: it continues`], [`Cộng vào, tổng là <b>${tot}</b>.`, `Add it, the sum is <b>${tot}</b>.`], { i, p: i + 1, t: tot, lines: [2, 3, 4] }); }
    push(2, p < n ? [`${A[p]} không phải ${A[p - 1] + 1}: dừng`, `${A[p]} is not ${A[p - 1] + 1}: stop`] : ["Hết mảng", "The array ends"], [p < n ? `Chuỗi đứt ở đây, phía sau không cộng nữa. S = <b>${S}</b>.` : `Cả mảng là một đoạn. S = <b>${S}</b>.`, p < n ? `The run breaks here and nothing after it is added. S = <b>${S}</b>.` : `The whole array is one run. S = <b>${S}</b>.`], { i: p < n ? p : -1, brk: true, p, t: S, lines: [2] });
    let t = S; const C = [];
    for (;;) { const has = A.includes(t); C.push(t); push(2, has ? [`${t} có trong mảng`, `${t} is in the array`] : [`${t} không có: xong`, `${t} is not there: done`], has ? ["Tăng thêm 1 rồi thử lại.", "Add 1 and try again."] : ["Mọi số từ S tới trước nó đều đã có.", t === S ? "The very first try is already missing." : "Every number from S up to it is taken."].map((s, k) => (k === 0 && t === S ? "Ngay số đầu tiên đã thiếu." : s)), { i: -1, p, C: [...C], v: t, has, lines: t === S ? (has ? [5, 6, 7] : [5, 6]) : has ? [6, 7] : [6] }); if (!has) break; t++; }
    const answer = t; if (answer !== plain) throw new Error("wrong number");
    end([`Số cần tìm là <b>${answer}</b>.`, `The number is <b>${answer}</b>.`], ["Đi lên tối đa n bước, vì mỗi bước gặp một số có trong mảng: <b>O(n)</b> thời gian và bộ nhớ.", "At most n steps up, since each one meets a number of the array: <b>O(n)</b> time and memory."], ["Hỏi đi hỏi lại “có trong mảng không?” thì dùng <b>tập hợp</b>. Đọc kỹ đề để biết <b>bắt đầu từ đâu</b>.", "Asking “is it in the array?” again and again? Use a <b>set</b>. And read closely <b>where to start</b>."], { i: -1, p, C: [...C], lines: [8] });
    return { answer, steps, A, S, pre };
  },

  draw(st, g, { A, S, pre, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 2;
    cells("a", A, (v, i) => (v === st.v ? (st.bad ? "red#" : "g1#") : i === st.i ? (st.brk ? "red" : "g2#") : i < st.p ? "g2" : "g0"), { idx: false, max: 48 });
    if (st.t !== undefined) note("s", st.brk ? `S = ${pre} = ${S}`.replace(/= (\d+) = \1$/, "= $1") : [`tổng = ${st.t}`, `sum = ${st.t}`], { size: 16, bold: true, c: "g2" });
    if (st.C) { y += 4; note("l", [`đi lên từ S = ${S}`, `going up from S = ${S}`], { size: 14 }); chips("c", st.C, (v) => (A.includes(v) ? (v === st.v ? "g1#" : "red~") : "g2#"), { size: 17, h: 36, min: 44 }); }
    if (st.C && st.C.length > 1) note("k", ["nét đứt: đã có trong mảng", "dashed: already in the array"], { size: 13.5 });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
