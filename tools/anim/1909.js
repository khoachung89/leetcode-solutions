const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1909, Remove One Element to Make the Array Strictly Increasing. Walk along and remember the last kept number. At the first break, drop the earlier number if the later one still fits, otherwise drop the later one. A second break means no. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 3 to 8 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 10, 5, 7]] },
    ex1: { name: ["Xóa số đứng sau", "Drop the later number"], input: [[4, 6, 2, 7]] },
    ex2: { name: ["Gãy hai lần", "Two breaks"], input: [[2, 3, 1, 2]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(3, 8), a = []; let v = r(1, 3); for (let i = 0; i < n; i++) { a.push(v); v += r(1, 3); } a[r(0, n - 1)] = r(1, 16); if (r(0, 2) === 0) a[r(0, n - 1)] = r(1, 16); return [a];
  },
  code: [
    "removed, prev = False, nums[0]",
    "for i in range(1, len(nums)):",
    "    if nums[i] > prev:",
    "        prev = nums[i]",
    "    elif removed:",
    "        return False",
    "    else:",
    "        removed = True",
    "        if i == 1 or nums[i] > nums[i-2]:",
    "            prev = nums[i]",
    "return True",
  ],

  record([A]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, brk = (B) => B.findIndex((v, i) => i > 0 && v <= B[i - 1]), plain = A.some((_, k) => brk(A.filter((_, i) => i !== k)) < 0);
    let del = -1, last = 0, answer = true, bad = -1; const S = [];
    for (let i = 1; i < n; i++) { const p = A[last]; if (A[i] > p) { last = i; S.push({ i, k: 0, p, last, del }); } else if (del >= 0) { answer = false; bad = i; S.push({ i, k: 1, p, last, del }); break; } else if (i === 1 || A[i] > A[i - 2]) { del = i - 1; last = i; S.push({ i, k: 2, p, last, del }); } else { del = i; S.push({ i, k: 3, p, last, del }); } }
    if (answer !== plain) throw new Error("recorded run differs from trying every deletion");
    const f = brk(A), o = { i: -1, del: -1, bad: -1, last: -1 }, rest = A.filter((_, i) => i !== f), r2 = f < 0 ? -1 : brk(rest), r2o = r2 < 0 ? -1 : r2 >= f ? r2 + 1 : r2;
    push(0, ["Xóa đúng một số", "Delete exactly one number"], ["Phần còn lại có <b>tăng ngặt</b> không, tức là số sau luôn lớn hơn số trước?", "Can what remains be <b>strictly increasing</b>, each number larger than the one before?"], o);
    push(0, answer ? ["Làm được", "It can be done"] : ["Không làm được", "It cannot be done"], answer ? (del < 0 ? ["Mảng đã tăng ngặt sẵn, xóa số cuối là xong.", "The array already increases; deleting the last number is fine."] : [`Xóa <b>${A[del]}</b>, còn lại ${A.filter((_, i) => i !== del).join(", ")}.`, `Delete <b>${A[del]}</b>, leaving ${A.filter((_, i) => i !== del).join(", ")}.`]) : ["Xóa số nào thì phần còn lại cũng vẫn có chỗ không tăng.", "Whichever number goes, the rest still fails to increase somewhere."], { ...o, del: answer ? del : -1, good: answer });
    push(1, ["Cứ xóa số đứng sau chỗ gãy?", "Always delete the later number?"], f < 0 ? ["Mảng này không có chỗ gãy nào. Thường thì phải chọn <b>một trong hai số</b> ở chỗ gãy, và chọn sai là hỏng.", "This array has no break. Usually <b>one of the two numbers</b> at a break must go, and the wrong pick fails."] : r2 < 0 ? [`Chỗ gãy: ${A[f]} đứng sau ${A[f - 1]}. Ở đây xóa ${A[f]} là được, nhưng với 1, 10, 5, 7 thì xóa 5 lại hỏng.`, `The break: ${A[f]} comes after ${A[f - 1]}. Deleting ${A[f]} works here, but in 1, 10, 5, 7 deleting 5 fails.`] : [`Chỗ gãy: ${A[f]} đứng sau ${A[f - 1]}. Xóa ${A[f]} thì vẫn còn <b>${rest[r2]} đứng sau ${rest[r2 - 1]}</b>.`, `The break: ${A[f]} comes after ${A[f - 1]}. Delete ${A[f]} and <b>${rest[r2]} still comes after ${rest[r2 - 1]}</b>.`], { ...o, del: f, bad: r2o });
    push(1, ["Giữ lại số nhỏ hơn thì tốt hơn", "Keeping the smaller one is better"], ["Ở chỗ gãy, nên xóa số <b>đứng trước</b> (số lớn hơn), miễn là số đứng sau vẫn lớn hơn số trước đó nữa. Không được thì mới xóa số sau.", "At a break, prefer deleting the <b>earlier</b> (larger) number, as long as the later one still beats the number before that. Otherwise delete the later one."], o);
    push(2, [`Bắt đầu: giữ ${A[0]}`, `Start: keep ${A[0]}`], ["Nhớ <b>số cuối đang giữ</b>, rồi xem từng số tiếp theo. Chưa xóa số nào.", "Remember the <b>last number kept</b> and look at each next one. Nothing is deleted yet."], { ...o, i: 0, last: 0, run: 1, lines: [0] });
    S.forEach((q) => { const x = A[q.i], pp = A[q.i - 2];
    push(2, q.k === 0 ? [`${x} > ${q.p}: giữ`, `${x} > ${q.p}: keep it`] : q.k === 1 ? [`${x} ≤ ${q.p}: gãy lần nữa`, `${x} ≤ ${q.p}: another break`] : q.k === 2 ? [`${x} ≤ ${q.p}: gãy, xóa ${q.p}`, `${x} ≤ ${q.p}: a break, delete ${q.p}`] : [`${x} ≤ ${q.p}: gãy, xóa ${x}`, `${x} ≤ ${q.p}: a break, delete ${x}`],
    q.k === 0 ? [`Số cuối đang giữ giờ là <b>${x}</b>.`, `The last number kept is now <b>${x}</b>.`] : q.k === 1 ? [`Đã dùng hết lượt xóa, nên câu trả lời là <b>không</b>.`, `The one deletion is used up, so the answer is <b>no</b>.`] : q.k === 2 ? (q.i === 1 ? ["Phía trước không còn số nào, nên xóa số đứng trước là an toàn.", "Nothing comes before it, so deleting the earlier number is safe."] : [`${x} > ${pp} nên ${x} đứng ngay sau ${pp} được. Số cuối đang giữ là <b>${x}</b>.`, `${x} > ${pp}, so ${x} can follow ${pp}. The last number kept is <b>${x}</b>.`]) : [`${x} ≤ ${pp} nên có xóa ${q.p} cũng vẫn gãy. Số cuối đang giữ vẫn là <b>${q.p}</b>.`, `${x} ≤ ${pp}, so deleting ${q.p} would not help. The last number kept is still <b>${q.p}</b>.`],
    { i: q.i, del: q.del, last: q.last, bad: q.k === 1 ? q.i : -1, run: 1, lines: q.k === 0 ? [1, 2, 3] : q.k === 1 ? [4, 5] : q.k === 2 ? [6, 7, 8, 9] : [6, 7, 8] }); });
    end(answer ? (del < 0 ? ["<b>true</b>: không có chỗ gãy nào, xóa số cuối là được.", "<b>true</b>: there is no break, so delete the last number."] : [`<b>true</b>: xóa ${A[del]} là phần còn lại tăng ngặt.`, `<b>true</b>: with ${A[del]} deleted, the rest strictly increases.`]) : ["<b>false</b>: một lần xóa không sửa nổi.", "<b>false</b>: one deletion cannot fix it."], ["Mỗi số xem một lần: <b>O(n)</b>. Thử xóa từng số rồi kiểm tra lại thì tốn <b>O(n²)</b>.", "Each number is seen once: <b>O(n)</b>. Trying every deletion and rechecking takes <b>O(n²)</b>."], ["Phải bỏ một trong hai? <b>Giữ số cuối nhỏ nhất có thể</b> để các số sau dễ nối tiếp. Bài 665 cùng ý này.", "One of two must go? <b>Keep the last number as small as possible</b> so later ones fit. Problem 665 uses the same idea."], { ...o, del, bad, good: answer, lines: answer ? [10] : [5] });
    return { answer, steps, A };
  },

  draw(st, g, { A, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const bars = (k, list, H, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, most = Math.max(1, o.top || 0, ...list), base = y + H + 2, size = sizeOf(list, c - 4, 16); list.forEach((v, i) => { const h = Math.max(3, v / most * H); g.box(k + i, X(i), base - h / 2, c - (c > 24 ? 8 : 3), h, { r: 3, ...look(f(v, i)) }); g.text(k + "v" + i, X(i), base + 13, v, { size, bold: true, c: "ink" }); if (o.idx) g.text(k + "i" + i, X(i), base + 30, i, { size: 12.5 }); }); y = base + (o.idx ? 42 : 26); return { X, c, base, Y: (v) => base - v / most * H }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 4;
    bars("b", A, 120, (v, i) => (i === st.del ? "red~" : i === st.bad ? "red#" : st.good ? "g2" : i === st.i ? "g1#" : st.run && i > st.i ? "soft" : "g0"), { max: 58 });
    if (st.run) note("n", [`số cuối đang giữ: ${A[st.last]}`, `last number kept: ${A[st.last]}`], { size: 15, bold: true, c: "g1" });
    y += 6;
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
