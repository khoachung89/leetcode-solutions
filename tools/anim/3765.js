const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3765, Complete Prime Number. A number with d digits has just d prefixes and d suffixes, so test each by trial division up to its square root, and stop at the first that is not prime. Viewers play, pause, step or scrub, switch language, change speed and try random numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [3797] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [23] },
    ex1: { name: ["Hỏng ở một hậu tố", "A suffix fails"], input: [2333] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [+arr(r(1, 4), (i) => [2, 3, 5, 7, 3, 7, 1, 9][r(0, 7)]).join("")];
  },
  code: [
    ["s = các chữ số của num", "s = the digits of num"],
    ["với k = 1 → độ dài của s:", "for k = 1 → length of s:"],
    ["    nếu k chữ số đầu không là số nguyên tố:   return false", "    if the first k digits are not prime:   return false"],
    ["    nếu k chữ số cuối không là số nguyên tố:   return false", "    if the last k digits are not prime:   return false"],
    ["return true", "return true"],
  ],

  record([x]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const s = String(x), d = s.length, dv = (v) => { if (v < 2) return 0; for (let p = 2; p * p <= v; p++) if (v % p === 0) return p; return v; }, pr = (v) => v > 1 && dv(v) === v, T = []; for (let k = 1; k <= d; k++) { T.push([k, 0, +s.slice(0, k)]); T.push([k, 1, +s.slice(d - k)]); } const bad = T.findIndex((t) => !pr(t[2])), answer = bad < 0, ck = {}; T.forEach(([k, e, v]) => (ck[k + "," + e] = pr(v)));
    push(0, ["Số nguyên tố trọn vẹn", "A complete prime"], ["Mọi <b>phần đầu</b> và mọi <b>phần cuối</b> của số, kể cả chính nó, đều phải là số nguyên tố.", "Every <b>prefix</b> and every <b>suffix</b> of the digits, the number itself included, must be prime."], { t: 0 });
    push(0, answer ? [`${num(x)}: đúng`, `${numE(x)}: true`] : [`${num(x)}: sai`, `${numE(x)}: false`], answer ? ["Mọi phần đều là số nguyên tố.", "All parts are prime."] : [`Phần <b>${T[bad][2]}</b> không phải số nguyên tố.`, `The part <b>${T[bad][2]}</b> is not prime.`], { t: answer ? T.length : bad + 1 });
    push(1, ["Chỉ cần num là số nguyên tố?", "Is it enough that num is prime?"], ["Không. 13 là số nguyên tố, nhưng phần đầu của nó là <b>1</b>, không nguyên tố.", "No. 13 is prime, yet its prefix is <b>1</b>, which is not."], { t: 0 });
    push(1, ["Sàng tới 1 tỉ?", "Sieve up to 1 billion?"], ["Quá tốn. Chỉ có tối đa khoảng <b>20 số</b> cần kiểm tra, nên <b>chia thử</b> từng số.", "Far too heavy. At most about <b>20 numbers</b> need testing, so <b>trial division</b> is fine."], { t: 0 });
    push(2, [`${d} chữ số: ${d} phần đầu, ${d} phần cuối`, `${d} digit${es(d)}: ${d} prefix${d === 1 ? "" : "es"}, ${d} suffix${d === 1 ? "" : "es"}`], ["Kiểm tra từ ngắn đến dài, <b>sai một cái là dừng</b>.", "Test from short to long and <b>stop at the first failure</b>."], { t: 0, lines: [0, 1] });
    for (let i = 0; i < T.length; i++) { const [k, e, v] = T[i], rt = Math.floor(Math.sqrt(v)); push(2, e ? [`${k} chữ số cuối: ${num(v)}`, `Last ${k} digit${es(k)}: ${numE(v)}`] : [`${k} chữ số đầu: ${num(v)}`, `First ${k} digit${es(k)}: ${numE(v)}`], pr(v) ? (v < 4 ? [`${v} là số nguyên tố.`, `${v} is prime.`] : [`Thử các ước từ 2 đến ⌊√${num(v)}⌋ = ${rt}: không có. <b>Nguyên tố</b>.`, `Try divisors from 2 to ⌊√${numE(v)}⌋ = ${rt}: none works. <b>Prime</b>.`]) : v < 2 ? [`${v} <b>không phải</b> số nguyên tố. Dừng.`, `${v} is <b>not</b> prime. Stop.`] : [`${num(v)} = ${dv(v)} · ${num(v / dv(v))}, <b>không nguyên tố</b>. Dừng.`, `${numE(v)} = ${dv(v)} · ${numE(v / dv(v))}, <b>not prime</b>. Stop.`], { t: i + 1, at: i, lines: [e ? 3 : 2] }); if (i === bad) break; }
    end(answer ? ["Mọi phần đều nguyên tố: <b>true</b>.", "Every part is prime: <b>true</b>."] : ["Có phần không nguyên tố: <b>false</b>.", "One part is not prime: <b>false</b>."], ["Vài chục phép thử, mỗi phép tối đa <b>√num</b> lần chia.", "A few tests of at most <b>√num</b> divisions each."], ["Đếm trước số việc phải làm: ít thì <b>cách đơn giản</b> là đủ.", "Count the work first: when it is little, <b>the simple way</b> will do."], { t: answer ? T.length : bad + 1, lines: [answer ? 4 : T[bad][1] ? 3 : 2] });
    return { answer, steps, s, d, ck };
  },

  draw(st, g, { s, d, ck, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const c = Math.min(34, (W - 30) / (2 * d)), gp = Math.max(24, 104 - d * c), wd = 2 * d * c + gp, x0 = W / 2 - wd / 2, x1 = x0 + d * c + gp, cur = st.at == null ? null : [Math.floor(st.at / 2) + 1, st.at % 2];
    cells("n", [...s], (v, i) => (cur ? (cur[1] ? i >= d - cur[0] : i < cur[0]) ? "g0!" : "-" : "g0"), { max: 46, h: 40, idx: false });
    g.text("h0", x0 + d * c / 2, y + 8, ["các phần đầu", "prefixes"], { size: 13 }); g.text("h1", x1 + d * c / 2, y + 8, ["các phần cuối", "suffixes"], { size: 13 }); y += 22;
    for (let k = 1; k <= d; k++) for (let e = 0; e < 2; e++) { const i = (k - 1) * 2 + e, seen = i < st.t, ok = ck[k + "," + e], yy = y + 15 + (k - 1) * 34; for (let a = 0; a < k; a++) { const x = e ? x1 + (d - k + a + 0.5) * c : x0 + (a + 0.5) * c; g.box(`p${k}_${e}_${a}`, x, yy, c - 4, 27, { t: s[e ? d - k + a : a], size: Math.min(16, c * 0.6), bold: true, r: 5, ...look((seen ? (ok ? "g2" : "red") : "~") + (i === st.at ? "!" : "")) }); } }
    y += d * 34 + 4; if (st.done) ans(answer ? "true" : "false");
    g.text("floor", 0, y, "");
  },
};
