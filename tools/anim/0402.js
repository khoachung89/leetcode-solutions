const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 402, Remove K Digits. The leftmost digit counts most, so whenever a smaller digit arrives it should push out the larger ones just before it. Keep the digits on a stack that never falls, and cut from the end if removals are left. Viewers play, pause, step or scrub, switch language, change speed and try random numbers of four to nine digits.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["4150283", 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["1432219", 3] },
    ex1: { name: ["Chữ số tăng dần", "Rising digits"], input: ["12345", 2] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(4, 9); let s = String(r(1, 9)); while (s.length < n) s += r(0, 2) ? r(0, 9) : r(0, 2); return [s, r(1, Math.min(4, n - 1))];
  },
  code: [
    ["chồng = rỗng", "stack = empty"],
    ["với mỗi chữ số c:", "for each digit c:"],
    ["    còn lượt xóa và đỉnh chồng > c:     lấy đỉnh ra (xóa nó)", "    removals left and top of stack > c:     pop the top (remove it)"],
    ["    đặt c lên chồng", "    push c"],
    ["còn lượt xóa:     cắt bớt ở cuối", "removals left:     cut from the end"],
    ["bỏ các số 0 ở đầu,     rỗng thì trả về 0", "drop leading zeros,     return 0 if nothing is left"],
  ],

  record([s, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, S = [], q = []; let kk = k; for (let i = 0; i < n; i++) { const pop = []; while (kk && q.length && s[q.at(-1)] > s[i]) { pop.push(q.pop()); kk--; } q.push(i); S.push({ i, pop, q: [...q], kk }); } const cut = kk ? q.splice(q.length - kk, kk) : [], raw = q.map((i) => s[i]).join(""), answer = raw.replace(/^0+/, "") || "0", z = raw.length - raw.replace(/^0+/, "").length, sm = n <= 10, big = [...s].map((c, i) => [c, i]).sort((a, b) => (a[0] < b[0] ? 1 : a[0] > b[0] ? -1 : a[1] - b[1])).slice(0, k).map((x) => x[1]), nv0 = [...s].filter((_, i) => !big.includes(i)).join("").replace(/^0+/, "") || "0", sh = (t) => (t.length > 16 ? t.slice(0, 14) + "…" : t), full = [...s].map((_, i) => i);
    push(0, [`Xóa ${num(k)} chữ số để được số nhỏ nhất`, `Remove ${numE(k)} digit${es(k)} for the smallest number`], [`Số <b>${sh(s)}</b>. Các chữ số còn lại <b>giữ nguyên thứ tự</b>. Kết quả không viết số 0 ở đầu.`, `The number <b>${sh(s)}</b>. The digits that stay <b>keep their order</b>. No leading zeros in the result.`], { q: null, kk: k });
    push(0, [`Nhỏ nhất là ${sh(answer)}`, `The smallest is ${sh(answer)}`], [k >= n ? "Xóa hết thì tính là 0." : z ? `Còn lại ${sh(raw)}, bỏ ${z} số 0 ở đầu.` : `Còn lại ${num(n - k)} chữ số.`, k >= n ? "Removing everything counts as 0." : z ? `${sh(raw)} is left; drop ${z} leading zero${es(z)}.` : `${numE(n - k)} digit${es(n - k)} are left.`.replace("digit are", "digit is")], { q: null, fin: q, kk: 0 });
    push(1, ["Xóa những chữ số lớn nhất?", "Remove the largest digits?"], nv0 !== answer ? [`Được <b>${sh(nv0)}</b>, chưa phải nhỏ nhất. Chữ số <b>bên trái</b> quan trọng hơn: đầu số nhỏ mới là nhỏ.`, `That gives <b>${sh(nv0)}</b>, which is not the smallest. Digits <b>on the left</b> matter more: a small front makes a small number.`] : ["Ở đây tình cờ đúng. Nhưng với 1829 và xóa 1 chữ, bỏ 9 còn 182, trong khi bỏ 8 còn <b>129</b>: bên trái mới quan trọng.", "It happens to work here. But from 1829 with 1 removal, dropping 9 leaves 182 while dropping 8 leaves <b>129</b>: the left matters more."], { q: null, fin: nv0 !== answer ? full.filter((i) => !big.includes(i)) : null, bad: 1, kk: k });
    push(2, ["Số nhỏ hơn tới thì đẩy số lớn đứng trước ra", "A smaller digit pushes out larger ones before it"], ["Xóa a trong cặp <b>a > b</b> đứng liền nhau là số nhỏ đi ngay tại chỗ đó. Phần đã giữ luôn <b>không giảm</b>, nên chỉ cần nhìn chữ số cuối cùng.", "In a neighbouring pair <b>a > b</b>, removing a makes the number smaller right there. The kept part <b>never falls</b>, so only its last digit matters."], { q: [], kk: k, lines: [0] });
    if (sm) S.forEach((t) => push(2, t.pop.length ? [`${s[t.i]} tới: xóa ${t.pop.map((x) => s[x]).join(", ")}`, `${s[t.i]} arrives: remove ${t.pop.map((x) => s[x]).join(", ")}`] : [`${s[t.i]} tới: xếp vào`, `${s[t.i]} arrives: just push`], [t.pop.length ? `Còn <b>${t.kk}</b> lượt xóa.` : t.q.length === 1 ? "Chồng đang trống." : t.kk === 0 && s[t.q.at(-2)] > s[t.i] ? `${s[t.q.at(-2)]} lớn hơn, nhưng <b>đã hết lượt xóa</b>.` : `${s[t.q.at(-2)]} không lớn hơn ${s[t.i]}, để yên.`, t.pop.length ? `<b>${t.kk}</b> removal${es(t.kk)} left.` : t.q.length === 1 ? "The stack is empty." : t.kk === 0 && s[t.q.at(-2)] > s[t.i] ? `${s[t.q.at(-2)]} is larger, but <b>no removals are left</b>.` : `${s[t.q.at(-2)]} is not larger than ${s[t.i]}, so it stays.`], { q: t.q, c: t.i, pop: t.pop, kk: t.kk, lines: t.pop.length ? [1, 2, 3] : [1, 3] })); else push(2, ["Đi qua từng chữ số", "Go through the digits"], [`${num(n)} chữ số.`, `${numE(n)} digits.`], { q: [], kk: k, lines: [1, 2, 3] });
    if (cut.length) push(2, [`Còn ${num(cut.length)} lượt: cắt ở cuối`, `${numE(cut.length)} removal${es(cut.length)} left: cut from the end`], ["Dãy giữ lại không giảm, nên <b>những chữ số cuối là lớn nhất</b>.", "The kept digits never fall, so <b>the last ones are the largest</b>."], { q, pop: cut, kk: 0, lines: [4] });
    if (z) push(2, answer === "0" ? ["Chỉ còn số 0", "Only zeros are left"] : [`Bỏ ${z} số 0 ở đầu`, `Drop ${z} leading zero${es(z)}`], answer === "0" ? ["Trả về <b>0</b>.", "Return <b>0</b>."] : [`${sh(raw)} viết gọn là <b>${sh(answer)}</b>.`, `${sh(raw)} is written <b>${sh(answer)}</b>.`], { q, z, kk: 0, lines: [5] });
    end([`Nhỏ nhất: <b>${sh(answer)}</b>.`, `The smallest: <b>${sh(answer)}</b>.`], ["Mỗi chữ số vào và ra chồng nhiều nhất một lần: <b>O(n)</b>.", "Each digit enters and leaves the stack at most once: <b>O(n)</b>."], ["“Phần tử mới nhỏ hơn thì đẩy phần tử cũ ra”: dấu hiệu của <b>ngăn xếp đơn điệu</b>.", "“A smaller newcomer pushes out older ones” is the sign of a <b>monotonic stack</b>."], { q, z, kk: 0 });
    return { answer, steps, s: sm ? s : "", n, sm, k0: k, sh: sh(answer), answer };
  },

  draw(st, g, { s, n, sm, k0, sh }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(số quá dài để vẽ)", "(number too long to draw)"]); else { const cw = Math.min(44, (W - 6) / n), x0 = (W - n * cw) / 2, X = (i) => x0 + (i + 0.5) * cw, ya = y + 24; [...s].forEach((c, i) => { const cur = st.c === i, pp = st.pop && st.pop.includes(i), f = st.fin, inq = st.q && st.q.includes(i), ps = st.q && !inq && (st.c == null ? st.q.length || st.pop : i < st.c); g.box("a" + i, X(i), ya, cw - 6, 34, { t: c, size: 17, bold: true, r: 6, c: f ? (f.includes(i) ? (st.bad ? "red" : "g2") : "soft") : cur ? "g1" : pp ? "red" : ps ? "soft" : inq ? "g2" : "g0", fill: (f && !f.includes(i)) || ps ? "none" : cur ? "solid" : "tint", dash: !!((f && !f.includes(i)) || ps), on: pp }); }); y = ya + 38; if (st.q) { g.text("sl", W / 2, y, g.t(["giữ lại", "kept"]), { size: 13, c: "soft" }); st.q.forEach((i, j) => { const z = st.z && j < st.z; g.box("s" + i, X(j), y + 28, cw - 6, 34, { t: s[i], size: 17, bold: true, r: 6, c: z ? "soft" : st.c === i ? "g1" : "g2", fill: z ? "none" : "tint", dash: !!z }); }); g.line("sb", x0, y + 50, x0 + n * cw, y + 50, { c: "soft", w: 1.6 }); } y += 72; g.text("kl", W / 2 - (k0 * 18) / 2 - 8, y, g.t(["lượt xóa", "removals"]), { size: 13, c: "soft", a: "end" }); for (let i = 0; i < Math.min(k0, 10); i++) g.box("kk" + i, W / 2 - (k0 * 18) / 2 + (i + 0.5) * 18, y, 12, 12, { t: "", r: 6, c: i < st.kk ? "red" : "line", fill: i < st.kk ? "solid" : "none" }); y += 16; }
    if (st.done) ans([sh, sh]);
    g.text("floor", 0, y, "");
  },
};
