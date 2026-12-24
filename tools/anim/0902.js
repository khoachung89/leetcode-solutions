const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 902, Numbers At Most N Given Digit Set. Count all the shorter numbers at once, then walk along the digits of n and count what drops below it at each place. Viewers play, pause, step or scrub, switch language, change speed and try random digits. It reads like a digit counting visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["1", "3", "5", "7"], 3614] },
    tie: { name: ["n viết được", "n itself fits"], input: [["1", "2", "3"], 123] },
    few: { name: ["Dừng ngay", "Stops at once"], input: [["2", "9"], 30] },
  },
  random() { const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), D = "123456789".split("").filter(() => Math.random() < 0.45); if (!D.length) D.push("4"); const L = R(2, 4); return [D, Number(Array.from({ length: L }, () => (Math.random() < 0.6 ? D[R(0, D.length - 1)] : R(1, 9))).join(""))]; },
  code: [
    ["k = số chữ số cho phép", "k = number of allowed digits"],
    ["số ngắn hơn n: k + k² + … ", "shorter than n: k + k² + …"],
    ["đi từ chữ số đầu của n, ở vị trí i:", "from n's first digit, at place i:"],
    ["    c = số chữ số cho phép nhỏ hơn n[i]", "    c = allowed digits smaller than n[i]"],
    ["    kết quả += c · k^(số vị trí còn lại)", "    result += c · k^(places left)"],
    ["    n[i] không được phép: return kết quả", "    n[i] not allowed: return result"],
    ["return kết quả + 1  (chính n)", "return result + 1  (n itself)"],
  ],

  record([D, N]) {
    const d = [...String(N)], L = d.length, k = D.length, small = L <= 6, sh = []; let tot = 0; for (let l = 1; l < L; l++) { sh.push(k ** l); tot += k ** l; } const s0 = tot, log = []; let stop = -1; for (let i = 0; i < L; i++) { const c = D.filter((x) => x < d[i]), w = k ** (L - i - 1); tot += c.length * w; const bad = !D.includes(d[i]); log.push({ i, c, w, tot, bad, fr: L - i - 1 }); if (bad) { stop = i; break; } } if (stop < 0) tot++; const ans = tot;
    if (N <= 20000) { let z = 0; for (let x = 1; x <= N; x++) if ([...String(x)].every((q) => D.includes(q))) z++; if (z !== ans) throw new Error("testing every number disagrees"); }
    const steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), f = (x) => String(x).replace(/\B(?=(\d{3})+$)/g, "\u00a0"), e = (x) => String(x).replace(/\B(?=(\d{3})+$)/g, ","), F = { tot: ans, end: true };
    push(0, ["Chỉ dùng vài chữ số", "Only a few digits allowed"], [`Chỉ được viết bằng các chữ số <b>${D.join(", ")}</b>, dùng lại thoải mái. Có bao nhiêu số nguyên dương <b>không quá ${f(N)}</b>?`, `Write numbers with only the ${k === 1 ? "digit" : "digits"} <b>${D.join(", ")}</b>, reused freely. How many positive integers are <b>at most ${e(N)}</b>?`], {});
    push(1, ["Xét từng số?", "Check each number?"], ["n có thể tới <b>một tỉ</b>. Kể cả chỉ viết ra các số hợp lệ thì vẫn có khi hơn <b>400 triệu số</b>.", "n can reach <b>a billion</b>. Even writing out just the valid numbers may take over <b>400 million</b> of them."], {});
    push(2, ["Các số ngắn hơn", "The shorter numbers"], L > 1 ? [`Ít chữ số hơn thì <b>chắc chắn nhỏ hơn n</b>. Mỗi chỗ có ${k} lựa chọn, nên có ${k} số một chữ số${L > 2 ? `, ${k ** 2} số hai chữ số${L > 3 ? "…" : ""}` : ""}`.replace(/([^…])$/, "$1."), `Fewer digits means <b>surely below n</b>. Each place has ${k} ${k === 1 ? "choice" : "choices"}, so there ${k === 1 ? "is" : "are"} ${k} with one digit${L > 2 ? `, ${k ** 2} with two${L > 3 ? "…" : ""}` : ""}`.replace(/([^…])$/, "$1.")] : ["n chỉ có một chữ số nên <b>không có số nào ngắn hơn</b>.", "n has a single digit, so <b>nothing is shorter</b>."], { tot: s0, calc: sh.length > 1 && sh.length <= 5 ? [{ t: `${sh.map(f).join(" + ")} = ${f(s0)}`, c: "g2" }] : undefined, lines: [0, 1] });
    log.forEach((l) => { const c = l.c.length, v = c * l.w; push(2, [`Chữ số thứ ${l.i + 1} của n: ${d[l.i]}`, `Digit ${l.i + 1} of n: ${d[l.i]}`], [(c ? `Đặt số nhỏ hơn: <b>${l.c.join(", ")}</b>.` + (l.fr ? ` Các chỗ sau <b>điền gì cũng được</b>.` : "") : `Không có chữ số cho phép nào <b>nhỏ hơn ${d[l.i]}</b>.`) + (l.bad ? ` Số ${d[l.i]} <b>không được phép</b>, nên dừng.` : ` Rồi giữ ${d[l.i]} và đi tiếp.`), (c ? `Put something smaller: <b>${l.c.join(", ")}</b>.` + (l.fr ? " After that <b>anything goes</b>." : "") : `No allowed digit is <b>below ${d[l.i]}</b>.`) + (l.bad ? ` The ${d[l.i]} is <b>not allowed</b>, so stop.` : ` Then keep ${d[l.i]} and move on.`)], { ...l, on: true, calc: c ? [{ t: `${c} × ${f(l.w)} = ${f(v)}`, c: "g2" }] : undefined, lines: l.bad ? [2, 3, 4, 5] : [2, 3, 4] }); });
    push(3, [`Kết quả: ${f(ans)}`, `Result: ${e(ans)}`], stop < 0 ? [`Đi hết được các chữ số nên <b>chính ${f(N)}</b> cũng viết được: cộng thêm 1.`, `Every digit matched, so <b>${e(N)} itself</b> can be written: add 1.`] : [`${f(N)} <b>không viết được</b> nên không cộng thêm.`, `${e(N)} <b>cannot be written</b>, so nothing is added.`], { ...F, lines: stop < 0 ? [6] : [5] });
    push(3, ["Chi phí", "Cost"], ["Nhiều nhất <b>10 chữ số × 9 lựa chọn</b>, bất kể n lớn cỡ nào.", "At most <b>10 digits × 9 choices</b>, however large n is."], F);
    push(3, ["Điều nên nhớ", "What to remember"], ["Đếm số không vượt n: đi dọc các chữ số, <b>đặt nhỏ hơn thì phần sau tự do</b>, đặt bằng thì đi tiếp.", "To count numbers up to n, walk its digits: <b>go smaller and the rest is free</b>, or match it and move on."], F);
    return { answer: ans, steps, D, d, L, k, stop, small };
  },

  draw(st, g, { D, d, L, k, stop }) {
    const { W } = g, u = Math.min(62, (W - 10) / L), X = (i) => W / 2 + (i - (L - 1) / 2) * u; g.text("t0", W / 2, 12, ["các chữ số của n", "the digits of n"], { size: 14 }); d.forEach((v, i) => { const me = st.on && i === st.i, past = st.on && i < st.i; g.box("d" + i, X(i), 46, Math.min(u - 4, 54), 42, { t: v, size: 20, bold: true, c: me ? (st.bad ? "red" : "g1") : past ? "g3" : st.end && i === stop ? "red" : "g0", fill: st.on && !me && !past ? "pane" : "tint", on: me, r: 7 }); }); if (st.on) d.forEach((v, i) => g.box("w" + i, X(i), 98, Math.min(u - 4, 54), 34, { t: i < st.i ? "=" : String(i === st.i ? st.c.length : k), size: 17, bold: true, c: i < st.i ? "g3" : i === st.i ? "g1" : "g2", fill: "tint", r: 6 })); g.text("t1", W / 2, 130, st.on ? ["số lựa chọn ở mỗi vị trí", "choices at each place"] : "", { size: 14 });
    const y = st.on ? 168 : 126, w = Math.min(54, (W - 6) / k); D.forEach((x, i) => { const c = st.on && st.c.includes(x), eq = st.on && x === d[st.i]; g.box("x" + x, W / 2 + (i - (k - 1) / 2) * w, y, w - 6, 38, { t: x, size: 19, bold: true, c: c ? "g1" : eq ? "g3" : st.on ? "line" : "g2", ink: st.on && !c && !eq ? "soft" : undefined, fill: c || eq || !st.on ? "tint" : "pane", on: c || eq, r: 7 }); }); g.text("t2", W / 2, y + 34, st.on ? ["cam: nhỏ hơn, tím: bằng", "orange: smaller, purple: equal"] : ["các chữ số được phép", "the allowed digits"], { size: 14 }); const s = (z) => String(st.tot).replace(/\B(?=(\d{3})+$)/g, z); g.text("tot", W / 2, y + 64, st.tot !== undefined ? [`đã đếm: ${s("\u00a0")}`, `counted: ${s(",")}`] : "", { size: 18, bold: true, c: "g2" }); g.text("floor", 0, 250, "");
  },
};
