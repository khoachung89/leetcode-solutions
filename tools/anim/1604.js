const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1604, Alert Using Same Key-Card Three or More Times in a One Hour Period. Group the swipes by person, turn times into minutes, and sort. Three swipes fit in an hour exactly when some swipe and the one two places later are at most 60 minutes apart. Viewers play, pause, step or scrub, switch language, change speed and try random key card logs.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["an", "chi", "binh", "an", "binh", "chi", "an", "binh", "chi", "chi"], ["11:35", "09:10", "10:05", "10:40", "09:00", "11:20", "11:05", "09:35", "09:50", "10:55"]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["daniel", "daniel", "daniel", "luis", "luis", "luis", "luis"], ["10:00", "10:40", "11:00", "09:00", "11:00", "13:00", "15:00"]] },
    ex1: { name: ["Quá một phút là không tính", "One minute too long"], input: [["kim", "kim", "kim"], ["10:00", "10:30", "11:01"]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const N = [], T = [], S = new Set(); for (let q = r(1, 9); q--;) { const n = ["an", "binh", "chi"][r(0, 2)], t = String(r(8, 10)).padStart(2, "0") + ":" + String(5 * r(0, 11)).padStart(2, "0"); if (S.has(n + t)) continue; S.add(n + t); N.push(n); T.push(t); } return [N, T];
  },
  code: [
    ["gom giờ quẹt theo tên,     đổi ra số phút", "group the times by name,     in minutes"],
    ["với mỗi người:", "for each person:"],
    ["    xếp các mốc tăng dần", "    sort the times"],
    ["    có i nào mà     t[i] − t[i − 2] ≤ 60 → cảnh báo", "    some i with     t[i] − t[i − 2] ≤ 60 → alert"],
    ["trả về các tên,     theo bảng chữ cái", "return the names,     in alphabetical order"],
  ],

  record([K, H]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const G = new Map(); K.forEach((k, i) => { const t = +H[i].slice(0, 2) * 60 + +H[i].slice(3); if (!G.has(k)) G.set(k, []); G.get(k).push(t); }); const answer = [], P = [...G].map(([k, t]) => { const s = t.slice().sort((a, b) => a - b); let w = -1; for (let i = 2; i < s.length && w < 0; i++) if (s[i] - s[i - 2] <= 60) w = i; if (w > 0) answer.push(k); return { k, s, w }; }); answer.sort(); const all = P.flatMap((p) => p.s), lo = Math.floor(Math.min(...all) / 60) * 60, hi = Math.max(lo + 60, Math.ceil(Math.max(...all) / 60) * 60), sm = P.length <= 5 && all.length <= 14 && P.every((p) => p.k.length <= 7), hm = (t) => String(Math.floor(t / 60)).padStart(2, "0") + ":" + String(t % 60).padStart(2, "0"), sh = answer.length ? (answer.length <= 5 ? answer.join(", ") : "…") : null, cl = P.filter((p) => p.w > 0 && !p.s.some((t, i) => i > 1 && Math.floor(t / 60) === Math.floor(p.s[i - 2] / 60))), nw = P.reduce((a, p) => a + (p.w > 0 ? p.w - 1 : Math.max(1, p.s.length - 2)), 0);
    push(0, ["Ai quẹt thẻ 3 lần trong một giờ?", "Who swiped 3 times within an hour?"], ["Mỗi chấm là một lần quẹt thẻ. Tìm những người có <b>ít nhất 3 lần</b> trong khoảng <b>không quá 60 phút</b>.", "Each dot is a swipe. Find everyone with <b>at least 3</b> within <b>60 minutes or less</b>."], {});
    push(0, sh ? [`Cảnh báo: ${sh}`, `Alert: ${sh}`] : ["Không ai bị cảnh báo", "Nobody is flagged"], [`Trong ${num(P.length)} người.`, `Out of ${numE(P.length)} ${P.length === 1 ? "person" : "people"}.`], { A: P.map((p) => p.w), dn: P.length });
    push(1, ["Đếm theo từng giờ trên đồng hồ?", "Count by clock hour?"], cl.length ? [`Sẽ sót <b>${cl[0].k}</b>: ba lần quẹt nằm <b>vắt qua hai giờ</b>, không giờ nào đủ ba.`, `That misses <b>${cl[0].k}</b>: the three swipes <b>straddle two hours</b>, so neither hour has three.`] : ["Sẽ sót ba lần quẹt nằm <b>vắt qua hai giờ</b> liền nhau.", "It misses three swipes that <b>straddle two hours</b>."], { hl: cl.length ? P.indexOf(cl[0]) : -1 });
    push(2, ["Chỉ cần xét ba lần liền nhau", "Only look at three in a row"], ["Tách riêng từng người rồi xếp theo giờ. Nếu có ba lần lọt trong một giờ thì <b>ba lần liền nhau</b> nào đó cũng lọt: chỉ cần so lần thứ i với lần thứ i − 2.", "Take each person alone, sorted by time. If any three fit in an hour, some <b>three in a row</b> do too: just compare swipe i with swipe i − 2."], { lines: [0] });
    if (sm) P.forEach((p, q) => { if (p.s.length < 3) { push(2, [`${p.k}: chỉ ${p.s.length} lần`, `${p.k}: only ${p.s.length}`], ["Chưa đủ ba lần quẹt.", "Fewer than three swipes."], { p: q, dn: q + 1, A: P.map((z) => z.w), lines: [1, 2] }); return; } const last = p.w > 0 ? p.w : p.s.length - 1; for (let i = nw <= 10 ? 2 : last; i <= last; i++) { const d = p.s[i] - p.s[i - 2], ok = d <= 60, fin = i === last; push(2, [`${p.k}: ${hm(p.s[i - 2])} → ${hm(p.s[i])} là ${d} phút`, `${p.k}: ${hm(p.s[i - 2])} → ${hm(p.s[i])} is ${d} min`], ok ? ["Không quá 60: <b>cảnh báo</b>!", "At most 60: <b>alert</b>!"] : [fin ? "Quá 60. Hết bộ ba, người này không sao." : "Quá 60, xét bộ ba tiếp theo.", fin ? "Over 60. No more triples, so this person is fine." : "Over 60, try the next three."], { p: q, w: [i - 2, i], ok, dn: fin ? q + 1 : q, A: P.map((z) => z.w), lines: [1, 2, 3] }); } }); else push(2, ["Xét từng người", "Go person by person"], [`${num(P.length)} người, ${num(all.length)} lần quẹt.`, `${numE(P.length)} people, ${numE(all.length)} swipes.`], { lines: [1, 2, 3] });
    end(sh ? [`Cảnh báo: <b>${sh}</b>.`, `Alert: <b>${sh}</b>.`] : ["Không ai bị cảnh báo.", "Nobody is flagged."], ["Chủ yếu là sắp xếp: <b>O(n log n)</b>.", "Mostly sorting: <b>O(n log n)</b>."], ["Tìm k thứ nằm gần nhau? <b>Sắp xếp</b>, rồi so mỗi thứ với thứ cách nó k − 1 chỗ.", "Looking for k things close together? <b>Sort</b>, then compare each with the one k − 1 places earlier."], { A: P.map((p) => p.w), dn: P.length, lines: [4] });
    return { answer, steps, P: sm ? P : [], lo, hi, sm, sh, answer };
  },

  draw(st, g, { P, lo, hi, sm, sh }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(nhật ký quá dài để vẽ)", "(log too long to draw)"]); else { const sw = 58, X = (t) => sw + ((t - lo) / (hi - lo)) * (W - sw - 24), y0 = y + 8, rh = 38, yb = y0 + P.length * rh, nh = (hi - lo) / 60, sp = nh > 12 ? 4 : nh > 6 ? 2 : 1; for (let q = 0; q <= nh; q++) if (q % sp === 0) { const t = lo + q * 60; g.line("h" + q, X(t), y0, X(t), yb, { c: "line", w: 1.2 }); g.text("t" + q, X(t), yb + 13, `${t / 60}:00`, { size: 13 }); } P.forEach((p, q) => { const yy = y0 + (q + 0.5) * rh, seen = st.A && q < st.dn, al = seen && p.w > 0, cu = st.p === q; g.text("n" + q, 28, yy, p.k, { size: 14, bold: true, c: al ? "red" : cu ? "g1" : seen ? "g2" : "soft" }); const win = cu && st.w ? st.w : al ? [p.w - 2, p.w] : null; if (win) g.line("w" + q, X(p.s[win[0]]), yy, X(p.s[win[1]]), yy, { c: cu && !st.ok ? "soft" : "red", w: 8 }); p.s.forEach((t, i) => { const inn = win && i >= win[0] && i <= win[1]; g.box(`d${q}_${i}`, X(t), yy, 13, 13, { t: "", r: 6.5, c: inn && !(cu && !st.ok) ? "red" : inn ? "g1" : st.hl === q ? "g1" : seen ? "g2" : "g0", fill: "solid" }); }); }); y = yb + 28; }
    if (st.done) ans(sh || ["không ai", "nobody"]);
    g.text("floor", 0, y, "");
  },
};
