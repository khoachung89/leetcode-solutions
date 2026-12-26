const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3010, Divide an Array Into Subarrays With Minimum Cost I. The first part always starts at index 0, so nums[0] is always paid. The other two parts may start anywhere after it, so take the two smallest of the rest. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 4 to 7 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[8, 6, 3, 9, 2, 5]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3, 12]] },
    ex1: { name: ["Vừa đủ ba số", "Just three numbers"], input: [[5, 4, 3]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 7), () => r(1, 20))];
  },
  code: [
    "first = second = inf",
    "for v in nums[1:]:",
    "    if v < first:",
    "        first, second = v, first",
    "    elif v < second:",
    "        second = v",
    "return nums[0] + first + second",
  ],

  record([A]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length; let plain = Infinity; for (let i = 1; i < n; i++) for (let j = i + 1; j < n; j++) plain = Math.min(plain, A[0] + A[i] + A[j]);
    const ord = A.map((_, i) => i).sort((a, b) => A[a] - A[b] || a - b), sm3 = ord.slice(0, 3), s3 = sm3.reduce((a, i) => a + A[i], 0), pairs = (n - 1) * (n - 2) / 2;
    let F = [], a = -1, b = -1; for (let i = 1; i < n; i++) { const v = A[i], old = [a, b]; let t = 0; if (a < 0 || v < A[a]) { b = a; a = i; t = 1; } else if (b < 0 || v < A[b]) { b = i; t = 2; } F.push({ i, t, a, b, old }); }
    const answer = A[0] + A[a] + A[b], cut = [a, b].sort((p, q) => p - q); if (answer !== plain) throw new Error("wrong cost");
    const seg = [A.slice(0, cut[0]), A.slice(cut[0], cut[1]), A.slice(cut[1])].map((x) => `[${x.slice(0, 6).join(", ")}${x.length > 6 ? ", …" : ""}]`).join(" ");
    push(0, ["Cắt mảng thành ba đoạn", "Cut the array into three parts"], ["Giá mỗi đoạn là <b>số đứng đầu</b> đoạn đó. Tìm tổng giá nhỏ nhất.", "A part costs its <b>first number</b>. Find the smallest total."], { i: -1 });
    push(0, [`Đáp án: ${answer}`, `The answer: ${answer}`], [`Cắt thành ${seg}: ${A[0]} + ${A[cut[0]]} + ${A[cut[1]]} = <b>${answer}</b>.`, `Cut into ${seg}: ${A[0]} + ${A[cut[0]]} + ${A[cut[1]]} = <b>${answer}</b>.`], { i: -1, seg: cut });
    push(1, ["Lấy ba số nhỏ nhất?", "Take the three smallest numbers?"], s3 < answer ? [`${sm3.map((i) => A[i]).join(" + ")} = ${s3}, nhưng <b>không cắt được như vậy</b>: đoạn đầu luôn mở đầu bằng ${A[0]}.`, `${sm3.map((i) => A[i]).join(" + ")} = ${s3}, but <b>no cut gives that</b>: the first part always begins with ${A[0]}.`] : [`Lần này ra đúng ${s3}, vì ${A[0]} tình cờ nằm trong đó. <b>Không phải lúc nào cũng vậy</b>.`, `It gives ${s3}, right this time, because ${A[0]} happens to be among them. <b>That is not always so</b>.`], { i: -1, bad: sm3 });
    push(1, [`${A[0]} là bắt buộc, chọn thêm hai số`, `${A[0]} is forced; choose two more`], [`Hai đoạn sau bắt đầu ở <b>hai chỗ bất kỳ</b> phía sau. Khỏi thử cả ${pairs} cách cắt: lấy <b>hai số nhỏ nhất</b> còn lại.`, `The other two parts may start at <b>any two places</b> after it. No need to try ${pairs === 1 ? "every cut" : `all ${pairs} cuts`}: take the <b>two smallest</b> of the rest.`], { i: -1, z: true });
    push(2, ["Chưa có số nào: đều là ∞", "Nothing yet: both are ∞"], ["first là số nhỏ nhất, second là số nhỏ nhì.", "first holds the smallest, second the next smallest."], { i: -1, z: true, a: -1, b: -1, lines: [0] });
    F.forEach((q) => { const v = A[q.i], f0 = q.old[0] < 0 ? "∞" : A[q.old[0]], s0 = q.old[1] < 0 ? "∞" : A[q.old[1]]; push(2, q.t === 1 ? [`${v} < ${f0}: nhỏ nhất mới`, `${v} < ${f0}: a new smallest`] : q.t === 2 ? [`${v} < ${s0}: nhỏ nhì mới`, `${v} < ${s0}: a new second`] : [`${v}: bỏ qua`, `${v}: skip it`], q.t === 1 ? (f0 === "∞" ? ["Số đầu tiên xét tới, thành first luôn.", "It is the first one we look at, so it becomes first."] : [`first cũ (${f0}) <b>lùi xuống</b> làm second.`, `The old first (${f0}) <b>moves down</b> to second.`]) : q.t === 2 ? [`Không nhỏ hơn first (${f0}), nhưng nhỏ hơn second.`, `It is not below first (${f0}), but it is below second.`] : [`Không nhỏ hơn second (${s0}).`, `It is not below second (${s0}).`], { i: q.i, z: true, a: q.a, b: q.b, t: q.t, lines: q.t === 1 ? [1, 2, 3] : q.t === 2 ? [1, 4, 5] : [1, 4] }); });
    end([`${A[0]} + ${A[a]} + ${A[b]} = <b>${answer}</b>.`, `${A[0]} + ${A[a]} + ${A[b]} = <b>${answer}</b>.`], ["Một lượt quét, không cần sắp xếp: <b>O(n)</b> thời gian, <b>O(1)</b> bộ nhớ.", "One pass and no sorting: <b>O(n)</b> time, <b>O(1)</b> memory."], ["Hỏi: phần nào <b>bắt buộc</b>, phần nào <b>tự do chọn</b>? Tách ra rồi bài chỉ còn là tìm hai số nhỏ nhất.", "Ask what is <b>forced</b> and what is <b>free</b>. Split them and only “find the two smallest” is left."], { i: -1, seg: cut, lines: [6] });
    return { answer, steps, A, n };
  },

  draw(st, g, { A, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 2;
    const R = cells("a", A, (v, i) => (st.seg ? (i === 0 || st.seg.includes(i) ? "g2#" : "g0") : st.bad ? (st.bad.includes(i) ? "red#" : "g0") : st.z && !i ? "g2#" : i === st.i ? "g1#" : i === st.a || i === st.b ? "g2" : "g0"), { max: 50 });
    if (st.seg) { const S = [0, ...st.seg, n]; for (let k = 0; k < 3; k++) { const a = R.X(S[k]) - R.c / 2 + 3, b = R.X(S[k + 1] - 1) + R.c / 2 - 3; g.box("sg" + k, (a + b) / 2, y + 13, b - a, 24, { t: b - a > 64 ? g.t([`đoạn ${k + 1}`, `part ${k + 1}`]) : String(k + 1), size: 13.5, bold: true, r: 5, c: "g0", ink: "ink", fill: "tint" }); } y += 34; }
    if (st.a !== undefined) { const v = (i) => (i < 0 ? "∞" : A[i]); chips("f", [`first = ${v(st.a)}`, `second = ${v(st.b)}`], (_, i) => (st.t === 1 || (st.t === 2 && i) ? "g2#" : "g2"), { size: 16, h: 34, min: 110 }); }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
