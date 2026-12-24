const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2376, Count Special Integers. Count shorter numbers first, then walk along the digits of n and count everything that drops below it at each place. Viewers play, pause, step or scrub, switch language, change speed and try random limits. It reads like a digit counting visualizer.",
  samples: {
    main: { name: ["Tới 135", "Up to 135"], input: [135] },
    four: { name: ["Tới 3528", "Up to 3528"], input: [3528] },
    dup: { name: ["n có chữ số lặp", "n repeats a digit"], input: [2275] },
  },
  random() { const L = 2 + Math.floor(Math.random() * 3); return [Math.floor(10 ** (L - 1) + Math.random() * 9 * 10 ** (L - 1))]; },
  code: [
    ["số ngắn hơn n: 9 · 9 · 8 · 7 … cho mỗi độ dài", "shorter than n: 9 · 9 · 8 · 7 … per length"],
    ["đi từ chữ số đầu của n, ở vị trí i:", "from n's first digit, at place i:"],
    ["    c = số chữ số nhỏ hơn n[i], chưa dùng", "    c = unused digits smaller than n[i]"],
    ["    kết quả += c · số cách điền phần còn lại", "    result += c · ways to fill the rest"],
    ["    nếu n[i] đã dùng rồi: return kết quả", "    if n[i] is already used: return result"],
    ["return kết quả + 1  (chính n)", "return result + 1  (n itself)"],
  ],

  record([N]) {
    const d = [...String(N)].map(Number), L = d.length, small = L <= 6, perm = (a, t) => { let r = 1; for (let i = 0; i < t; i++) r *= a - i; return r; }, sh = []; let tot = 0; for (let l = 1; l < L; l++) { sh.push(9 * perm(9, l - 1)); tot += sh.at(-1); } const s0 = tot, used = [], log = []; let dup = -1; for (let i = 0; i < L; i++) { const c = []; for (let x = i ? 0 : 1; x < d[i]; x++) if (!used.includes(x)) c.push(x); const w = perm(9 - i, L - i - 1), o = tot; tot += c.length * w; const rep = used.includes(d[i]); log.push({ i, c, w, o, tot, rep, used: [...used], fr: Array.from({ length: L - i - 1 }, (_, j) => 9 - i - j) }); if (rep) { dup = i; break; } used.push(d[i]); } if (dup < 0) tot++; const ans = tot;
    if (N <= 20000) { let z = 0; for (let x = 1; x <= N; x++) { const s = String(x); if (new Set(s).size === s.length) z++; } if (z !== ans) throw new Error("testing every number disagrees"); }
    const steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), f = (x) => String(x).replace(/\B(?=(\d{3})+$)/g, "\u00a0"), e = (x) => String(x).replace(/\B(?=(\d{3})+$)/g, ","), ps = (i) => [`Chữ số thứ ${i + 1}`, `Digit ${i + 1}`];
    push(0, ["Số có chữ số đôi một khác nhau", "Numbers with no repeated digit"], [`Đếm các số từ 1 tới <b>${f(N)}</b> mà <b>không chữ số nào lặp lại</b>. Ví dụ 120 được tính, 121 thì không.`, `Count the numbers from 1 to <b>${e(N)}</b> where <b>no digit repeats</b>. For example 120 counts, 121 does not.`], {});
    push(1, ["Xét từng số?", "Check each number?"], ["n có thể tới <b>2 tỉ</b>. Mà các số giống nhau ở phần đầu thì phần sau cũng <b>đếm giống hệt nhau</b>.", "n can reach <b>2 billion</b>. And numbers that begin alike have endings that are <b>counted just the same</b>."], {});
    push(2, ["Các số ngắn hơn", "The shorter numbers"], L > 1 ? [`Chữ số đầu có 9 lựa chọn, các chữ số sau lần lượt <b>9, 8, 7…</b> Ngắn hơn ${L} chữ số thì chắc chắn nhỏ hơn n.`, `The first digit has 9 choices, the next ones <b>9, 8, 7…</b> Anything under ${L} digits is surely below n.`] : ["n chỉ có một chữ số nên <b>không có số nào ngắn hơn</b>.", "n has a single digit, so <b>nothing is shorter</b>."], { tot: s0, sh: true, calc: L > 1 && L <= 6 ? [{ t: sh.length > 1 ? `${sh.map(f).join(" + ")} = ${f(s0)}` : [`${s0} số có 1 chữ số`, `${s0} one-digit numbers`], c: "g2" }] : undefined, lines: [0] });
    log.forEach((l) => { const cn = l.c.length, v = cn * l.w, fr = l.fr; push(2, [`${ps(l.i)[0]}: ${d[l.i]}`, `${ps(l.i)[1]}: ${d[l.i]}`], [(cn ? `Đặt số nhỏ hơn: <b>${l.c.join(", ")}</b>. Phần sau điền tự do${fr.length ? ` ${fr.join(" · ")} cách` : ""}.` : "Không có chữ số nào nhỏ hơn mà <b>chưa dùng</b>.") + (l.rep ? ` Số ${d[l.i]} <b>đã dùng</b>, nên dừng ở đây.` : ` Rồi giữ ${d[l.i]} và đi tiếp.`), (cn ? `Put something smaller: <b>${l.c.join(", ")}</b>. The rest is free${fr.length ? `, ${fr.join(" · ")} ways` : ""}.` : "No smaller digit is <b>still unused</b>.") + (l.rep ? ` The ${d[l.i]} is <b>already used</b>, so stop here.` : ` Then keep ${d[l.i]} and move on.`)], { ...l, on: true, calc: cn ? [{ t: `${cn} × ${f(l.w)} = ${f(v)}`, c: "g2" }] : undefined, lines: l.rep ? [1, 2, 3, 4] : [1, 2, 3] }); });
    push(3, [`Kết quả: ${f(ans)}`, `Result: ${e(ans)}`], dup < 0 ? [`${f(ans - 1)} số nhỏ hơn n, cộng thêm <b>chính ${f(N)}</b> vì nó cũng không lặp chữ số.`, `${e(ans - 1)} ${ans === 2 ? "number" : "numbers"} below n, plus <b>${e(N)} itself</b>, which has no repeats either.`] : [`${f(N)} <b>có chữ số lặp</b> nên không được tính thêm.`, `${e(N)} <b>repeats a digit</b>, so it adds nothing.`], { tot: ans, end: true, lines: dup < 0 ? [5] : [4] });
    push(3, ["Chi phí", "Cost"], ["Chỉ khoảng <b>10 chữ số × 10 lựa chọn</b>, bất kể n lớn cỡ nào.", "Only about <b>10 digits × 10 choices</b>, however large n is."], { tot: ans, end: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Đếm số không vượt n: đi dọc các chữ số, ở mỗi vị trí <b>đặt nhỏ hơn thì phần sau tự do</b>, đặt bằng thì đi tiếp.", "To count numbers up to n, walk its digits: <b>go smaller and the rest is free</b>, or match it and move on."], { tot: ans, end: true });
    return { answer: ans, steps, d, L, dup, small };
  },

  draw(st, g, { d, L, dup }) {
    const { W } = g, u = Math.min(62, (W - 10) / L), X = (i) => W / 2 + (i - (L - 1) / 2) * u; g.text("t0", W / 2, 12, ["các chữ số của n", "the digits of n"], { size: 14 }); d.forEach((v, i) => { const me = st.on && i === st.i, past = st.on && i < st.i; g.box("d" + i, X(i), 46, u - 8, 42, { t: String(v), size: 20, bold: true, c: me ? (st.rep ? "red" : "g1") : past ? "g3" : st.end && i === dup ? "red" : "g0", fill: st.on && !me && !past ? "pane" : "tint", on: me, r: 7 }); });
    if (st.on) { d.forEach((v, i) => { const past = i < st.i, me = i === st.i, n = me ? st.c.length : past ? null : st.fr[i - st.i - 1]; g.box("w" + i, X(i), 98, u - 8, 34, { t: past ? "=" : String(n), size: 17, bold: true, c: past ? "g3" : me ? "g1" : "g2", fill: "tint", r: 6 }); }); g.text("t1", W / 2, 130, ["số lựa chọn ở mỗi vị trí", "choices at each place"], { size: 14 }); const w = Math.min(44, (W - 6) / 10); for (let x = 0; x < 10; x++) { const us = st.used.includes(x), c = st.c.includes(x); g.box("x" + x, W / 2 + (x - 4.5) * w, 168, w - 5, 36, { t: String(x), size: 17, bold: true, c: c ? "g1" : us ? "g3" : "line", ink: c || us ? undefined : "soft", fill: c || us ? "tint" : "pane", on: c, dash: us, r: 6 }); } g.text("t2", W / 2, 202, ["cam: đặt được, gạch đứt: đã dùng", "orange: usable, dashed: already used"], { size: 14 }); }
    g.text("tot", W / 2, st.on ? 234 : 110, st.tot !== undefined ? [`đã đếm: ${String(st.tot).replace(/\B(?=(\d{3})+$)/g, "\u00a0")}`, `counted: ${String(st.tot).replace(/\B(?=(\d{3})+$)/g, ",")}`] : "", { size: 18, bold: true, c: "g2" }); g.text("floor", 0, 252, "");
  },
};
