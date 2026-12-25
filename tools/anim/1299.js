const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1299, Replace Elements with Greatest Element on Right Side. Walking from the right, one running maximum answers every cell. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a suffix maximum visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[17, 18, 5, 4, 6, 1]] },
    up: { name: ["Tăng dần", "Rising"], input: [[1, 2, 3, 4]] },
    down: { name: ["Giảm dần", "Falling"], input: [[4, 3, 2, 1]] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n); return [Array.from({ length: 5 + f(4) }, () => 1 + f(30))]; },
  code: [
    "best = -1",
    "for i in range(len(arr) - 1, -1, -1):",
    "    old = arr[i]",
    "    arr[i] = best",
    "    best = max(best, old)",
    "return arr",
  ],

  record([input]) {
    const n = input.length, steps = [], a = [...input], show = (v) => String(v).replace("-", "−"), list = (r) => r.length > 12 ? r.slice(0, 8).map(show).join(", ") + ", …" : r.map(show).join(", ");
    // Reference answer: scan everything to the right of each cell.
    const plain = input.map((_, i) => Math.max(-1, ...input.slice(i + 1)));
    let best = -1;
    const calc = () => [{ c: "g1", t: [`lớn nhất bên phải <strong>${show(best)}</strong>`, `largest to the right <strong>${show(best)}</strong>`] }];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, a: [...a], from: n, ...extra });

    push(0, ["Thay bằng số lớn nhất bên phải", "Replace with the greatest on the right"], ["Mỗi ô nhận <b>số lớn nhất nằm bên phải nó</b>. Ô cuối cùng không có gì bên phải nên nhận <b>−1</b>.", "Each cell takes <b>the largest value to its right</b>. The last cell has nothing there, so it takes <b>−1</b>."]);
    push(0, ["Kết quả mong muốn", "What we want"], [`<b>[${list(plain)}]</b>`, `<b>[${list(plain)}]</b>`], { a: plain, from: 0 });
    push(1, ["Với mỗi ô, dò hết bên phải?", "Scan the right side for every cell?"], [`Tới <b>${n * (n - 1) / 2} lần xem</b>: O(n²).`, `Up to <b>${n * (n - 1) / 2} look${n === 2 ? "" : "s"}</b>: O(n²).`]);
    push(1, ["Đi từ phải sang trái", "Walk from right to left"], ["Số lớn nhất bên phải ô i chỉ khác ô i + 1 <b>đúng một phần tử</b>. Giữ một biến <b>best</b> là đủ.", "The largest right of i differs from that of i + 1 by <b>just one element</b>. One variable, <b>best</b>, is enough."]);

    push(2, ["best = −1", "best = −1"], ["Bên phải ô cuối không có gì.", "Nothing lies right of the last cell."], { calc: calc(), lines: [0] });
    for (let i = n - 1; i >= 0; i--) { const old = a[i], was = best; a[i] = best; best = Math.max(best, old); push(2, [`Ô ${i}: ${old} thành ${show(was)}`, `Cell ${i}: ${old} becomes ${show(was)}`], old > was ? [`Số cũ ${old} lớn hơn ${show(was)}, nên best = <b>${old}</b>.`, `The old ${old} beats ${show(was)}, so best = <b>${old}</b>.`] : [`Số cũ ${old} không lớn hơn, best vẫn là <b>${show(best)}</b>.`, `The old ${old} is no larger, so best stays <b>${show(best)}</b>.`], { i, from: i, calc: calc(), lines: [1, 2, 3, 4] }); }
    if (a.join() !== plain.join()) throw new Error("recorded run differs from scanning");
    const answer = [...a];

    push(3, ["Xong", "Done"], [`Trả về <b>[${list(answer)}]</b>.`, `Return <b>[${list(answer)}]</b>.`], { from: 0, lines: [5] });
    push(3, ["Chi phí", "Cost"], ["Một lượt: thời gian <b>O(n)</b>. Sửa tại chỗ: bộ nhớ <b>O(1)</b>.", "One pass: <b>O(n)</b> time. Done in place: <b>O(1)</b> memory."], { from: 0 });
    push(3, ["Điều nên nhớ", "What to remember"], ["Câu hỏi về <b>mọi thứ bên phải</b> thì đi từ phải sang. Nhớ <b>cất số cũ</b> trước khi ghi đè. Bài 121 đi từ trái với số nhỏ nhất.", "Questions about <b>everything to the right</b> are walked from the right. <b>Save the old value</b> before overwriting. 121 goes from the left with a minimum."], { from: 0 });
    return { input, n, show, answer, steps };
  },

  draw(st, g, { input, n, show }) {
    const { W } = g, p = Math.min(68, (W - 12) / Math.max(n, 4)), s = p - Math.min(8, p * .16), y1 = 34 + s / 2, y2 = y1 + s + 44, X = (i) => W / 2 + (i - (n - 1) / 2) * p, fit = (t) => Math.min(24, s * .48, (s - 4) / t.length * 1.7);
    let top = -1; if (st.from <= n) for (let i = n - 1; i > (st.i ?? -1); i--) if (top < 0 || input[i] >= input[top]) top = i;
    g.text("l1", W / 2, 13, ["mảng ban đầu", "the array we were given"], { size: 14, c: "soft" });
    input.forEach((v, i) => { const hot = st.i !== undefined && i === top && i > st.i; g.box("a" + i, X(i), y1, s, s, { t: show(v), size: fit(show(v)), c: hot ? "g1" : "g0", fill: hot || st.i === i ? "tint" : "pane", on: st.i === i, dim: st.part === 2 && st.i !== undefined && i > st.i && !hot && .5 }); });
    st.a.forEach((v, i) => { const done = i >= st.from, t = show(v); g.box("e" + i, X(i), y2, s, s, { t: "", c: "line", dash: true, fill: "none", layer: 0 }); if (done) g.box("b" + i, X(i), y2, s, s, { t, size: fit(t), c: "g2", fill: "tint", on: st.i === i, from: st.i === i && top >= 0 && top > i ? [X(top), y1] : undefined }); });
    if (st.i !== undefined && top > st.i) g.line("mv", X(top), y1 + s / 2 + 6, X(st.i), y2 - s / 2 - 8, { arrow: true, c: "g1", w: 3 });
    g.text("floor", 0, y2 + s / 2 + 12, "");
  },
};
