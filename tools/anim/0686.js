const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 686, Repeated String Match. The endless string a a a … repeats itself, so a first match must start inside the first copy. Slide b along it, and when a letter disagrees keep the part that still fits. Viewers play, pause, step or scrub, switch language, change speed and try random words over two letters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["aaab", "aabaaaba"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["abcd", "cdabcdab"] },
    ex1: { name: ["Không bao giờ có", "It never appears"], input: ["abc", "acb"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const w = (k) => arr(k, () => "ab"[r(0, 1)]).join(""), a = w(r(1, 5)); if (r(0, 2) === 0) return [a, w(r(1, 5))]; const p = r(0, a.length - 1); return [a, a.repeat(12).slice(p, p + r(1, 8))];
  },
  code: [
    ["fail[j] = phần đầu của b dài nhất cũng là đuôi của j chữ đã khớp", "fail[j] = longest start of b that also ends the j matched letters"],
    ["j = 0 (số chữ của b đã khớp)", "j = 0 (letters of b matched so far)"],
    ["với i = 0 … |a| + |b| − 1:", "for i = 0 … |a| + |b| − 1:"],
    ["    chữ = a[i mod |a|]", "    letter = a[i mod |a|]"],
    ["    còn lệch và j > 0:     j = fail[j]", "    while it differs and j > 0:     j = fail[j]"],
    ["    khớp:     j += 1", "    if it fits:     j += 1"],
    ["    j = |b|:     trả về i div |a| + 1", "    j = |b|:     return i div |a| + 1"],
    ["trả về −1", "return −1"],
  ],

  record([a, b]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = a.length, m = b.length, F = Array(m + 1).fill(0); { let k = 0; for (let i = 1; i < m; i++) { while (k && b[i] !== b[k]) k = F[k]; if (b[i] === b[k]) k++; F[i + 1] = k; } } const S = []; let j = 0, answer = -1, p0 = -1; for (let i = 0; i < n + m && answer < 0; i++) { const c = a[i % n]; while (c !== b[j]) { S.push({ p: i - j, j, x: i, nx: j ? i - F[j] : i + 1, kp: j ? F[j] : 0 }); if (!j) { j = -1; break; } j = F[j]; } j++; if (j === m) { answer = Math.floor(i / n) + 1; p0 = i - m + 1; } } const T = Math.ceil((n + m) / n) * n, sm = T <= 20, mn = Math.ceil(m / n), lim = 7, ok = answer > 0;
    push(0, ["Ghép mấy bản a thì có b?", "How many copies of a contain b?"], [`Nối các bản sao của <b>a</b>${n <= 10 ? ` = “${a}”` : ""} liền nhau. Ít nhất mấy bản để <b>b</b>${m <= 14 ? ` = “${b}”` : ""} xuất hiện liền mạch trong đó? Không thể thì −1.`, `Glue copies of <b>a</b>${n <= 10 ? ` = “${a}”` : ""} together. What is the fewest so that <b>b</b>${m <= 14 ? ` = “${b}”` : ""} appears in one piece? If never: −1.`], { p: null });
    push(0, ok ? [`Cần ${num(answer)} bản`, `${numE(answer)} ${answer === 1 ? "copy is" : "copies are"} needed`] : ["Không thể", "Impossible"], ok ? [`b bắt đầu ở vị trí ${num(p0)} và kết thúc trong bản thứ ${num(answer)}.`, `b starts at position ${numE(p0)} and ends in copy number ${numE(answer)}.`] : ["Ghép bao nhiêu bản cũng không có b.", "No number of copies contains b."], ok ? { p: p0, j: m, cp: answer } : { p: null });
    push(1, ["Chỉ cần đủ dài?", "Is being long enough enough?"], [`${mn === answer ? `Đủ dài thì cần ${num(mn)} bản, lần này đúng.` : `Đủ dài thì chỉ cần ${num(mn)} bản, nhưng ${ok ? "b bắt đầu giữa chừng nên <b>tràn sang bản sau</b>." : "vẫn không thấy b."}`} Còn cứ nối thêm rồi tìm lại thì <b>dừng khi nào</b> để biết là −1?`, `${mn === answer ? `To be long enough takes ${numE(mn)}, right this time.` : `To be long enough takes only ${numE(mn)}, but ${ok ? "b starts midway and <b>spills into the next copy</b>." : "b is still not there."}`} And if we keep adding copies and searching, <b>when do we stop</b> and say −1?`], ok && mn !== answer ? { p: p0, j: m, cp: mn, spill: 1 } : { p: null, cp: mn });
    push(2, ["Chỗ bắt đầu nằm trong bản đầu tiên", "The start lies in the first copy"], ["Chuỗi lặp lại sau mỗi |a| chữ, nên b bắt đầu ở bản sau thì cũng bắt đầu được ở <b>bản đầu</b>. Chỉ cần đọc <b>|a| + |b|</b> chữ. Khi lệch, bảng fail cho biết <b>phần nào vẫn còn khớp</b>, không phải đọc lại.", "The string repeats after |a| letters, so a start in a later copy also works in <b>the first copy</b>. Reading <b>|a| + |b|</b> letters is enough. On a mismatch the fail table tells <b>which part still fits</b>, so nothing is read twice."], { p: 0, j: 0, s0: 1, lines: [0, 1, 2] });
    if (sm) S.filter((t) => t.p < n).slice(0, lim).forEach((t) => push(2, [t.j ? `Khớp ${t.j} chữ rồi lệch` : `Vị trí ${t.p}: lệch ngay`, t.j ? `${t.j} letter${es(t.j)} fit, then a mismatch` : `Position ${t.p}: a mismatch at once`], [t.kp ? `Dời b tới vị trí ${t.nx}: ${t.kp} chữ đầu <b>đã khớp sẵn</b>, đọc tiếp từ chỗ đang đọc.` : `Dời b tới vị trí ${t.nx}${t.nx >= n ? ", đã ra khỏi bản đầu" : ""}.`, t.kp ? `Move b to position ${t.nx}: its first ${t.kp} letter${es(t.kp)} <b>already fit${t.kp === 1 ? "s" : ""}</b>, go on from where we are.` : `Move b to position ${t.nx}${t.nx >= n ? ", which is outside the first copy" : ""}.`], { p: t.p, j: t.j, x: t.x, lines: [3, 4] }));
    if (ok) push(2, [`Khớp đủ ở vị trí ${num(p0)}`, `A full match at position ${numE(p0)}`], [`Chữ cuối ở vị trí ${num(p0 + m - 1)}, nằm trong bản thứ ${num(p0 + m - 1)} div ${num(n)} + 1 = <b>${num(answer)}</b>.`, `The last letter is at position ${numE(p0 + m - 1)}, inside copy ${numE(p0 + m - 1)} div ${numE(n)} + 1 = <b>${numE(answer)}</b>.`], { p: p0, j: m, cp: answer, lines: [5, 6] }); else push(2, ["Hết các chỗ bắt đầu", "No start is left"], ["Mọi vị trí trong bản đầu đều lệch, nên trả về −1.", "Every position in the first copy fails, so return −1."], { p: null, lines: [7] });
    end(ok ? [`Cần <b>${num(answer)}</b> bản sao.`, `<b>${numE(answer)}</b> ${answer === 1 ? "copy" : "copies"}.`] : ["Không thể: <b>−1</b>.", "Impossible: <b>−1</b>."], ["Đọc |a| + |b| chữ, mỗi chữ một lần: <b>O(|a| + |b|)</b>.", "Read |a| + |b| letters, each once: <b>O(|a| + |b|)</b>."], ["Chuỗi lặp vô hạn: chỉ cần xét điểm bắt đầu <b>trong một chu kỳ</b>.", "For an endless repetition it is enough to try starts <b>inside one period</b>."], ok ? { p: p0, j: m, cp: answer } : { p: null });
    return { answer, steps, tx: sm ? a.repeat(T / n) : "", b, n, m, T, sm, as: num(answer), answer };
  },

  draw(st, g, { tx, b, n, m, T, sm, as }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(chuỗi quá dài để vẽ)", "(strings too long to draw)"]); else { const Q = n + m, u = Math.min(36, (W - 16) / (T + 0.001)), x0 = (W - T * u) / 2, X = (i) => x0 + (i + 0.5) * u, h = Math.min(32, u * 1.25), fs = Math.max(11, Math.min(17, u * 0.6)), K = T / n, ya = y + 32 + h / 2, yb = ya + h + 14, z = W < 400 && u < 22 ? 1 : 0; note("ll", ["các bản sao của a nối nhau", "copies of a glued together"], { size: 12.5, c: "soft" }); const t0 = y + h / 2 + 4; for (let i = 0; i < T; i++) { const c = Math.floor(i / n), out = st.cp && c >= st.cp; g.box("a" + i, X(i), t0, u - 2, h, { t: tx[i], size: fs, bold: true, r: 4, c: st.x === i ? "red" : c % 2 ? "g3" : "g0", fill: out ? "none" : "tint", on: st.x === i, dash: out || i >= Q }); } const tb = t0 + h + 12; if (st.p != null) for (let q = 0; q < m; q++) { const i = st.p + q; if (i >= T) break; const bad = st.x === i, ok = q < st.j, sp = st.spill && i >= st.cp * n; g.box("b" + q, X(i), tb, u - 2, h, { t: b[q], size: fs, bold: true, r: 4, c: bad || sp ? "red" : ok ? "g2" : "line", fill: ok && !sp ? "solid" : bad || sp ? "tint" : "pane", on: bad }); } y = tb + h / 2 + 12; note("lb", st.p == null ? [" ", " "] : st.spill ? [`b tràn khỏi ${st.cp} bản đầu`, `b spills over the first ${st.cp} ${st.cp === 1 ? "copy" : "copies"}`] : [`b đặt ở vị trí ${st.p}`, `b placed at position ${st.p}`], { size: 13, bold: true, c: st.spill ? "red" : "ink" }); note("lc", st.cp ? [`${st.cp} bản`, `${st.cp} ${st.cp === 1 ? "copy" : "copies"}`] : [" ", " "], { size: 13, c: "soft" }); }
    if (st.done) ans([as, as.replace(/\./g, ",")]);
    g.text("floor", 0, y, "");
  },
};
