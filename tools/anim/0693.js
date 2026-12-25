const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 693, Binary Number with Alternating Bits. Shifting by one and taking XOR turns alternating bits into a solid row of ones. Viewers play, pause, step or scrub, switch language, change speed and try random numbers. It reads like a bit manipulation visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [10] },
    no: { name: ["Không xen kẽ", "Not alternating"], input: [11] },
    big: { name: ["Dài hơn", "A longer one"], input: [341] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n); return [Math.random() < .4 ? parseInt("10101010101".slice(0, 2 + f(9)), 2) : 1 + f(500)]; },
  code: [
    "x = n ^ (n >> 1)",
    "return x & (x + 1) == 0",
  ],

  record([n]) {
    const b = n.toString(2), clash = [...b].findIndex((c, i) => i && c === b[i - 1]), plain = clash < 0, steps = [];
    // Plain arithmetic, so 31 bits never overflow.
    const half = Math.floor(n / 2), bits = (v) => v.toString(2), x = parseInt([...b].map((c, i) => c === (i ? b[i - 1] : "0") ? "0" : "1").join(""), 2), next = x + 1, L = Math.max(b.length, bits(next).length), pad = (v) => bits(v).padStart(L, "0"), both = [...pad(x)].map((c, i) => c === "1" && pad(next)[i] === "1" ? "1" : "0").join("");
    const rows = [pad(n), pad(half), pad(x), pad(next), both], answer = !both.includes("1");
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, upto: 1, ...extra });

    push(0, [`Các bit của ${n} có xen kẽ không?`, `Do the bits of ${n} alternate?`], [`${n} viết nhị phân là <b>${b}</b>. Hai bit cạnh nhau phải <b>luôn khác nhau</b>.`, `In binary, ${n} is <b>${b}</b>. Neighbouring bits must <b>always differ</b>.`]);
    push(0, plain ? ["Ở đây là có", "Here the answer is yes"] : ["Ở đây là không", "Here the answer is no"], plain ? ["Không có hai bit cạnh nhau nào giống nhau.", "No two neighbours are equal."] : [`Có hai bit <b>${b[clash]}${b[clash]}</b> đứng cạnh nhau.`, `Two equal bits stand together: <b>${b[clash]}${b[clash]}</b>.`], { clash: plain ? undefined : L - b.length + clash, fine: plain });
    push(1, ["So từng cặp bit cạnh nhau?", "Compare each pair of neighbours?"], [`Đúng và dễ hiểu, cần ${b.length} vòng lặp. Có cách so <b>tất cả cùng lúc</b>.`, `Right and simple, with ${b.length} round${b.length === 1 ? "" : "s"}. But we can compare them <b>all at once</b>.`]);
    push(1, ["Dịch sang phải một bậc", "Shift right by one"], ["Khi đó mỗi bit nằm ngay dưới <b>hàng xóm của nó</b>. XOR cho <b>1 khi khác nhau</b>: xen kẽ thì ra <b>toàn số 1</b>.", "Then each bit lies under <b>its neighbour</b>. XOR gives <b>1 when they differ</b>: alternating bits give <b>all ones</b>."], { upto: 2 });

    push(2, ["n và n dịch phải 1", "n and n shifted by 1"], [`${n} và ${half}.`, `${n} and ${half}.`], { upto: 2, lines: [0] });
    push(2, ["XOR hai hàng", "XOR the two rows"], bits(x).includes("0") ? [`Được <b>${bits(x)}</b>, có số 0 ở giữa: chỗ đó hai bit giống nhau.`, `The result <b>${bits(x)}</b> has a 0 inside: two equal bits met there.`] : [`Được <b>${bits(x)}</b>: toàn số 1.`, `The result is <b>${bits(x)}</b>: all ones.`], { upto: 3, now: 2, lines: [0] });
    push(2, ["Làm sao biết toàn số 1?", "How to tell it is all ones?"], [`Cộng thêm 1. Toàn số 1 thì <b>nhớ lan tới hết</b> và thành 1000…0. Ở đây ra <b>${bits(next)}</b>.`, `Add 1. With all ones the <b>carry runs through</b> and leaves 1000…0. Here we get <b>${bits(next)}</b>.`], { upto: 4, now: 3, lines: [1] });
    push(2, ["AND x với x + 1", "AND x with x + 1"], answer ? ["Không có cột nào cùng là 1: <b>bằng 0</b>.", "No column has two ones: <b>it is 0</b>."] : ["Vẫn còn cột cùng là 1: <b>khác 0</b>.", "Some column has two ones: <b>it is not 0</b>."], { upto: 5, now: 4, lines: [1] });
    if (answer !== plain) throw new Error("recorded run differs from comparing neighbours");

    const end = { upto: 5, now: 4, end: true };
    push(3, ["Xong", "Done"], [`Trả về <b>${answer}</b>.`, `Return <b>${answer}</b>.`], { ...end, lines: [1] });
    push(3, ["Chi phí", "Cost"], ["Vài phép tính trên bit: thời gian <b>O(1)</b>, bộ nhớ <b>O(1)</b>.", "A few bit operations: <b>O(1)</b> time, <b>O(1)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["<b>n ^ (n &gt;&gt; 1)</b> so mọi cặp bit cạnh nhau. <b>x &amp; (x + 1) == 0</b> kiểm tra x có dạng toàn số 1.", "<b>n ^ (n &gt;&gt; 1)</b> compares all neighbours. <b>x &amp; (x + 1) == 0</b> tests for all ones."], end);
    return { rows, L, answer, steps };
  },

  draw(st, g, { rows, L, answer }) {
    const { W } = g, p = Math.min(46, (W - 12) / Math.max(L, 5)), s = p - Math.min(5, p * .12), rh = Math.max(s, 20) + 32, X = (i) => W / 2 + (i - (L - 1) / 2) * p, Y = (r) => 32 + Math.max(s, 20) / 2 + r * rh, names = ["n", ["n dịch phải 1", "n shifted right"], "x = n XOR (n >> 1)", "x + 1", "x AND (x + 1)"], cols = ["g0", "g1", "g2", "g3", "g4"];
    rows.slice(0, st.upto).forEach((row, r) => {
      const verdict = r === 4, col = verdict ? answer ? "g2" : "red" : cols[r], lead = row.indexOf("1");
      g.text("l" + r, W / 2, Y(r) - Math.max(s, 20) / 2 - 11, names[r], { size: 14, c: col });
      [...row].forEach((c, i) => { const zero = r === 2 && c === "0" && i > lead, hit = r === 0 && (i === st.clash || i === st.clash - 1); g.box(`b${r}-${i}`, X(i), Y(r), s, Math.max(s, 20), { t: c, size: Math.max(8, s * .54), c: zero || hit ? "red" : r === 0 && st.fine ? "g2" : c === "1" ? col : "soft", fill: c === "1" || zero || hit ? "tint" : "pane", on: hit, dim: st.now > r && st.now === 4 && r < 2 && .5 }); });
    });
    g.text("floor", 0, Y(4) + s / 2 + 14, "");
  },
};
