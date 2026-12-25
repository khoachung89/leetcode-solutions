const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 731, My Calendar II. Keep a second list with the stretches that are already booked twice. A new booking is refused exactly when it touches one of them. If accepted, its overlaps with earlier bookings become new double stretches. Viewers play, pause, step or scrub, switch language, change speed and try random up to eight bookings between 0 and 20.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["MyCalendarTwo", "book", "book", "book", "book", "book", "book"], [[], [2, 7], [10, 15], [5, 12], [6, 9], [7, 10], [14, 18]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["MyCalendarTwo", "book", "book", "book", "book", "book", "book"], [[], [10, 20], [50, 60], [10, 40], [5, 15], [5, 10], [25, 55]]] },
    ex1: { name: ["Đặt mãi một chỗ", "The same slot again and again"], input: [["MyCalendarTwo", "book", "book", "book", "book"], [[], [3, 8], [3, 8], [3, 8], [8, 12]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const o = ["MyCalendarTwo"], a = [[]]; for (let q = r(1, 8); q--;) { const s = r(0, 17); o.push("book"); a.push([s, s + r(1, 7)]); } return [o, a];
  },
  code: [
    ["lượt = các lượt đã nhận,     đôi = các đoạn đã đặt hai lần", "booked = accepted bookings,     double = stretches booked twice"],
    ["book(s, e):", "book(s, e):"],
    ["    [s, e) chạm một đoạn trong đôi:     trả về sai", "    [s, e) meets a stretch in double:     return false"],
    ["    với mỗi lượt cũ:     phần chung với [s, e) thêm vào đôi", "    for each earlier booking:     add its overlap with [s, e) to double"],
    ["    thêm [s, e) vào lượt,     trả về đúng", "    add [s, e) to booked,     return true"],
  ],

  record([ops, args]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const B = [], D = [], S = [], answer = [null], nq = ops.length - 1, sm = nq <= 9 && args.every((a) => !a.length || a[1] <= 200); let ct = null, look = 0; for (let i = 1; i <= nq; i++) { const [s, e] = args[i], h = D.findIndex(([a, b]) => a < e && s < b), ov = B.filter(([a, b]) => a < e && s < b).map(([a, b]) => [Math.max(a, s), Math.min(b, e)]); look += D.length + B.length; if (h >= 0) { answer.push(false); if (sm) S.push({ q: i, ok: 0, hit: D[h], x: [Math.max(D[h][0], s), Math.min(D[h][1], e)], D: [...D], nw: [] }); continue; } if (ov.length > 1 && !ct) ct = { q: i, c: ov.length }; const o = D.length; D.push(...ov); B.push([s, e]); answer.push(true); if (sm) S.push({ q: i, ok: 1, D: [...D], nw: ov.map((_, k) => o + k) }); } const ac = answer.filter((v) => v === true).length, nx = args.slice(1), R = ([a, b]) => `[${num(a)}, ${num(b)})`, RE = ([a, b]) => `[${numE(a)}, ${numE(b)})`;
    push(0, ["Lịch cho phép trùng, nhưng chỉ hai lần", "A calendar that allows doubles, not triples"], ["<b>book(s, e)</b> đặt từ s tới trước e. Một lúc nào đó có <b>hai</b> lượt đặt thì được, nhưng <b>ba</b> thì không: khi ấy từ chối lượt mới.", "<b>book(s, e)</b> books from s up to but not including e. <b>Two</b> bookings at one moment are fine, <b>three</b> are not: then the new one is refused."], { q: 0, D: [], nw: [] });
    push(0, [`Nhận ${num(ac)} trên ${num(nq)} lượt`, `${numE(ac)} of ${numE(nq)} accepted`], ["Xanh: nhận, đỏ: từ chối.", "Blue: accepted, red: refused."], { q: nq, D: [], nw: [], all: 1 });
    push(1, ["Chạm hai lượt cũ thì từ chối?", "Refuse when it touches two earlier ones?"], ct && sm ? [`Không đúng: lượt ${R(args[ct.q])} chạm <b>${ct.c}</b> lượt cũ nhưng ở <b>những chỗ khác nhau</b>, chẳng lúc nào có ba. Vẫn phải nhận.`, `Not so: booking ${RE(args[ct.q])} touches <b>${ct.c}</b> earlier ones, but in <b>different places</b>, never three at once. It must be accepted.`] : ["Không đúng: hai lượt cũ có thể bị chạm ở <b>những chỗ khác nhau</b>, chẳng lúc nào có ba. Vẫn phải nhận.", "Not so: the two may be touched in <b>different places</b>, never three at once. It must be accepted."], { q: ct && sm ? ct.q : 0, D: [], nw: [], tr: ct && sm ? 1 : 0 });
    push(2, ["Nhớ thêm những đoạn đã có hai lượt", "Also remember where there are two"], ["Có ba lượt cùng lúc <b>đúng khi</b> lượt mới chạm vào một đoạn đã có hai lượt. Nên giữ thêm danh sách các đoạn đó, khỏi phải đếm lại.", "There are three at once <b>exactly when</b> the new one touches a stretch that already has two. So keep a list of those stretches and never recount."], { q: 0, D: [], nw: [], dp: 1, lines: [0] });
    if (sm) S.forEach((t) => push(2, t.ok ? [`${R(args[t.q])}: nhận`, `${RE(args[t.q])}: accepted`] : [`${R(args[t.q])}: từ chối`, `${RE(args[t.q])}: refused`], t.ok ? (t.nw.length ? [`Không chạm đoạn đôi nào. Phần chung với lượt cũ thành đoạn đôi mới: ${t.nw.map((k) => R(t.D[k])).join(", ")}.`, `It meets no double stretch. Its overlap${es(t.nw.length)} with earlier ones become${t.nw.length > 1 ? "" : "s"} double: ${t.nw.map((k) => RE(t.D[k])).join(", ")}.`] : ["Không chung với lượt nào.", "It overlaps nothing."]) : [`Chạm đoạn đôi ${R(t.hit)}: từ ${num(t.x[0])} tới ${num(t.x[1])} sẽ có <b>ba lượt</b>.`, `It meets the double stretch ${RE(t.hit)}: from ${numE(t.x[0])} to ${numE(t.x[1])} there would be <b>three</b>.`], { q: t.q, D: t.D, nw: t.nw, x: t.x, dp: 1, cur: 1, lines: t.ok ? [1, 2, 3, 4] : [1, 2] })); else push(2, ["Xét từng lượt", "Booking by booking"], [`${num(nq)} lượt.`, `${numE(nq)} bookings.`], { q: 0, D: [], nw: [], lines: [1, 2, 3, 4] });
    end([`Nhận <b>${num(ac)}</b> lượt, từ chối ${num(nq - ac)}.`, `<b>${numE(ac)}</b> accepted, ${numE(nq - ac)} refused.`], ["Mỗi lượt xem qua hai danh sách: <b>O(n)</b> một lần, O(n²) tất cả.", "Each booking scans two lists: <b>O(n)</b> per call, O(n²) in total."], ["Muốn biết khi nào tới mức ba thì chỉ cần <b>ghi lại chỗ đang ở mức hai</b>.", "To know when level three is reached, just <b>keep track of level two</b>."], { q: nq, D: sm ? D : [], nw: [], dp: 1, all: 1 });
    return { answer, steps, Q: sm ? nx : [], ok: answer.slice(1), sm, ac, nq, answer };
  },

  draw(st, g, { Q, ok, sm, ac, nq }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(quá nhiều lượt để vẽ)", "(too many bookings to draw)"]); else { const lo = Math.min(...Q.map((v) => v[0])), hi = Math.max(...Q.map((v) => v[1])), xa = 14, w = W - 28, X = (v) => xa + ((v - lo) / (hi - lo)) * w, rh = 25, t0 = y + 28, sp = hi - lo, stp = [1, 2, 5, 10, 20, 50].find((s) => (s / sp) * w >= 26), n = Q.length, yb = t0 + n * rh; for (let v = Math.ceil(lo / stp) * stp; v <= hi; v += stp) { g.line("t" + v, X(v), t0 - 8, X(v), yb + (st.dp ? 44 : 0), { c: "line", w: 1 }); g.text("n" + v, X(v), t0 - 17, String(v), { size: 12, c: "soft" }); } Q.forEach(([a, b], i) => { const q = i + 1, on = q <= st.q; if (!on) return; const cur = q === st.q && (st.cur || st.tr), no = !ok[i] && !st.tr, wd = X(b) - X(a), lab = `${a}, ${b}`; g.box("b" + i, (X(a) + X(b)) / 2, t0 + i * rh + rh / 2, wd - 2, rh - 5, { t: wd > lab.length * 7 + 8 ? lab : "", size: 12.5, bold: true, r: 5, c: no ? "red" : cur ? "g1" : "g0", fill: no && !cur ? "none" : "tint", dash: no && !cur, on: cur, dim: no && !cur }); }); y = yb + 8; if (st.dp) { g.text("dl", W / 2, yb + 13, g.t(["đã có hai lượt", "booked twice"]), { size: 12.5, c: "g3", bold: true }); st.D.forEach(([a, b], k) => g.box("d" + k, (X(a) + X(b)) / 2, yb + 34, X(b) - X(a) - 2, 18, { r: 4, c: "g3", fill: "solid", on: st.nw.includes(k), layer: 1 })); if (st.x) g.box("xx", (X(st.x[0]) + X(st.x[1])) / 2, yb + 34, X(st.x[1]) - X(st.x[0]) - 2, 25, { r: 4, c: "red", fill: "none", on: true, layer: 2 }); y = yb + 52; } }
    if (st.done) ans([`nhận ${ac} trên ${nq}`, `${ac} of ${nq} accepted`]);
    g.text("floor", 0, y, "");
  },
};
