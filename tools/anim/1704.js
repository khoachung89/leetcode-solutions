const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1704, Determine if String Halves Are Alike. Only the difference matters. Add 1 for a vowel in the first half and take 1 away for a vowel in the second half; the halves are alike when the balance ends at 0. Capital vowels count too. Viewers play, pause, step or scrub, switch language, change speed and try random strings of 4 to 10 letters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["OpenDoor"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["textbook"] },
    ex1: { name: ["Không có nguyên âm nào", "No vowels at all"], input: ["rhythm"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(2 * r(2, 5), () => "aeiouAEOUbcdkmnrstBKMT"[r(0, 21)]).join("")];
  },
  code: [
    "vowels = set(\"aeiouAEIOU\")",
    "half = len(s) // 2",
    "balance = 0",
    "for i, ch in enumerate(s):",
    "    if ch in vowels:",
    "        balance += 1 if i < half else -1",
    "return balance == 0",
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, h = n / 2, V = [...s].map((c) => "aeiouAEIOU".includes(c)), a = V.slice(0, h).filter(Boolean).length, b = V.slice(h).filter(Boolean).length, answer = a === b;
    const cnt = (t) => (t.match(/[aeiou]/gi) || []).length; if ((cnt(s.slice(0, h)) === cnt(s.slice(h))) !== answer) throw new Error("vowel counts differ");
    const low = (t) => (t.match(/[aeiou]/g) || []).length, la = low(s.slice(0, h)), lb = low(s.slice(h)), caps = la + lb < a + b, sg = (x) => (x > 0 ? "+" : "") + num(x);
    push(0, ["Hai nửa có cùng số nguyên âm không?", "Do both halves have as many vowels?"], ["Cắt đôi chuỗi. Nguyên âm là <b>a, e, i, o, u</b>, kể cả <b>chữ hoa</b>.", "Cut the string in half. The vowels are <b>a, e, i, o, u</b>, <b>capitals</b> included."], {});
    push(0, answer ? ["Đáp án: đúng", "The answer: true"] : ["Đáp án: sai", "The answer: false"], answer ? (a ? [`Mỗi nửa có <b>${num(a)}</b> nguyên âm.`, `Each half has <b>${numE(a)}</b> vowel${es(a)}.`] : ["Mỗi nửa đều có <b>0</b> nguyên âm, vậy là bằng nhau.", "Each half has <b>0</b> vowels, so they are equal."]) : [`Nửa đầu có <b>${num(a)}</b>, nửa sau có <b>${num(b)}</b>.`, `The first half has <b>${numE(a)}</b>, the second <b>${numE(b)}</b>.`], { k: n });
    push(1, ["Chỉ tìm a, e, i, o, u thường?", "Look for lower-case a, e, i, o, u only?"], caps ? [`Các chữ hoa màu đỏ bị bỏ sót: đếm ra ${num(la)} và ${num(lb)}, kết luận <b>${la === lb ? "đúng" : "sai"}</b>${(la === lb) !== answer ? ", <b>ngược</b> với đáp án" : ", lần này may mà không lệch"}.`, `The red capitals are missed: that counts ${numE(la)} and ${numE(lb)}, so <b>${la === lb ? "true" : "false"}</b>${(la === lb) !== answer ? ", the <b>opposite</b> of the answer" : ", right by luck this time"}.`] : ["Ở đây không có nguyên âm viết hoa nên không sao. Gặp chữ như <b>O</b> trong \"OpenDoor\" là đếm sót.", "There are no capital vowels here, so no harm. The <b>O</b> of \"OpenDoor\" would be missed."], { miss: 1 });
    push(1, ["Chỉ cần hiệu của hai nửa", "Only the difference matters"], ["Một biến là đủ: nguyên âm nửa đầu thì <b>+1</b>, nửa sau thì <b>−1</b>. Cuối cùng bằng <b>0</b> nghĩa là hai nửa như nhau.", "One variable is enough: <b>+1</b> for a vowel in the first half, <b>−1</b> in the second. Ending at <b>0</b> means they are alike."], {});
    push(2, ["Hiệu bắt đầu từ 0", "The balance starts at 0"], [`Bỏ sẵn cả 10 nguyên âm, hoa và thường, vào một tập. Nửa đầu dài ${num(h)} chữ.`, `Put all 10 vowels, both cases, in a set. The first half is ${numE(h)} letter${es(h)} long.`], { k: 0, bal: 0, lines: [0, 1, 2] });
    let bal = 0;
    for (let i = 0; i < n; i++) { const first = i < h; if (V[i]) bal += first ? 1 : -1; push(2, V[i] ? [`${s[i]}: nguyên âm, ${first ? "+1" : "−1"}`, `${s[i]}: a vowel, ${first ? "+1" : "−1"}`] : [`${s[i]}: không phải nguyên âm`, `${s[i]}: not a vowel`], V[i] ? [`Nằm ở nửa ${first ? "đầu" : "sau"}. Hiệu giờ là <b>${sg(bal)}</b>.`, `It is in the ${first ? "first" : "second"} half. The balance is now <b>${sg(bal)}</b>.`] : [`Hiệu vẫn là ${sg(bal)}.`, `The balance stays at ${sg(bal)}.`], { k: i + 1, i, bal, lines: V[i] ? [3, 4, 5] : [3, 4] }); }
    end(answer ? ["Hiệu bằng 0: <b>đúng</b>.", "The balance is 0: <b>true</b>."] : [`Hiệu bằng ${sg(a - b)}, khác 0: <b>sai</b>.`, `The balance is ${sg(a - b)}, not 0: <b>false</b>.`], ["Đọc mỗi chữ một lần: <b>O(n)</b>, bộ nhớ O(1).", "Each letter is read once: <b>O(n)</b>, O(1) memory."], ["So hai số lượng? Giữ một biến <b>hiệu</b>: bên này cộng, bên kia trừ. Và nhớ cả <b>chữ hoa</b>.", "Comparing two counts? Keep one <b>difference</b>: add on one side, subtract on the other. And remember <b>capitals</b>."], { k: n, bal: a - b, lines: [6] });
    return { answer, steps, s, n, h, V };
  },

  draw(st, g, { s, n, h, V, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const L = [...s], half = W / 2 - 5, f = (i) => (st.miss ? (V[i] ? (s[i] < "a" ? "red#" : "g2") : "line") : i === st.i ? (V[i] ? "g2#!" : "g1!") : i < (st.k ?? 0) ? (V[i] ? "g2#" : "line") : i < h ? "g0" : "g3"), y0 = y + 8, lx = Math.max(52, half / 2);
    g.text("h1", W / 4 - 1, y0 + 2, ["nửa đầu", "first half"], { size: 13.5, bold: true, c: "g0" }); g.text("h2", W * 3 / 4 + 1, y0 + 2, ["nửa sau", "second half"], { size: 13.5, bold: true, c: "g3" });
    y += 20; const keep = y;
    cells("a", L.slice(0, h), (v, i) => f(i), { x: W / 4 - 1, w: half, max: 44 });
    y = keep; cells("b", L.slice(h), (v, i) => f(h + i), { x: W * 3 / 4 + 1, w: half, max: 44, base: h });
    g.line("cut", W / 2, keep - 14, W / 2, keep + 44, { c: "g1", w: 2.4, dash: true });
    y += 6;
    if (st.bal !== undefined) { const m = Math.max(2, Math.ceil(h)), c = Math.min(34, (W - 30) / (2 * m + 1)), X = (v) => W / 2 + v * c, my = y + 32; g.line("ax", X(-m), my, X(m), my, { c: "line", w: 2 }); for (let v = -m; v <= m; v++) { g.line("tick" + v, X(v), my - 4, X(v), my + 4, { c: "line", w: 2 }); if (v !== st.bal) g.text("tv" + v, X(v), my + 17, v < 0 ? "−" + -v : String(v), { size: 12.5, c: v ? "soft" : "g2", bold: !v }); } g.box("ball", X(st.bal), my, 26, 26, { t: (st.bal < 0 ? "−" : "") + Math.abs(st.bal), size: 14, bold: true, r: 13, ...look(st.bal ? "g1#" : "g2#") }); g.text("bt", W / 2, y + 8, ["hiệu: nửa đầu − nửa sau", "balance: first half − second half"], { size: 13.5, c: "ink" }); y = my + 32; }
    if (st.done) ans(answer ? ["đúng", "true"] : ["sai", "false"]);
    g.text("floor", 0, y, "");
  },
};
