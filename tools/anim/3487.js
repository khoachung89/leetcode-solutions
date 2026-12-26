const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3487, Maximum Unique Subarray Sum After Deletion. Any elements may be deleted, so the word contiguous no longer restricts anything. Keep one copy of every positive value, or the largest number when nothing is positive. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 4 to 8 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, -2, 3, 5, -4, 2]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 1, 0, 1, 1]] },
    ex1: { name: ["Toàn số âm", "All negative"], input: [[-3, -1, -2]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 8), () => r(-6, 9))];
  },
  code: [
    "positives = {x for x in nums if x > 0}",
    "if not positives:",
    "    return max(nums)",
    "return sum(positives)",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, mx = Math.max(...A); let win = -Infinity, wa = 0, wb = 0; for (let i = 0; i < n; i++) { const s = new Set(); let t = 0; for (let j = i; j < n && !s.has(A[j]); j++) { s.add(A[j]); t += A[j]; if (t > win) { win = t; wa = i; wb = j; } } }
    let plain = -Infinity; if (n <= 9) for (let m = 1; m < 1 << n; m++) { const p = A.filter((_, i) => m >> i & 1); if (new Set(p).size === p.length) plain = Math.max(plain, p.reduce((a, b) => a + b, 0)); }
    const mark = Array(n).fill(""), kept = [], S = []; let s = 0; A.forEach((x, i) => { const why = x <= 0 ? "neg" : kept.some((k) => A[k] === x) ? "dup" : "keep"; mark[i] = why; if (why === "keep") { kept.push(i); s += x; } S.push({ i, x, why, s, mark: [...mark], kept: [...kept] }); });
    let fin = [...kept], fm = [...mark]; if (!kept.length) { fin = [A.indexOf(mx)]; fm[fin[0]] = "keep"; } const answer = kept.length ? s : mx; if (n <= 9 && plain !== answer) throw new Error("recorded run differs from trying every subsequence");
    const no = Array(n).fill(""), sum = (l, f) => l.map((i) => (A[i] < 0 ? `(${f(A[i])})` : f(A[i]))).join(" + ") || "0", many = fin.length > 1;
    push(0, ["Xóa bớt, rồi lấy một đoạn", "Delete some, then take a stretch"], ["Được xóa số nào tùy ý, nhưng không được xóa hết. Sau đó chọn một <b>đoạn liền nhau</b> gồm các giá trị <b>khác nhau</b>, có tổng lớn nhất.", "Delete any numbers you like, but not all of them. Then pick a <b>contiguous stretch</b> of <b>different</b> values with the largest sum."], { mark: no, kept: [] });
    push(0, [`Tổng lớn nhất: ${num(answer)}`, `The largest sum: ${numE(answer)}`], [many ? `${sum(fin, num)} = <b>${num(answer)}</b>, sau khi xóa các số còn lại.` : `Giữ lại một số duy nhất: <b>${num(answer)}</b>.`, many ? `${sum(fin, numE)} = <b>${numE(answer)}</b>, after deleting the rest.` : `Keep a single number: <b>${numE(answer)}</b>.`], { mark: fm, kept: fin, sum: answer });
    push(1, [`Trượt cửa sổ trên mảng gốc: ${num(win)}`, `Slide a window on the original: ${numE(win)}`], [win < answer ? `Đoạn không trùng tốt nhất <b>khi chưa xóa gì</b> chỉ được ${num(win)}, kém ${num(answer)}. Cửa sổ vướng các số xen giữa.` : `Ở đây ra đúng ${num(win)}, nhưng là do may. Chỉ cần một số xấu xen giữa là cách này hụt.`, win < answer ? `The best stretch without repeats <b>before any deletion</b> gives only ${numE(win)}, less than ${numE(answer)}. The numbers in between get in its way.` : `Here it does give ${numE(win)}, but by luck. One bad number in between and it falls short.`], { mark: no, kept: [], win: [wa, wb] });
    push(1, ["Xóa được thì đâu cần liền nhau", "With deletion, contiguous means nothing"], ["Cứ xóa hết những số không muốn lấy, phần còn lại <b>tự liền nhau</b>. Vậy chỉ cần chọn các giá trị khác nhau có tổng lớn nhất.", "Delete everything you do not want and the rest <b>becomes contiguous</b>. So simply choose different values with the largest sum."], { mark: no, kept: [] });
    push(2, ["Số dương lấy một lần, còn lại bỏ", "Take each positive value once"], ["Số dương làm tổng tăng, số 0 và số âm thì không. Xét từng số từ trái sang.", "A positive number raises the sum; zero and negatives do not. Go from left to right."], { mark: no, kept: [], sum: 0, lines: [0] });
    S.forEach((q) => push(2, q.why === "keep" ? [`${num(q.x)} dương, chưa có: giữ`, `${numE(q.x)} is positive and new: keep`] : q.why === "dup" ? [`${num(q.x)} đã có rồi: xóa`, `${numE(q.x)} is already kept: delete`] : [`${num(q.x)} không dương: xóa`, `${numE(q.x)} is not positive: delete`], q.why === "keep" ? [`Tổng lên <b>${num(q.s)}</b>.`, `The sum rises to <b>${numE(q.s)}</b>.`] : q.why === "dup" ? ["Các giá trị phải khác nhau, nên chỉ được lấy một bản.", "The values must differ, so only one copy counts."] : [q.x ? "Lấy vào chỉ làm tổng giảm." : "Lấy vào tổng cũng không tăng.", q.x ? "Taking it would only lower the sum." : "Taking it would not raise the sum."], { mark: q.mark, kept: q.kept, sum: q.s, i: q.i, lines: [0] }));
    if (!kept.length) push(2, [`Không có số dương: giữ ${num(mx)}`, `Nothing positive: keep ${numE(mx)}`], ["Không được xóa hết, nên giữ lại <b>số lớn nhất</b>.", "We may not delete everything, so keep the <b>largest number</b>."], { mark: fm, kept: fin, sum: answer, lines: [1, 2] });
    else push(2, ["Các số giữ lại nằm liền nhau", "The kept numbers now sit together"], [`${sum(fin, num)}${many ? ` = <b>${num(answer)}</b>` : ""}.`, `${sum(fin, numE)}${many ? ` = <b>${numE(answer)}</b>` : ""}.`], { mark: fm, kept: fin, sum: answer, lines: [3] });
    end([`Tổng lớn nhất là <b>${num(answer)}</b>.`, `The largest sum is <b>${numE(answer)}</b>.`], ["Một lượt qua mảng với một tập hợp: <b>O(n)</b>.", "One pass over the array with a set: <b>O(n)</b>."], ["Đọc kỹ xem phép được cho có <b>xóa bỏ ràng buộc</b> nào không. Và nhớ trường hợp không có số dương.", "Check whether the allowed move <b>cancels a restriction</b>. And remember the case with nothing positive."], { mark: fm, kept: fin, sum: answer });
    return { answer, steps, A, as: num(answer) };
  },

  draw(st, g, { A, as }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const m = (v) => String(v).replace("-", "−"); y += 4; note("h1", ["mảng gốc", "original array"], { size: 13.5, c: "soft" });
    const R = cells("a", A.map(m), (v, i) => { const k = st.mark[i], on = i === st.i ? "!" : ""; if (st.win) return i >= st.win[0] && i <= st.win[1] ? "red" : "soft-"; return k === "keep" ? "g2" + on : k === "dup" ? "g3~" + on : k === "neg" ? "red~" + on : "g0"; }, { max: 48, idx: false });
    y += 8; if (st.win) { note("wt", [`đoạn tốt nhất khi chưa xóa: ${m(A.slice(st.win[0], st.win[1] + 1).reduce((a, b) => a + b, 0))}`, `best stretch before deleting: ${m(A.slice(st.win[0], st.win[1] + 1).reduce((a, b) => a + b, 0))}`], { bold: true, c: "red" }); y += 48; }
    else if (st.sum !== undefined) { note("h2", ["còn lại sau khi xóa", "left after deleting"], { size: 13.5, c: "soft" }); const l = st.kept, at = y + 21, c = R.c; l.forEach((i, j) => g.box("k" + i, W / 2 + (j - (l.length - 1) / 2) * c, at, c - 5, 38, { t: m(A[i]), size: Math.min(18, (c - 9) / m(A[i]).length * 1.7), bold: true, r: 7, c: "g2", fill: "solid", from: [R.X(i), R.y] })); y += 48; note("s", [`tổng: ${m(st.sum)}`, `sum: ${m(st.sum)}`], { size: 15, bold: true, c: "g2" }); }
    else y += 76;
    if (st.done) ans([as, as.replace(/\./g, ",")]);
    g.text("floor", 0, y, "");
  },
};
