const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3897, Maximum Value of Concatenated Binary Segments. Two segments are ordered by which way of joining them reads larger, which boils down to all-ones segments first, then more ones, then fewer zeros. Viewers play, pause, step or scrub, switch language, change speed and try random segments. It reads like a sorting by exchange argument visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 1, 2, 3], [2, 0, 1, 1]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2], [1, 0]] },
    zeros: { name: ["Có đoạn toàn 0", "With an all-zero one"], input: [[0, 2, 1], [1, 0, 1]] },
  },
  random() {
    const n = 3 + Math.floor(Math.random() * 2), a = [], b = []; for (let i = 0; i < n; i++) { const x = Math.floor(Math.random() * 4); a.push(x); b.push(x ? Math.floor(Math.random() * 3) : 1 + Math.floor(Math.random() * 2)); }
    return [a, b];
  },
  code: [
    ["# A trước B khi AB >= BA", "# A before B when AB >= BA"],
    "order = sorted(range(n), key = (",
    ["    nums0[i] > 0,     # toàn số 1 đứng đầu", "    nums0[i] > 0,     # all ones come first"],
    ["    -nums1[i],        # rồi nhiều số 1 hơn", "    -nums1[i],        # then more ones"],
    ["    nums0[i]))        # rồi ít số 0 hơn", "    nums0[i]))        # then fewer zeros"],
    "for i in order:",
    ["    mỗi số 1: value = (2*value + 1) % MOD", "    each 1: value = (2*value + 1) % MOD"],
    ["    mỗi số 0: value = 2*value % MOD", "    each 0: value = 2*value % MOD"],
  ],

  record([ones, zeros]) {
    const n = ones.length, steps = [], T = ones.reduce((a, b) => a + b, 0) + zeros.reduce((a, b) => a + b, 0), pic = n <= 6 && T <= 18, seg = (i) => "1".repeat(ones[i]) + "0".repeat(zeros[i]), M = 1000000007n, push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text, ...extra }); };
    const order = ones.map((_, i) => i).sort((a, b) => (zeros[a] > 0) - (zeros[b] > 0) || ones[b] - ones[a] || zeros[a] - zeros[b]), val = (ix) => { let v = 0n; for (const i of ix) { for (let z = 0; z < ones[i]; z++) v = (v * 2n + 1n) % M; for (let z = 0; z < zeros[i]; z++) v = v * 2n % M; } return Number(v); }, answer = val(order), join = (ix) => ix.map(seg).join("");
    if (n <= 6) { let best = ""; const go = (left, s) => { if (!left.length) { if (s > best) best = s; return; } left.forEach((i, k) => go(left.filter((_, z) => z !== k), s + seg(i))); }; go([...order], ""); if (best !== join(order)) throw new Error("the sorted order differs from trying every order"); }
    const lazy = ones.map((_, i) => i).sort((a, b) => ones[b] - ones[a] || zeros[a] - zeros[b]), bad = pic && join(lazy) !== join(order), find = (f, x) => { if (pic) for (const a of order) for (const b of order) if (a !== b && f(a, b)) return [seg(a), seg(b)]; return x; }, duel = ([a, b]) => { const s = a + b, t = b + a; let k = 0; while (k < s.length && s[k] === t[k]) k++; return { pair: [a, b], diff: k }; }, P1 = find((a, b) => !zeros[a] && zeros[b] && ones[b], ["1", "110"]), P2 = find((a, b) => zeros[a] && zeros[b] && ones[a] > ones[b], ["1110", "10"]), P3 = find((a, b) => zeros[a] && ones[a] && ones[a] === ones[b] && zeros[a] < zeros[b], ["10", "100"]), dec = (ix) => pic ? parseInt(join(ix), 2) : null;

    push(0, ["Nối các đoạn 1 và 0", "Join pieces of ones and zeros"], ["Mỗi đoạn gồm vài số 1 rồi vài số 0. Được đổi thứ tự các đoạn, nhưng không được cắt hay lật đoạn nào.", "Each piece is some ones followed by some zeros. The pieces may be reordered, but not cut or flipped."]);
    push(0, ["Số nhị phân lớn nhất", "The largest binary number"], pic ? [`Thứ tự tốt nhất cho <b>${join(order)}</b>, bằng <b>${answer}</b> trong hệ mười.`, `The best order gives <b>${join(order)}</b>, which is <b>${answer}</b> in decimal.`] : [`Số thật rất dài, nên chỉ trả lời phần dư khi chia cho 10⁹ + 7: <b>${answer}</b>.`, `The real number is very long, so we answer its remainder by 10⁹ + 7: <b>${answer}</b>.`], { row: order });
    push(1, ["Đoạn nhiều số 1 nhất lên đầu?", "The piece with most ones first?"], bad ? [`Cách này được ${join(lazy)} = <b>${dec(lazy)}</b>, nhỏ hơn <b>${answer}</b>. Đoạn <b>toàn số 1</b> dù ngắn vẫn nên đứng trước, vì nó nối dài dãy 1 ở đầu.`, `That gives ${join(lazy)} = <b>${dec(lazy)}</b>, smaller than <b>${answer}</b>. A piece of <b>only ones</b>, however short, should lead, as it lengthens the opening run.`] : ["Ở đây tình cờ đúng. Nhưng một đoạn <b>toàn số 1</b> dù ngắn vẫn nên đứng trước, vì nó nối dài dãy 1 ở đầu.", "Here that happens to be right. But a piece of <b>only ones</b>, however short, should lead, as it lengthens the opening run."], { row: lazy, bad });
    push(1, ["Thử mọi thứ tự?", "Try every order?"], ["n đoạn có n! thứ tự. Chỉ 20 đoạn đã hơn <b>2 tỉ tỉ</b> cách.", "n pieces have n! orders. Just 20 pieces already give over <b>2 billion billion</b>."]);
    push(2, ["So từng cặp: AB hay BA?", "Compare pairs: AB or BA?"], ["Nối kiểu nào cũng <b>cùng độ dài</b>, nên số lớn hơn là số có 1 sớm hơn ở <b>chỗ khác nhau đầu tiên</b>. Đoạn A đứng trước B khi AB không nhỏ hơn BA.", "Either way the length is <b>the same</b>, so the larger number is the one with a 1 at the <b>first difference</b>. Piece A goes before B when AB is not smaller than BA."], { ...duel(P2), lines: [0] });
    push(2, ["Luật 1: toàn số 1 đứng đầu", "Rule 1: only ones come first"], [`${P1[0]} đứng trước ${P1[1]}: dãy 1 ở đầu dài thêm mà không mất gì.`, `${P1[0]} goes before ${P1[1]}: the opening run of ones grows at no cost.`], { ...duel(P1), lines: [1, 2] });
    push(2, ["Luật 2: nhiều số 1 hơn đứng trước", "Rule 2: more ones come first"], [`${P2[0]} đứng trước ${P2[1]}: ở chỗ khác nhau đầu tiên, dãy trên vẫn còn 1 mà dãy dưới đã là 0.`, `${P2[0]} goes before ${P2[1]}: at the first difference the upper row still has 1 while the lower already has 0.`], { ...duel(P2), lines: [3] });
    push(2, ["Luật 3: ít số 0 hơn đứng trước", "Rule 3: fewer zeros come first"], [`${P3[0]} đứng trước ${P3[1]}: cùng số lượng 1, đoạn ít 0 hơn cho dãy 1 kế tiếp <b>bắt đầu sớm hơn</b>.`, `${P3[0]} goes before ${P3[1]}: with equal ones, fewer zeros let the next run of ones <b>start sooner</b>.`], { ...duel(P3), lines: [4] });
    if (pic) order.forEach((i, z) => { const rest = order.slice(z), nx = order[z + 1], why = !zeros[i] ? ["toàn số 1 nên đi trước mọi đoạn có 0", "only ones, so it precedes every piece with a zero"] : nx === undefined ? ["đoạn cuối cùng", "the last piece"] : ones[nx] < ones[i] ? [`còn nhiều số 1 nhất (${ones[i]})`, `it has the most ones left (${ones[i]})`] : zeros[nx] > zeros[i] ? [`cùng ${ones[i]} số 1, nhưng ít số 0 hơn`, `equal ones (${ones[i]}) but fewer zeros`] : ["bằng với đoạn kế, đặt trước hay sau như nhau", "same as the next one, so either order is fine"], v0 = val(order.slice(0, z)), v1 = val(order.slice(0, z + 1)); push(2, [`Đặt ${seg(i)}`, `Place ${seg(i)}`], [`Chọn ${seg(i)}: ${why[0]}. Mỗi số nối vào thì nhân đôi rồi cộng số đó: ${v0} → <b>${v1}</b>.`, `Choose ${seg(i)}: ${why[1]}. Each new digit doubles the value and adds itself: ${v0} → <b>${v1}</b>.`], { row: order.slice(0, z + 1), last: i, value: v1, lines: [zeros[i] ? ones[nx] === ones[i] ? 4 : 3 : 2, 5, 6, 7] }); });
    push(3, [`Đáp án: ${answer}`, `Answer: ${answer}`], pic ? [`<b>${join(order)}</b> là số lớn nhất, bằng ${answer}.`, `<b>${join(order)}</b> is the largest, equal to ${answer}.`] : ["Đây là phần dư khi chia cho 10⁹ + 7.", "This is the remainder by 10⁹ + 7."], { row: order, value: answer, lines: [5] });
    push(3, ["Chi phí", "Cost"], ["Xếp thứ tự rồi đọc hết các số 0 và 1: <b>O(n log n + L)</b>, L nhiều nhất 200.000. Bộ nhớ O(n).", "Sort, then read all the zeros and ones: <b>O(n log n + L)</b>, with L at most 200,000. Memory is O(n)."], { row: order, value: answer });
    push(3, ["Điều nên nhớ", "What to remember"], ["Bài nối để được số lớn nhất: xếp theo luật <b>“AB có lớn hơn BA không”</b>. Rồi thử rút luật đó thành một khóa đơn giản để so cho nhanh.", "To join pieces into the largest number, sort by <b>“is AB larger than BA”</b>. Then try to turn that rule into a simple key that is quick to compare."], { row: order, value: answer });
    return { ones, zeros, n, T, pic, answer, steps };
  },

  draw(st, g, { ones, zeros, n, T, pic }) {
    const { W } = g, side = W >= 640; if (!pic) { g.text("big", W / 2, 60, [`${n} đoạn, tổng ${T} chữ số`, `${n} pieces, ${T} digits in all`], { size: 16, c: "soft" }); g.text("floor", 0, 120, ""); return; }
    const gap = 8, C = ["g0", "g1", "g3", "g4", "g2", "g0"], bits = (i) => "1".repeat(ones[i]) + "0".repeat(zeros[i]), u = Math.min(side ? 32 : 25, (W - 8 - gap * (n - 1)) / T), small = { size: side ? 14 : 12.5, c: "soft" };
    const line = (key, list, y, o) => { let x = W / 2 - (T * u + gap * (n - 1)) / 2; if (o.fit) { const len = list.reduce((a, i) => a + bits(i).length, 0); x = W / 2 - (len * u + gap * (list.length - 1)) / 2; } list.forEach((i) => { const s = bits(i), used = o.used?.includes(i); g.box(key + "b" + i, x + s.length * u / 2, y, s.length * u + 4, 36, { c: o.c || C[i % 6], fill: "tint", r: 7, layer: 0, on: o.last === i, dim: used && .5 }); [...s].forEach((ch, k) => g.box(`${key}${i}-${k}`, x + (k + .5) * u, y, u - 3, 27, { t: ch, size: Math.min(16, u * .7), bold: ch === "1", r: 4, c: o.c || C[i % 6], fill: ch === "1" ? "solid" : "pane", dim: used && .4 })); x += s.length * u + gap; }); };
    g.text("ct", W / 2, 12, ["các đoạn đã cho", "the given pieces"], small); line("s", ones.map((_, i) => i), 42, { used: st.row });
    if (st.pair) {
      const [A, B] = st.pair, L = A.length + B.length, w = Math.min(side ? 32 : 25, (W - 60) / L), x0 = W / 2 - L * w / 2 + 16; [[A, B, "AB"], [B, A, "BA"]].forEach(([p, q, name], r) => { const y = 110 + r * 42; g.text("nm" + r, x0 - 20, y, name, { size: 16, bold: true, c: r ? "soft" : "g2" }); [...(p + q)].forEach((ch, k) => { const mine = k < p.length === (r === 0), dif = k === st.diff; g.box(`p${r}-${k}`, x0 + (k + .5) * w, y, w - 3, 30, { t: ch, size: Math.min(16, w * .7), bold: ch === "1" || dif, r: 4, c: dif ? r ? "red" : "g2" : mine ? "g0" : "g1", fill: dif ? "solid" : "tint", dim: k > st.diff && .5 }); }); });
      g.text("cap", W / 2, 182, ["xanh lá, đỏ: chỗ khác nhau đầu tiên", "green, red: the first difference"], small);
    } else if (st.row) { g.text("cr", W / 2, 92, ["nối lại", "joined"], small); line("r", st.row, 122, { fit: true, last: st.last, c: st.bad ? "red" : undefined }); if (st.value !== undefined) g.text("val", W / 2, 164, [`giá trị: ${st.value}`, `value: ${st.value}`], { size: 17, bold: true, c: "g2" }); }
    g.text("floor", 0, 196, "");
  },
};
