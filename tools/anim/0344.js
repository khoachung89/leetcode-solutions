const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 344, Reverse String. Two pointers swap the outermost letters and walk towards each other, with no second array. Viewers play, pause, step or scrub, switch language, change speed and try random words. It reads like a two pointers visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["h", "e", "l", "l", "o"]] },
    even: { name: ["Số chữ chẵn", "An even length"], input: [["H", "a", "n", "n", "a", "h"]] },
    one: { name: ["Chỉ một chữ", "A single letter"], input: [["x"]] },
  },
  random() { const w = ["animal", "stack", "queue", "river", "planet", "orange", "tree", "window", "cloud", "robot"]; return [[...w[Math.floor(Math.random() * w.length)]]]; },
  code: [
    "i, j = 0, len(s) - 1",
    "while i < j:",
    "    s[i], s[j] = s[j], s[i]",
    "    i += 1",
    "    j -= 1",
  ],

  record([s]) {
    // order[k]: which original letter stands in cell k, so a swap can be seen as two letters gliding.
    const n = s.length, order = s.map((_, k) => k), steps = [], plain = [...s].reverse(), word = (o) => o.map((k) => s[k] === " " ? "␣" : s[k].replace("&", "&amp;").replace("<", "&lt;")).join("");
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, order: [...order], done: 0, ...extra });

    push(0, ["Đảo ngược chuỗi ngay tại chỗ", "Reverse the string in place"], [`Biến <b>${word(order)}</b> thành chuỗi đọc từ phải sang trái, <b>sửa thẳng vào mảng</b>.`, `Turn <b>${word(order)}</b> into itself read from right to left, <b>changing the array itself</b>.`]);
    push(0, ["Kết quả mong muốn", "What we want"], [`<b>${word([...order].reverse())}</b>.`, `<b>${word([...order].reverse())}</b>.`], { order: [...order].reverse(), done: n });
    push(1, ["Chép ngược sang mảng mới?", "Copy backwards into a new array?"], ["Dễ, nhưng tốn <b>O(n) bộ nhớ</b>. Đề yêu cầu bộ nhớ <b>O(1)</b>.", "Easy, but it takes <b>O(n) memory</b>. The problem asks for <b>O(1)</b>."]);
    push(1, ["Chữ đầu và chữ cuối đổi chỗ cho nhau", "First and last trade places"], ["Chữ đầu phải về cuối, chữ cuối phải về đầu. <b>Đổi một lần là đúng cả hai</b>. Rồi làm tiếp ở phía trong.", "The first letter belongs at the end and the last at the front. <b>One swap settles both</b>. Then go on inside."], { arcs: true });

    let i = 0, j = n - 1, swaps = 0;
    push(2, ["Hai con trỏ ở hai đầu", "A pointer at each end"], n > 1 ? ["Chừng nào i còn đứng trước j thì còn phải đổi.", "As long as i is left of j, there is something to swap."] : ["i và j <b>cùng một ô</b>, không có gì để đổi.", "i and j are <b>on the same cell</b>; nothing to swap."], { i, j, lines: n > 1 ? [0] : [0, 1] });
    while (i < j) {
      [order[i], order[j]] = [order[j], order[i]];
      swaps++;
      const a = word([order[i]]), b = word([order[j]]), left = j - i - 1;
      push(2, [`Đổi ô ${i} và ô ${j}`, `Swap cells ${i} and ${j}`], left > 1 ? [`<b>${a}</b> về đầu, <b>${b}</b> về cuối. Hai con trỏ tiến vào trong.`, `<b>${a}</b> to the front, <b>${b}</b> to the back. Both pointers step inwards.`] : left ? [`<b>${a}</b> và <b>${b}</b> đã đúng chỗ. Còn một chữ ở giữa, <b>đã đúng chỗ sẵn</b>.`, `<b>${a}</b> and <b>${b}</b> are in place. The one in the middle <b>already is</b>.`] : [`<b>${a}</b> và <b>${b}</b> đã đúng chỗ. Không còn gì ở giữa.`, `<b>${a}</b> and <b>${b}</b> are in place. Nothing is left between.`], { i, j, swap: true, done: swaps, lines: [1, 2, 3, 4] });
      i++;
      j--;
    }
    const answer = order.map((k) => s[k]);
    if (answer.join() !== plain.join()) throw new Error("recorded run differs from the reversed copy");

    push(3, ["Xong", "Done"], [`Mảng giờ là <b>${word(order)}</b>, sau ${swaps} lần đổi.`, `The array now reads <b>${word(order)}</b>, after ${swaps} swap${swaps === 1 ? "" : "s"}.`], { done: n });
    push(3, ["Chi phí", "Cost"], ["n/2 lần đổi: thời gian <b>O(n)</b>. Hai con trỏ: bộ nhớ <b>O(1)</b>.", "n/2 swaps: <b>O(n)</b> time. Two pointers: <b>O(1)</b> memory."], { done: n });
    push(3, ["Điều nên nhớ", "What to remember"], ["<b>Hai con trỏ từ hai đầu</b> đi vào giữa: dùng để đảo ngược, kiểm tra đối xứng, tìm cặp trong mảng đã sắp xếp.", "<b>Two pointers from both ends</b>: for reversing, checking palindromes, finding pairs in a sorted array."], { done: n });
    return { s, answer, steps };
  },

  draw(st, g, { s }) {
    const { W } = g, n = s.length, pitch = Math.min(78, (W - 8) / Math.max(4, n)), c = Math.min(58, pitch - 6), y = 96, X = (k) => W / 2 + (k - (n - 1) / 2) * pitch;
    st.order.forEach((id, k) => {
      const ok = k < st.done || k >= n - st.done || st.part === 3, now = st.i === k || st.j === k;
      g.box("l" + id, X(k), y, c, c, { t: s[id] === " " ? "␣" : s[id], size: c * .48, c: ok ? "g2" : now ? "g0" : "line", fill: ok || now ? "tint" : "pane", on: now });
      g.text("n" + k, X(k), y + c / 2 + 16, String(k), { size: 14 });
    });
    if (st.arcs) for (let k = 0; k < Math.floor(n / 2); k++) g.line("p" + k, X(k), y - c / 2 - 6, X(n - 1 - k), y - c / 2 - 6, { bend: Math.min(48, 10 + (n - 1 - 2 * k) * 8), c: "g0", w: 3 });
    if (st.swap) g.line("sw", X(st.i), y - c / 2 - 8, X(st.j), y - c / 2 - 8, { bend: Math.min(40, 14 + (st.j - st.i) * 6), c: "g2", w: 3 });
    if (st.i !== undefined) {
      const same = st.i === st.j;
      g.tag("i", X(st.i), y + c / 2 + 28, y + c / 2 + 58, same ? "i = j" : "i", "g0");
      if (!same) g.tag("j", X(st.j), y + c / 2 + 28, y + c / 2 + 58, "j", "g1");
    }
    g.text("floor", 0, y + c / 2 + 72, "");
  },
};
