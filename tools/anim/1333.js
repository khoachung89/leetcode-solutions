const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1333, Filter Restaurants by Vegan-Friendly, Price and Distance. Filter first, sort afterwards. A vegan flag of 0 means nobody asked, so both kinds pass; then order by rating and id, both from high to low. Viewers play, pause, step or scrub, switch language, change speed and try random small lists.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 6, 1, 40, 8], [2, 8, 0, 20, 5], [3, 9, 1, 70, 4], [4, 8, 1, 30, 9], [5, 7, 0, 10, 20], [6, 3, 0, 15, 2]], 0, 50, 10] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 4, 1, 40, 10], [2, 8, 0, 50, 5], [3, 8, 1, 30, 4], [4, 10, 0, 10, 3], [5, 1, 1, 15, 1]], 1, 50, 10] },
    ex1: { name: ["Không còn quán nào", "Nothing left"], input: [[[1, 9, 1, 11, 5], [2, 9, 1, 10, 6]], 0, 10, 5] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 6), () => 0).map((_, i) => [i + 1, r(1, 9), r(0, 1), r(1, 9) * 10, r(1, 20)]), r(0, 1), r(2, 9) * 10, r(4, 20)];
  },
  code: [
    ["giữ lại quán thỏa cả ba điều:", "keep a restaurant if all three hold:"],
    ["    không yêu cầu chay (cờ = 0),     hoặc quán có món chay", "    vegan not requested (flag = 0),     or the place is vegan friendly"],
    ["    giá ≤ giá tối đa     và     khoảng cách ≤ xa nhất", "    price ≤ max price     and     distance ≤ max distance"],
    ["xếp theo điểm giảm dần,     hòa điểm thì id lớn trước", "sort by rating from high to low,     ties by larger id first"],
    ["trả về các id", "return the ids"],
  ],

  record([R, vf, mp, md]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = R.length, why = R.map((x) => (vf && !x[2] ? 2 : x[3] > mp ? 3 : x[4] > md ? 4 : 0)), kept = R.map((x, i) => i).filter((i) => !why[i]), od = [...kept].sort((a, b) => R[b][1] - R[a][1] || R[b][0] - R[a][0]), answer = od.map((i) => R[i][0]), sm = n <= 7, nv = kept.filter((i) => !R[i][2]).length, tie = od.findIndex((i, k) => k && R[i][1] === R[od[k - 1]][1]);
    push(0, ["Lọc nhà hàng rồi xếp hạng", "Filter restaurants, then rank them"], [`${vf ? "Phải <b>có món chay</b>" : "<b>Không yêu cầu</b> món chay"}, giá không quá <b>${num(mp)}</b>, cách không quá <b>${num(md)}</b>. Xếp điểm cao trước, hòa điểm thì id lớn trước.`, `${vf ? "Must be <b>vegan friendly</b>" : "Vegan is <b>not requested</b>"}, price at most <b>${numE(mp)}</b>, distance at most <b>${numE(md)}</b>. Higher rating first; on a tie the larger id.`], { k: 0 });
    push(0, answer.length ? [`Còn ${num(answer.length)} quán`, `${numE(answer.length)} left`] : ["Không còn quán nào", "Nothing left"], answer.length && sm ? [`Thứ tự: <b>${answer.join(", ")}</b>.`, `In order: <b>${answer.join(", ")}</b>.`] : ["Có thể không quán nào đạt.", "It may be that none qualifies."], { k: n, so: 1 });
    push(1, ["Cờ chay = 0 là chỉ lấy quán không chay?", "Vegan flag 0 means only non-vegan places?"], !vf && nv < kept.length ? [`Sai: 0 nghĩa là <b>không ai yêu cầu</b>, quán nào cũng được. Hiểu nhầm thì mất ${num(kept.length - nv)} quán.`, `No: 0 means <b>nobody asked</b>, so any place is fine. Misreading it loses ${numE(kept.length - nv)} place${es(kept.length - nv)}.`] : ["Không: 0 nghĩa là <b>không ai yêu cầu</b>, quán chay hay không đều được. Chỉ khi cờ = 1 mới phải lọc.", "No: 0 means <b>nobody asked</b>, so vegan or not is fine. Only flag 1 filters."], { k: 0, vc: 1 });
    push(2, ["Lọc trước, xếp sau", "Filter first, sort later"], ["Quán bị loại thì khỏi phải xếp.", "Dropped places need no sorting."], { k: 0, lines: [0, 1, 2] });
    if (sm) R.forEach((x, i) => push(2, [`Quán ${x[0]}: ${why[i] ? "loại" : "giữ"}`, `Restaurant ${x[0]}: ${why[i] ? "drop" : "keep"}`], why[i] === 2 ? ["Không có món chay.", "Not vegan friendly."] : why[i] === 3 ? [`Giá ${x[3]} &gt; ${mp}.`, `Price ${x[3]} &gt; ${mp}.`] : why[i] === 4 ? [`Cách ${x[4]} &gt; ${md}.`, `Distance ${x[4]} &gt; ${md}.`] : ["Thỏa mọi điều kiện.", "Meets every condition."], { k: i + 1, i, lines: why[i] === 2 ? [1] : why[i] ? [2] : [1, 2] })); else push(2, ["Xét từng quán", "Check each one"], ["Ba phép so sánh.", "Three comparisons."], { k: 0, lines: [1, 2] });
    push(2, ["Xếp theo điểm, rồi id", "Sort by rating, then id"], tie > 0 && sm ? [`Quán ${R[od[tie - 1]][0]} và ${R[od[tie]][0]} cùng ${R[od[tie]][1]} điểm: <b>id lớn hơn đứng trước</b>.`, `Restaurants ${R[od[tie - 1]][0]} and ${R[od[tie]][0]} both have ${R[od[tie]][1]}: <b>the larger id goes first</b>.`] : ["Điểm cao đứng trước.", "Higher ratings go first."], { k: n, so: 1, lines: [3, 4] });
    end([answer.length ? (answer.length <= 12 ? `<b>${answer.map((v) => num(v)).join("; ")}</b>.` : `${num(answer.length)} quán.`) : "Danh sách rỗng.", answer.length ? (answer.length <= 12 ? `<b>${answer.map((v) => numE(v)).join("; ")}</b>.` : `${numE(answer.length)} places.`) : "An empty list."], ["Lọc một lượt rồi sắp xếp: <b>O(n log n)</b>.", "One pass to filter, then sort: <b>O(n log n)</b>."], ["Giống câu lệnh dữ liệu WHERE … ORDER BY: <b>đọc kỹ ý nghĩa của cờ</b>.", "Like WHERE … ORDER BY in a database: <b>read what the flag means</b>."], { k: n, so: 1, lines: [4] });
    return { answer, steps, R: sm ? R : [], why, od, vf, mp, md, n, sm, tx: answer.length ? (answer.length <= 7 ? answer.join(", ") : "✓") : "[ ]", answer };
  },

  draw(st, g, { R, why, od, vf, mp, md, n, sm, tx }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(danh sách quá dài để vẽ)", "(list too long to draw)"]); else { const HD = [["id", "id"], ["điểm", "rating"], ["chay", "vegan"], ["giá", "price"], ["xa", "dist."]], u = Math.min(76, (W - 10) / 5), x0 = W / 2 - 2.5 * u, X = (j) => x0 + (j + 0.5) * u, h = 33; HD.forEach((t, j) => g.text("h" + j, X(j), y + 8, t, { size: 13, c: "soft" })); y += 18; const LM = [null, null, vf ? g.t(["phải có", "required"]) : g.t(["tùy", "any"]), "≤ " + mp, "≤ " + md]; LM.forEach((t, j) => { if (t) g.box("q" + j, X(j), y + 12, u - 6, 22, { t, size: 12, bold: true, r: 11, c: "g3", fill: "tint", on: !!(st.vc && j === 2) }); }); y += 30; const pos = R.map((_, i) => i), rest = R.map((_, i) => i).filter((i) => why[i]); if (st.so) [...od, ...rest].forEach((i, k) => { pos[i] = k; }); R.forEach((x, i) => { const yy = y + (pos[i] + 0.5) * h, sh = i < st.k, bad = sh && why[i], on = st.i === i; x.forEach((v, j) => { const f = bad && why[i] === j; g.box("c" + i + "_" + j, X(j), yy, u - 6, h - 7, { t: j === 2 ? (v ? g.t(["có", "yes"]) : g.t(["không", "no"])) : String(v), size: j === 2 ? 13 : 14.5, bold: !j || f, r: 6, c: f ? "red" : bad ? "line" : sh ? "g2" : on ? "g1" : "g0", fill: f ? "tint" : bad ? "pane" : sh ? "tint" : "pane", on: f || (on && !bad && j === 0) }); }); }); y += n * h + 6; }
    if (st.done) ans(tx);
    g.text("floor", 0, y, "");
  },
};
