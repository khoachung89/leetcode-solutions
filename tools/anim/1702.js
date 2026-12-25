const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1702, Maximum Binary String After Change. Pull every later zero left until all zeros stand together, then turn that block into ones with a single zero at its end. The result can be written down from two counts. Viewers play, pause, step or scrub, switch language, change speed and try random binary strings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["1011010"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["000110"] },
    ex1: { name: ["Không có số 0 nào", "No zeros"], input: ["1111"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 12), () => r(0, r(0, 2)) ? 1 : 0).join("")];
  },
  code: [
    ["f = chỗ của số 0 đầu tiên,     không có:     trả về nguyên chuỗi", "f = position of the first 0,     none:     return the string as it is"],
    ["z = số lượng số 0", "z = number of zeros"],
    ["p = f + z − 1          (chỗ của số 0 còn lại)", "p = f + z − 1          (where the one remaining 0 stands)"],
    ["trả về toàn số 1,     riêng chỗ p là 0", "return all ones     with a 0 at position p"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, f = s.indexOf("0"), Z = []; for (let i = 0; i < n; i++) if (s[i] === "0") Z.push(i); const z = Z.length, p = f + z - 1, answer = z ? "1".repeat(p) + "0" + "1".repeat(n - p - 1) : s, sm = n <= 12; let nv = s; while (nv.includes("00") && n <= 40) nv = nv.replace("00", "10"); const cut = (x) => (x.length > 30 ? x.slice(0, 30) + "…" : x);
    push(0, ["Biến chuỗi thành số lớn nhất", "Turn the string into the largest number"], ["Được dùng tùy ý hai phép: <b>00 → 10</b> và <b>10 → 01</b>. Chuỗi lớn nhất là gì?", "Use two rules as often as you like: <b>00 → 10</b> and <b>10 → 01</b>. What is the largest string?"], { a: s });
    push(0, ["Chuỗi lớn nhất", "The largest string"], [`${cut(answer)}. ${z ? "Chỉ còn một số 0." : "Không có gì để đổi."}`, `${cut(answer)}. ${z ? "Just one 0 is left." : "There is nothing to change."}`], { a: answer });
    push(1, ["Tránh phép 10 → 01 vì nó làm nhỏ đi?", "Avoid 10 → 01, as it makes it smaller?"], z > 1 && nv < answer ? [`Chỉ dùng 00 → 10 thì dừng ở <b>${cut(nv)}</b>. Phép kia lùi một bước để <b>kéo các số 0 lại gần nhau</b>.`, `With 00 → 10 alone we stop at <b>${cut(nv)}</b>. The other rule steps back in order to <b>bring zeros together</b>.`] : ["Phép đó lùi một bước, nhưng nhờ nó mà <b>các số 0 lại gần nhau</b> để dùng được phép kia.", "That rule steps back, but it <b>brings zeros together</b> so the other rule can be used."], { a: z > 1 && nv < answer ? nv : s });
    push(2, ["Mỗi phép làm được gì?", "What does each rule do?"], ["<b>10 → 01</b> kéo một số 0 sang trái qua số 1. <b>00 → 10</b> xóa bớt một số 0. Các số 1 ở đầu thì giữ nguyên.", "<b>10 → 01</b> moves a 0 left past a 1. <b>00 → 10</b> removes one 0. The leading ones stay as they are."], { a: s, lines: [0, 1] });
    if (z && sm) { for (let k = 1; k < z; k++) { const P = Z.map((v, i) => (i <= k ? f + i : v)); const mv = Z[k] - f - k; if (mv) push(2, [`Kéo số 0 thứ ${k + 1} sang trái`, `Pull zero number ${k + 1} left`], [`Dùng 10 → 01 <b>${mv}</b> lần.`, `Use 10 → 01 <b>${mv}</b> time${es(mv)}.`], { P, now: k, lines: [1] }); } for (let k = 0; k < z - 1; k++) push(2, [`00 → 10 ở chỗ ${f + k}`, `00 → 10 at position ${f + k}`], [z - 1 - k > 1 ? `Còn ${z - 1 - k} số 0.` : "Còn đúng <b>một số 0</b>, không xóa được nữa.", z - 1 - k > 1 ? `${z - 1 - k} zeros left.` : "Exactly <b>one 0</b> remains and cannot be removed."], { P: Z.map((_, i) => f + i), up: k + 1, now: k, lines: [2] }); push(2, [`Số 0 còn lại ở chỗ ${f} + ${z} − 1 = ${p}`, `The last 0 is at ${f} + ${z} − 1 = ${p}`], ["Viết thẳng ra được, <b>khỏi mô phỏng</b>.", "It can be written down <b>without simulating</b>."], { P: Z.map((_, i) => f + i), up: z - 1, lines: [2, 3] }); } else push(2, z ? [`Số 0 còn lại ở chỗ ${num(p)}`, `The last 0 is at ${numE(p)}`] : ["Toàn số 1", "All ones"], z ? [`${num(f)} + ${num(z)} − 1 = <b>${num(p)}</b>.`, `${numE(f)} + ${numE(z)} − 1 = <b>${numE(p)}</b>.`] : ["Đã là lớn nhất rồi.", "Already the largest."], { a: z ? answer : s, lines: z ? [0, 1, 2, 3] : [0] });
    end([`Chuỗi lớn nhất: <b>${cut(answer)}</b>.`, `The largest string: <b>${cut(answer)}</b>.`], ["Đếm một lượt rồi viết ra: <b>O(n)</b>.", "Count once and write it down: <b>O(n)</b>."], ["Nhiều phép biến đổi? Tìm <b>hình dạng cuối cùng tốt nhất</b> rồi viết thẳng nó ra.", "Many rewriting steps? Find <b>the best final shape</b> and write it directly."], { a: answer, lines: [3] });
    return { answer, steps, s: sm ? s : "", n, sm, an: cut(answer), answer };
  },

  draw(st, g, { s, n, sm, an }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { const u = Math.min(46, (W - 12) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * u, y0 = y + 26; const Z0 = [], O0 = []; s.split("").forEach((c, i) => (c === "0" ? Z0 : O0).push(i)); let zp, op, up = 0; if (st.P) { zp = st.P; op = []; for (let i = 0; i < n; i++) if (!zp.includes(i)) op.push(i); up = st.up || 0; } const put = (k, i, c, now) => g.box(k, X(i), y0, u - 5, 40, { t: c, size: 20, bold: true, r: 7, c: now ? "g1" : c === "1" ? "g2" : "g3", fill: "tint", on: now }); if (st.P) { zp.forEach((i, k) => put("z" + k, i, k < up ? "1" : "0", st.now === k)); op.forEach((i, k) => put("o" + k, i, "1", false)); } else st.a.split("").forEach((c, i) => { const zi = Z0.indexOf(i), oi = O0.indexOf(i); put(zi >= 0 ? "z" + zi : "o" + oi, i, c, false); }); for (let i = 0; i < n; i++) g.text("i" + i, X(i), y0 + 31, String(i), { size: 12, c: "soft" }); y = y0 + 46; }
    if (st.done) ans(an);
    g.text("floor", 0, y, "");
  },
};
