const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 537, Complex Number Multiplication. Cut each text at its only plus sign, then fill a two by two multiplication table. The corner with i times i flips its sign, and equal kinds are added up. Viewers play, pause, step or scrub, switch language, change speed and try random complex numbers with parts from -20 to 20.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["-3+2i", "4+-5i"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["1+1i", "1+1i"] },
    ex1: { name: ["Phần ảo âm", "Negative imaginary parts"], input: ["1+-1i", "1+-1i"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [`${r(-20, 20)}+${r(-20, 20)}i`, `${r(-20, 20)}+${r(-20, 20)}i`];
  },
  code: [
    ["cắt mỗi chuỗi ở dấu + đầu tiên, bỏ chữ i cuối", "cut each text at its first +, drop the final i"],
    ["a, b = hai phần của num1", "a, b = the two parts of num1"],
    ["c, d = hai phần của num2", "c, d = the two parts of num2"],
    ["thực = a · c − b · d", "real = a · c − b · d"],
    ["ảo = a · d + b · c", "imaginary = a · d + b · c"],
    ["trả về \"thực+ảoi\"", "return \"real+imaginaryi\""],
  ],

  record([s, t]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const cut = (x) => { const k = x.indexOf("+"); return [+x.slice(0, k), +x.slice(k + 1, -1), k]; }, [a, b, ks] = cut(s), [c, d, kt] = cut(t), re = a * c - b * d, im = a * d + b * c, z = (v) => (Object.is(v, -0) ? 0 : v), answer = `${z(re)}+${z(im)}i`, p = (v) => (v < 0 ? `(${num(v)})` : num(v)), q = (v) => (v < 0 ? `(${numE(v)})` : numE(v)), S = [s, t], neg = S.find((x) => x.includes("-")), ac = z(a * c), ad = z(a * d), bc = z(b * c), bd = z(b * d);
    push(0, ["Nhân hai số phức viết dạng chữ", "Multiply two complex numbers given as text"], ["Mỗi chuỗi có dạng <b>thực+ảoi</b>. Chữ i là số mà <b>i · i = −1</b>. Trả về tích, viết đúng dạng đó.", "Each text looks like <b>real+imaginaryi</b>. The letter i is the number with <b>i · i = −1</b>. Return the product in the same form."], {});
    push(0, [answer, answer], ["Luôn có dấu +, kể cả khi phần ảo âm.", "There is always a +, even when the imaginary part is negative."], {});
    push(1, ["Cắt chuỗi ở dấu trừ?", "Cut the text at a minus sign?"], [`Dấu trừ có thể đứng <b>đầu chuỗi</b>, đứng <b>sau dấu +</b>, hoặc không có${neg ? `, như trong “${neg}”` : ""}. Còn dấu + thì <b>luôn có đúng một</b>, nằm giữa hai phần.`, `A minus may stand <b>at the start</b>, <b>after the +</b>, or not at all${neg ? `, as in “${neg}”` : ""}. But there is <b>always exactly one +</b>, between the two parts.`], { mi: 1 });
    push(2, ["Cắt ở dấu cộng", "Cut at the plus sign"], [`Bên trái là phần thực, bên phải bỏ chữ i là phần ảo: a = ${num(a)}, b = ${num(b)}, c = ${num(c)}, d = ${num(d)}.`, `Left of it is the real part; right of it, without the i, the imaginary one: a = ${numE(a)}, b = ${numE(b)}, c = ${numE(c)}, d = ${numE(d)}.`], { u: 0, lines: [0, 1, 2] });
    push(2, [`${p(a)} · ${p(c)} = ${num(ac)}`, `${q(a)} · ${q(c)} = ${numE(ac)}`], ["Nhân từng phần với từng phần, được <b>bảng 2 × 2</b>. Thực nhân thực là số thực.", "Multiply every part by every part: a <b>2 × 2 table</b>. Real times real is real."], { u: 1, lines: [3] });
    push(2, ["Thực nhân ảo thì còn chữ i", "Real times imaginary keeps the i"], [`${p(a)} · ${p(d)} = <b>${num(ad)}</b> và ${p(b)} · ${p(c)} = <b>${num(bc)}</b>, đều kèm i.`, `${q(a)} · ${q(d)} = <b>${numE(ad)}</b> and ${q(b)} · ${q(c)} = <b>${numE(bc)}</b>, both with an i.`], { u: 3, lines: [4] });
    push(2, ["Ảo nhân ảo thì đổi dấu", "Imaginary times imaginary flips the sign"], [`${p(b)}i · ${p(d)}i = ${num(bd)} · i · i. Vì i · i = −1 nên thành số thực <b>${num(z(-bd))}</b>.`, `${q(b)}i · ${q(d)}i = ${numE(bd)} · i · i. Since i · i = −1, it is the real number <b>${numE(z(-bd))}</b>.`], { u: 4, lines: [3] });
    push(2, ["Cộng các ô cùng loại", "Add cells of the same kind"], [`Thực (xanh lá): ${num(ac)} + ${p(z(-bd))} = <b>${num(z(re))}</b>. Ảo (cam): ${num(ad)} + ${p(bc)} = <b>${num(z(im))}</b>.`, `Real (green): ${numE(ac)} + ${q(z(-bd))} = <b>${numE(z(re))}</b>. Imaginary (orange): ${numE(ad)} + ${q(bc)} = <b>${numE(z(im))}</b>.`], { u: 5, lines: [3, 4] });
    push(2, ["Ghép lại thành chuỗi", "Put the text together"], [`Phần thực, dấu <b>+</b>, phần ảo, chữ <b>i</b>: ${answer}.`, `Real part, a <b>+</b>, imaginary part, the letter <b>i</b>: ${answer}.`], { u: 5, lines: [5] });
    end([`Tích là <b>${answer}</b>.`, `The product is <b>${answer}</b>.`], ["Đọc hai chuỗi một lần, bốn phép nhân: <b>O(độ dài)</b>.", "Read both texts once, four multiplications: <b>O(length)</b>."], ["Đọc chuỗi: tìm ký tự <b>luôn có và chỉ có một</b> để cắt.", "Parsing: cut at the character that is <b>always there, exactly once</b>."], { u: 5 });
    return { answer, steps, S, K: [ks, kt], P: [a, b, c, d], M: [ac, ad, bc, z(-bd)], bd, sum: [z(re), z(im)], answer };
  },

  draw(st, g, { S, K, P, M, sum, answer }) {
    const { W } = g;
    let y = 0;
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const mi = (v) => String(v).replace("-", "−"), vi = (v) => (v < 0 ? `(${mi(v)})` : mi(v)) + "i"; S.forEach((s, w) => { const n = s.length, cw = Math.min(28, (W - 20) / n), x0 = (W - n * cw) / 2; [...s].forEach((c, i) => { const plus = i === K[w], im = i > K[w] && i < n - 1; const cl = st.u == null ? (st.mi && c === "-" ? "red" : st.mi && plus ? "g2" : "") : plus ? "soft" : im ? "g1" : i < K[w] ? "g2" : "soft"; g.box("s" + w + "_" + i, x0 + (i + 0.5) * cw, y + 16, cw - 3, 30, { t: c === "-" ? "−" : c, size: 16, bold: true, r: 5, c: cl || "soft", fill: cl && !(st.u != null && (plus || i === n - 1)) ? "tint" : "none", on: !!st.mi && (plus || c === "-") }); }); y += 38; if (!w) { g.text("x", W / 2, y + 5, "×", { size: 16, c: "soft" }); y += 12; } });
    y += 12; const cw = Math.min(96, (W - 90) / 2), xc = W / 2 + 22, X = (j) => xc + (j - 0.5) * (cw + 6), Y0 = y + 40, Y = (i) => Y0 + i * 44; if (st.u != null) { g.text("tc0", X(0), y + 6, mi(P[2]), { size: 16, bold: true, c: "g2" }); g.text("tc1", X(1), y + 6, vi(P[3]), { size: 16, bold: true, c: "g1" }); g.text("tr0", X(0) - cw / 2 - 12, Y(0), mi(P[0]), { size: 16, bold: true, c: "g2", a: "end" }); g.text("tr1", X(0) - cw / 2 - 12, Y(1), vi(P[1]), { size: 16, bold: true, c: "g1", a: "end" }); const need = [1, 3, 3, 4]; for (let k = 0; k < 4; k++) { const vis = st.u >= need[k], rl = k === 0 || k === 3, now = st.u === need[k] && !st.done; g.box("m" + k, X(k % 2), Y(k >> 1), cw, 38, { t: vis ? mi(M[k]) + (rl ? "" : "i") : "", size: 17, bold: true, r: 7, c: vis ? (rl ? "g2" : "g1") : "line", fill: vis ? "tint" : "none", on: vis && now }); } }
    y = Y(1) + 34; if (st.u === 5) { g.text("sr", W / 2 - 10, y + 6, [`thực = ${mi(sum[0])}`, `real = ${mi(sum[0])}`].map(String)[0] && g.t([`thực = ${mi(sum[0])}`, `real = ${mi(sum[0])}`]), { size: 15, bold: true, c: "g2", a: "end" }); g.text("si", W / 2 + 10, y + 6, g.t([`ảo = ${mi(sum[1])}`, `imaginary = ${mi(sum[1])}`]), { size: 15, bold: true, c: "g1", a: "start" }); } y += 18;
    if (st.done) ans([answer, answer]);
    g.text("floor", 0, y, "");
  },
};
