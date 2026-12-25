const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4098, Minimize the Maximum Value of GCD-Connected Array. Build a strictly rising array in which neighbours always share a factor and one position is fixed. Even numbers walk in steps of 2; an odd number first jumps by its smallest prime factor to become even. Viewers play, pause, step or scrub, switch language, change speed and try random inputs.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [6, 2, 15] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [4, 2, 8] },
    ex1: { name: ["Không đủ chỗ phía trước", "No room in front"], input: [5, 3, 9] },
    ex2: { name: ["Bất khả thi", "Impossible"], input: [2, 1, 3] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(2, 7); return [n, r(0, n - 1), r(1, 40)];
  },
  code: [
    ["value = 1: return −1", "value = 1: return −1"],
    ["p = ước nguyên tố nhỏ nhất của value", "p = smallest prime factor of value"],
    ["phía trước chứa được: chẵn value/2 − 1 số, lẻ (value − p)/2 số", "room in front: even value/2 − 1 numbers, odd (value − p)/2"],
    ["nếu ít hơn index: return −1", "if that is less than index: return −1"],
    ["m = n − 1 − index      # số ô phía sau", "m = n − 1 − index      # cells after it"],
    ["value chẵn (hoặc m = 0): return value + 2m", "value even (or m = 0): return value + 2m"],
    ["value lẻ: return value + p + 2(m − 1)", "value odd: return value + p + 2(m − 1)"],
  ],

  record([n, at, V]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    let p = V; for (let f = 2; f * f <= V; f++) if (V % f === 0) { p = f; break; } const ev = V % 2 === 0, room = V === 1 ? 0 : ev ? V / 2 - 1 : (V - p) / 2, m = n - 1 - at, ok = V > 1 && room >= at, last = !m ? V : ev ? V + 2 * m : V + p + 2 * (m - 1), answer = ok ? last : -1;
    const small = n <= 10, R = Array(n < 12 ? n : 0).fill(null); if (small) { R[at] = V; for (let i = at + 1; i < n; i++) R[i] = R[i - 1] + (R[i - 1] % 2 ? p : 2); for (let i = at - 1; i >= 0; i--) { const x = R[i + 1] - (R[i + 1] % 2 ? p : 2); R[i] = x >= 2 && V > 1 ? x : null; } }
    const W1 = ok ? [`Số cuối nhỏ nhất là <b>${num(answer)}</b>.`, `The smallest possible last number is <b>${numE(answer)}</b>.`] : ["Không dựng được: trả về <b>−1</b>.", "It cannot be built: return <b>−1</b>."], show = (a, b) => R.map((v, i) => (i === at || i >= a && i <= b ? v : null));
    push(0, ["Dãy tăng, hai số kề có ước chung", "Rising, and neighbours share a factor"], [`Xếp ${num(n)} số tăng ngặt, hai số liền nhau có <b>ước chung lớn hơn 1</b>, và ô ${num(at)} phải là <b>${num(V)}</b>.`, `Write ${numE(n)} strictly rising numbers whose neighbours <b>share a factor above 1</b>, with cell ${numE(at)} equal to <b>${numE(V)}</b>.`], { v: show(1, 0) });
    push(0, ["Số cuối nhỏ nhất có thể?", "How small can the last one be?"], W1, { v: ok ? R : show(1, 0) });
    push(1, ["Tăng từng 1 một?", "Go up by 1 each time?"], [`Hai số liên tiếp như ${V} và ${V + 1} <b>không bao giờ có ước chung</b> nào ngoài 1. Mỗi bước phải ít nhất 2.`, `Two consecutive numbers such as ${V} and ${V + 1} <b>never share a factor</b> above 1. Every step is at least 2.`], { v: show(1, 0) });
    push(1, ["Dò từng số?", "Search number by number?"], ["n và value lên tới <b>một tỉ</b>. Phải tìm công thức.", "n and value go up to <b>one billion</b>. We need a formula."], { v: show(1, 0) });
    push(2, ["Số chẵn: cứ bước 2", "Even numbers: steps of 2"], ["Mọi số chẵn đều chia hết cho 2, nên từ số chẵn cứ <b>cộng 2 mãi</b>. Không bước nào ngắn hơn được.", "All even numbers share the factor 2, so from an even number <b>keep adding 2</b>. No step can be shorter."], { v: show(1, 0), lines: [1] });
    push(2, ev ? [`${V} là số chẵn`, `${V} is even`] : V === 1 ? ["Số 1 không có bạn", "The number 1 has no partner"] : [`${V} là số lẻ: bước đầu dài ${p}`, `${V} is odd: the first step is ${p}`], ev ? ["Cả hai phía đều đi bước 2.", "Both sides walk in steps of 2."] : V === 1 ? ["Số 1 không có ước chung lớn hơn 1 với ai, nên không dựng được.", "1 shares no factor above 1 with anything, so nothing can be built."] : [`Số kế tiếp phải cách nó một bội của một ước nguyên tố. Ước nhỏ nhất là <b>${p}</b>, và ${V} ± ${p} là số <b>chẵn</b>, từ đó lại đi bước 2.`, `The next number must differ by a multiple of one of its prime factors. The smallest is <b>${p}</b>, and ${V} ± ${p} is <b>even</b>, so steps of 2 follow.`], { v: small ? show(at - 1, at + 1) : show(1, 0), lines: V === 1 ? [0] : [1] });
    if (V > 1) { push(2, ["Phía trước có đủ chỗ không?", "Is there room in front?"], [`Đi lùi xuống tới số 2 thì được nhiều nhất <b>${num(room)}</b> số, mà cần <b>${num(at)}</b>. ${ok ? "Đủ." : "<b>Không đủ</b>, nên −1."}`, `Walking down to 2 gives at most <b>${numE(room)}</b> number${es(room)}, and <b>${numE(at)}</b> ${at === 1 ? "is" : "are"} needed. ${ok ? "Enough." : "<b>Not enough</b>, so −1."}`], { v: show(0, at), bad: !ok, lines: [2, 3] }); if (ok) push(2, m ? [`Phía sau còn ${num(m)} ô`, `${numE(m)} cell${es(m)} after it`] : ["Phía sau không còn ô nào", "No cell after it"], m ? [ev ? `${V} + 2 × ${m} = <b>${num(last)}</b>.` : `${V} + ${p} + 2 × ${m - 1} = <b>${num(last)}</b>.`, ev ? `${V} + 2 × ${m} = <b>${numE(last)}</b>.` : `${V} + ${p} + 2 × ${m - 1} = <b>${numE(last)}</b>.`] : [`Chính ${num(V)} là số cuối.`, `${numE(V)} itself is the last number.`], { v: R, lines: [4, ev || !m ? 5 : 6] }); }
    end(W1, ["Chỉ cần tìm ước nguyên tố nhỏ nhất: khoảng <b>31.000</b> phép thử cho số một tỉ.", "Only the smallest prime factor is needed: about <b>31,000</b> trials for a billion."], ["Hỏi <b>bước ngắn nhất có thể</b> từ mỗi loại số. Khi mọi bước đều ngắn nhất thì kết quả cũng nhỏ nhất.", "Ask for the <b>shortest possible step</b> from each kind of number. If every step is shortest, so is the total."], { v: ok ? R : show(1, 0), lines: ok ? [ev || !m ? 5 : 6] : [V === 1 ? 0 : 3] });
    return { answer, steps, at };
  },

  draw(st, g, { at, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const v = st.v; note("cap", ["số trong mảng, và bước nhảy giữa hai số kề", "the numbers, and the step between neighbours"]); const top = y + 26; y = top; const c = cells("a", v.map((x) => x ?? "?"), (x, i) => (i === at ? "g3#" : x === "?" ? "~" + (st.bad && i < at ? "red" : "") : x % 2 ? "g1" : "g0"));
    v.forEach((x, i) => { if (i && x !== null && v[i - 1] !== null) { const d = x - v[i - 1], a = c.X(i - 1), b = c.X(i); g.line("s" + i, a, top, b, top, { bend: 9, c: d > 2 ? "g1" : "g0", w: 2.5 }); g.text("d" + i, (a + b) / 2, top - 18, "+" + d, { size: 13.5, bold: true, c: d > 2 ? "g1" : "g0" }); } });
    note("lg", ["tím: ô cố định, xanh: số chẵn, cam: số lẻ", "purple: fixed cell, blue: even, orange: odd"]);
    if (st.done) ans([`đáp án ${answer < 0 ? "−1" : answer}`, `answer ${answer < 0 ? "−1" : answer}`]);
    g.text("floor", 0, y, "");
  },
};
