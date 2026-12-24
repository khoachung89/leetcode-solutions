const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2009, Minimum Number of Operations to Make Array Continuous. A window as long as the array slides over the distinct values and counts how many can stay. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a sliding window on a number line visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 9, 2, 5, 5, 12]] },
    lc: { name: ["Thiếu một số", "One gap"], input: [[1, 2, 3, 5, 6]] },
    done: { name: ["Đã liền sẵn", "Already continuous"], input: [[4, 2, 5, 3]] },
  },
  random() { const n = 4 + Math.floor(Math.random() * 4); return [Array.from({ length: n }, () => 1 + Math.floor(Math.random() * 13))]; },
  code: [
    ["n = số phần tử;  v = các giá trị khác nhau, đã xếp", "n = length;  v = distinct values, sorted"],
    ["giữ = 0,  phải = 0", "keep = 0,  right = 0"],
    ["với mỗi trái, thấp = v[trái]:", "for each left, low = v[left]:"],
    ["    còn v[phải] ≤ thấp + n − 1:  phải += 1", "    while v[right] ≤ low + n − 1:  right += 1"],
    ["    giữ = max(giữ, phải − trái)", "    keep = max(keep, right − left)"],
    ["return n − giữ", "return n − keep"],
  ],

  record([A]) {
    const n = A.length, v = [...new Set(A)].sort((a, b) => a - b), small = n <= 9 && v.at(-1) - v[0] <= 14 && v.at(-1) < 1000, log = []; let keep = 0, r = 0, bl = v[0]; v.forEach((lo, l) => { while (r < v.length && v[r] <= lo + n - 1) r++; const o = keep; if (r - l > keep) { keep = r - l; bl = lo; } if (small) log.push({ lo, k: r - l, o, keep }); }); const ans = n - keep; if (n <= 60) { let z = n; for (const a of v) for (let s = a - n + 1; s <= a; s++) z = Math.min(z, n - v.filter((x) => x >= s && x < s + n).length); if (z !== ans) throw new Error("trying every range disagrees"); }
    const steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), S = small ? {} : {}, f = (x) => String(x).replace(/\B(?=(\d{3})+$)/g, "\u00a0"), e = (x) => String(x).replace(/\B(?=(\d{3})+$)/g, ",");
    push(0, ["Biến mảng thành dãy liền", "Make the numbers consecutive"], [`Mảng liền là khi ${f(n)} số là <b>${f(n)} số liên tiếp</b>, thứ tự nào cũng được, không trùng. Mỗi lần được <b>đổi một số thành số bất kỳ</b>. Ít nhất mấy lần?`, `The array is continuous when its ${e(n)} ${n === 1 ? "number is" : "numbers are"} <b>${e(n)} consecutive ${n === 1 ? "value" : "values"}</b>, in any order, no repeats. Each move <b>changes one number to anything</b>. How few moves?`], S);
    push(1, ["Nghĩ xem đổi số nào?", "Which ones to change?"], ["Đổi số nào, thành số mấy thì có <b>quá nhiều khả năng</b>. Hỏi ngược lại dễ hơn: <b>giữ được nhiều nhất mấy số</b>?", "Which to change, and into what, has <b>too many options</b>. Ask the opposite: <b>how many can stay</b> at most?"], S);
    push(2, ["Một cửa sổ dài n", "A window of length n"], [`Kết quả nằm gọn trong <b>${f(n)} giá trị liên tiếp</b>. Số nào nằm trong cửa sổ đó thì <b>được giữ</b>, nhưng số trùng chỉ giữ một. Cứ cho cửa sổ bắt đầu ngay tại một số có sẵn.`, `The result fills <b>${e(n)} consecutive ${n === 1 ? "value" : "values"}</b>. Numbers inside that window <b>can stay</b>, but only one of any repeats. Let the window start at a number we have.`], { ...S, lines: [0, 1] });
    if (small) log.forEach((l) => push(2, [`Cửa sổ từ ${l.lo} tới ${l.lo + n - 1}`, `Window from ${l.lo} to ${l.lo + n - 1}`], [`Trong đó có <b>${l.k} số khác nhau</b>. ${l.k > l.o ? "Nhiều nhất từ đầu tới giờ." : "Không hơn được."}`, `It holds <b>${l.k} distinct ${l.k === 1 ? "number" : "numbers"}</b>. ${l.k > l.o ? "The most so far." : "No improvement."}`], { lo: l.lo, k: l.k, calc: [l.k > l.o ? { t: [`giữ: ${l.o} → ${l.keep}`, `keep: ${l.o} → ${l.keep}`], c: "g2" } : { t: [`giữ vẫn là ${l.keep}`, `keep stays ${l.keep}`], c: "g0" }], lines: [2, 3, 4] }));
    else push(2, ["Trượt cửa sổ", "Slide the window"], ["Đầu trái đi qua từng số khác nhau, đầu phải <b>chỉ tiến lên</b>. Nhớ số lượng lớn nhất.", "The left end visits each distinct number, the right end <b>only moves forward</b>. Remember the largest count."], { lines: [2, 3, 4] });
    const F = small ? { lo: bl, k: keep, end: true } : {}; push(3, [`Kết quả: ${f(ans)}`, `Result: ${e(ans)}`], small ? [ans ? `Giữ ${keep} số, đổi <b>${ans} số còn lại</b> vào các chỗ trống.` : "Mọi số đều nằm đúng: <b>không cần đổi</b>.", ans ? `Keep ${keep}, and change the <b>other ${ans}</b> into the empty places.` : "Everything already fits: <b>no change</b> is needed."] : [`Giữ được ${f(keep)} số, đổi <b>${f(ans)} số</b>.`, `${e(keep)} can stay, <b>${e(ans)}</b> must change.`], { ...F, calc: [{ t: `${f(n)} − ${f(keep)} = ${f(ans)}`, c: "g2" }], lines: [5] });
    push(3, ["Chi phí", "Cost"], ["Xếp thứ tự rồi trượt một lượt: <b>n log n</b>.", "Sort, then slide once: <b>n log n</b>."], F);
    push(3, ["Điều nên nhớ", "What to remember"], ["Hỏi <b>đổi ít nhất</b> thường là hỏi <b>giữ nhiều nhất</b>. Kết quả nằm trong một khoảng thì dùng cửa sổ trượt.", "<b>Fewest changes</b> is often <b>most kept</b>. If the result lies in one range, slide a window."], F);
    return { answer: ans, steps, A, v, n, small };
  },

  draw(st, g, { A, v, n, small }) {
    const { W } = g; if (!small) { g.text("big", W / 2, 60, [`mảng có ${n} số`, `an array of ${n} ${n === 1 ? "number" : "numbers"}`], { size: 16 }); g.text("floor", 0, 200, ""); return; }
    const u = Math.min(50, (W - 8) / n), inn = (x) => st.lo !== undefined && x >= st.lo && x < st.lo + n; g.text("ca", W / 2, 12, ["mảng", "array"], { size: 14 }); A.forEach((x, i) => { const k = inn(x) && A.indexOf(x) === i; g.box("a" + i, W / 2 + (i - (n - 1) / 2) * u, 42, u - 6, 36, { t: String(x), size: 17, bold: true, c: st.lo === undefined ? "g0" : k ? "g2" : "red", fill: st.lo !== undefined ? "tint" : "pane", dim: st.lo !== undefined && !k && !st.end, r: 6 }); });
    const a = v[0], b = Math.max(v.at(-1), a + n - 1) + 0, m = b - a + 1, w = Math.min(46, (W - 6) / m), X = (x) => W / 2 + (x - a - (m - 1) / 2) * w, y = 134; g.text("cl", W / 2, 88, ["các giá trị trên trục số", "values on the number line"], { size: 14 }); for (let x = a; x <= b; x++) { const h = v.includes(x), i = inn(x); g.box("v" + x, X(x), y, w - 4, 34, { t: String(x), size: w < 26 ? 13 : 16, bold: h, c: h ? (i ? "g2" : "g0") : i ? "g1" : "line", fill: h ? "tint" : "pane", dash: !h && i, r: 5 }); } if (st.lo !== undefined) { const e = Math.min(b, st.lo + n - 1), x0 = X(st.lo) - w / 2 + 2, x1 = X(e) + w / 2 - 2; g.line("w0", x0, y + 28, x1, y + 28, { c: "g1", w: 4 }); g.text("wt", Math.max(90, Math.min(W - 90, (x0 + x1) / 2)), y + 48, [`cửa sổ ${n} giá trị, có ${st.k} số`, `window of ${n}, holding ${st.k}`], { size: 14, bold: true, c: "g1" }); } g.text("floor", 0, y + 62, "");
  },
};
