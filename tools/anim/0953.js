const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 953, Verifying an Alien Dictionary. Compare neighbouring words at their first different letter, using the rank of each letter. Viewers play, pause, step or scrub, switch language, change speed and try random words. It reads like a string comparison visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["hello", "help", "leetcode"], "hlabcdefgijkmnopqrstuvwxyz"] },
    no: { name: ["Sai thứ tự", "Out of order"], input: [["word", "world", "row"], "worldabcefghijkmnpqstuvxyz"] },
    prefix: { name: ["Từ này là đầu của từ kia", "One begins the other"], input: [["apple", "app"], "abcdefghijklmnopqrstuvwxyz"] },
  },
  random() {
    const f = (n) => Math.floor(Math.random() * n), a = [..."abcdefghijklmnopqrstuvwxyz"];
    for (let i = 25; i > 0; i--) { const j = f(i + 1); [a[i], a[j]] = [a[j], a[i]]; }
    const L = a.slice(0, 4), order = a.join(""), key = (w) => [...w].map((c) => String.fromCharCode(97 + order.indexOf(c))).join(""), words = Array.from({ length: 3 + f(2) }, () => Array.from({ length: 2 + f(4) }, () => L[f(4)]).join(""));
    if (f(3)) words.sort((x, y) => key(x) < key(y) ? -1 : key(x) > key(y) ? 1 : 0);
    return [words, order];
  },
  code: [
    "rank = {ch: i for i, ch in enumerate(order)}",
    "for a, b in zip(words, words[1:]):",
    "    for x, y in zip(a, b):",
    "        if x != y:",
    "            if rank[x] > rank[y]: return False",
    "            break",
    "    else:",
    "        if len(a) > len(b): return False",
    "return True",
  ],

  record([words, order]) {
    const steps = [], rank = (c) => order.indexOf(c), key = (w) => [...w].map((c) => String.fromCharCode(97 + rank(c))).join("");
    // Reference answer: translate to our alphabet and compare whole words.
    const plain = words.every((w, i) => i === 0 || key(words[i - 1]) <= key(w));
    let answer = true, ok = 0;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, ok, ...extra });

    push(0, ["Từ điển của người ngoài hành tinh", "An alien dictionary"], ["Họ dùng cùng 26 chữ cái nhưng <b>thứ tự khác</b>. Các từ này đã xếp đúng theo thứ tự của họ chưa?", "They use the same 26 letters in <b>a different order</b>. Are these words sorted their way?"]);
    push(0, plain ? ["Ở đây là đúng", "Here they are"] : ["Ở đây là chưa", "Here they are not"], [`Thứ tự của họ bắt đầu bằng <b>${[...order].slice(0, 6).join(", ")}</b>…`, `Their order starts with <b>${[...order].slice(0, 6).join(", ")}</b>…`]);
    push(1, ["So sánh chuỗi như bình thường?", "Compare strings as usual?"], ["Máy so theo <b>thứ tự a, b, c của chúng ta</b>, nên kết quả sai.", "The computer uses <b>our own a, b, c order</b>, which is wrong here."]);
    push(1, ["Chữ khác nhau đầu tiên quyết định", "The first difference decides"], ["Chỉ cần xét <b>từng cặp từ kề nhau</b>. Nếu không có chữ nào khác thì <b>từ ngắn hơn phải đứng trước</b>.", "Only <b>neighbouring words</b> need checking. With no difference, <b>the shorter word must come first</b>."]);

    push(2, ["Ghi hạng của từng chữ", "Note the rank of each letter"], ["Tra hạng chỉ tốn một bước.", "Looking a rank up takes one step."], { lines: [0] });
    if (words.length === 1) push(2, ["Chỉ có một từ", "There is only one word"], ["Không có cặp nào để so.", "There is no pair to compare."], { lines: [1] });
    for (let i = 0; i + 1 < words.length; i++) {
      const a = words[i], b = words[i + 1];
      let k = 0;
      while (k < a.length && k < b.length && a[k] === b[k]) k++;
      const diff = k < a.length && k < b.length, good = diff ? rank(a[k]) < rank(b[k]) : a.length <= b.length;
      if (good) ok = i + 1;
      push(2, [`“${a}” và “${b}”`, `“${a}” and “${b}”`], diff ? [`Khác nhau ở <b>${a[k]}</b> (hạng ${rank(a[k])}) và <b>${b[k]}</b> (hạng ${rank(b[k])}). ${good ? "Đúng thứ tự." : "<b>Sai thứ tự!</b>"}`, `They differ at <b>${a[k]}</b> (rank ${rank(a[k])}) and <b>${b[k]}</b> (rank ${rank(b[k])}). ${good ? "In order." : "<b>Out of order!</b>"}`] : a === b ? ["Hai từ giống hệt nhau. Không sao.", "The words are equal. That is fine."] : good ? [`“${a}” là phần đầu của “${b}”, ngắn hơn đứng trước. Đúng.`, `“${a}” begins “${b}”, and the shorter one is first. Good.`] : [`“${b}” là phần đầu của “${a}” mà lại đứng sau. <b>Sai!</b>`, `“${b}” begins “${a}” yet comes after it. <b>Wrong!</b>`], { i, k, diff, good, lines: diff ? good ? [1, 2, 3, 5] : [1, 2, 3, 4] : good ? [1, 2, 6] : [1, 2, 6, 7] });
      if (!good) { answer = false; break; }
    }
    if (answer !== plain) throw new Error("recorded run differs from translating");

    push(3, ["Xong", "Done"], answer ? ["Mọi cặp đều đúng. Trả về <b>true</b>.", "Every pair is right. Return <b>true</b>."] : ["Trả về <b>false</b>.", "Return <b>false</b>."], { lines: answer ? [8] : [] });
    push(3, ["Chi phí", "Cost"], ["Mỗi chữ đọc nhiều nhất hai lần: thời gian <b>O(tổng độ dài)</b>. Bảng hạng chỉ có 26 mục.", "Each letter is read at most twice: <b>O(total length)</b> time. The rank table has 26 entries."]);
    push(3, ["Điều nên nhớ", "What to remember"], ["Kề nhau đúng thì <b>cả dãy đúng</b>. Đừng quên trường hợp <b>một từ là phần đầu của từ kia</b>. Bài 269 đi ngược lại: tìm ra thứ tự.", "If neighbours are fine, <b>the whole list is</b>. Do not forget <b>one word beginning the other</b>. 269 goes the other way and finds the order."]);
    return { words, order, answer, steps };
  },

  draw(st, g, { words, order }) {
    const { W } = g, q = Math.min(44, (W - 10) / 13), most = Math.max(...words.map((w) => w.length)), p = Math.min(46, (W - 12) / Math.max(most, 5)), s = p - 6, top = 2 * (q + 2) + 40, Y = (i) => top + s / 2 + i * (p + 6), x0 = W / 2 - (most - 1) / 2 * p, A = st.i !== undefined ? words[st.i] : "", B = st.i !== undefined ? words[st.i + 1] : "", col = st.good ? "g2" : "red";
    [...order].forEach((c, k) => { const now = st.diff && (c === A[st.k] || c === B[st.k]); g.box("o" + c, W / 2 + (k % 13 - 6) * q, 8 + q / 2 + Math.floor(k / 13) * (q + 2), q - 4, q - 4, { t: c, size: q * .5, c: now ? c === A[st.k] ? "g1" : "g3" : "g0", fill: now ? "solid" : "pane", on: now, dim: st.diff && !now && .5 }); });
    words.forEach((w, i) => [...w].forEach((c, k) => { const row = st.i === i || st.i === i + -1, here = row && k === st.k && st.diff, same = row && k < st.k, extra = row && !st.diff && !st.good && st.i === i && k >= st.k; g.box(`w${i}_${k}`, x0 + k * p, Y(i), s, s, { t: c, size: s * .52, c: here ? i === st.i ? "g1" : "g3" : extra ? "red" : same ? "soft" : "g0", fill: here || extra ? "tint" : "pane", on: here || extra, dim: st.i !== undefined && !row && .35 }); }));
    if (st.i !== undefined) { const x = Math.max(8, x0 - s / 2 - 12); g.line("br", x, Y(st.i), x, Y(st.i + 1), { c: col, w: 4 }); }
    g.text("floor", 0, Y(words.length - 1) + s / 2 + 14, "");
  },
};
