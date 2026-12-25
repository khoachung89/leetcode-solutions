const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4130, Time Needed to Receive Candy. Two queues share a bag of twelve candies every five minutes, and candies one queue cannot use pass to the other. Bob stands last among the children, so we simulate bag by bag until his queue is served. Viewers play, pause, step or scrub, switch language, change speed and try random queues.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [6, 24] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [9, 15] },
    ex1: { name: ["Có ngay túi đầu", "In the first bag"], input: [2, 9] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(0, 12), r(0, 30)];
  },
  code: [
    ["trẻ = numChildren + 1        # Bob đứng cuối", "children = numChildren + 1   # Bob is last"],
    ["lặp lại, mỗi vòng một túi:", "repeat, one bag per round:"],
    ["    phần_trẻ = 8 + max(0, 4 − người_lớn)", "    child_share = 8 + max(0, 4 − adults)"],
    ["    nếu trẻ ≤ phần_trẻ: return phút", "    if children ≤ child_share: return time"],
    ["    phần_lớn = 4 + max(0, 8 − trẻ)", "    adult_share = 4 + max(0, 8 − children)"],
    ["    trẻ −= phần_trẻ, người_lớn −= phần_lớn, phút += 5", "    children −= child_share, adults −= adult_share, time += 5"],
  ],

  record([A, C]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    let a = A, c = C + 1, t = 0; const log = []; while (true) { const cs = 8 + Math.max(0, 4 - a), as = 4 + Math.max(0, 8 - c), l = { t, a, c, cs, ga: Math.min(a, as), gc: Math.min(c, cs), last: c <= cs }; log.push(l); if (l.last) break; a -= l.ga; c -= cs; t += 5; }
    const answer = t, naive = Math.floor(C / 8) * 5, pic = (l) => ({ a: l.a, c: l.c });
    push(0, ["Hai hàng chờ kẹo", "Two queues for candy"], [`Có ${A} người lớn và ${C} trẻ em, <b>Bob đứng cuối</b> hàng trẻ em. Cứ 5 phút, bắt đầu từ phút 0, có một túi <b>12 viên</b>.`, `There ${A === 1 ? "is 1 adult" : `are ${A} adults`} and ${C} ${C === 1 ? "child" : "children"}, with <b>Bob last</b> in the children's queue. Every 5 minutes, from minute 0, comes a bag of <b>12 candies</b>.`], pic(log[0]));
    push(0, ["Chia 8 và 4, thừa thì chuyển", "Split 8 and 4, pass on the rest"], ["Mỗi túi: <b>8</b> viên cho trẻ em, <b>4</b> viên cho người lớn. Hàng nào không dùng hết thì phần thừa <b>sang hàng kia</b>.", "Each bag: <b>8</b> for the children, <b>4</b> for the adults. Whatever one queue cannot use <b>goes to the other</b>."], pic(log[0]));
    push(0, ["Bob nhận kẹo lúc nào?", "When does Bob get his?"], [`Vào phút <b>${answer}</b>.`, `At minute <b>${answer}</b>.`], pic(log[0]));
    push(1, ["Chia thẳng cho 8?", "Just divide by 8?"], naive !== answer ? [`Bob đứng thứ ${C + 1}, chia 8 thì ra phút <b>${naive}</b>. Nhưng hàng người lớn cạn sớm nên trẻ em được thêm kẹo: đúng là <b>${answer}</b>.`, `Bob is number ${C + 1}; dividing by 8 says minute <b>${naive}</b>. But the adults run out early, so the children get extra: it is <b>${answer}</b>.`] : ["Ở đây tình cờ đúng. Nhưng khi người lớn ít hơn 4, trẻ em <b>được thêm kẹo thừa</b> và Bob có thể được sớm hơn.", "It works here by luck. But with fewer than 4 adults the children <b>get the leftovers</b> and Bob may be served sooner."], pic(log[0]));
    push(2, ["Cứ mô phỏng từng túi", "Just simulate each bag"], ["Bob luôn đứng cuối, nên chỉ cần đếm: túi nào đủ cho <b>cả hàng trẻ em</b> thì Bob được kẹo ở túi đó.", "Bob is always last, so counting is enough: the first bag that covers <b>the whole children's queue</b> reaches him."], { ...pic(log[0]), lines: [0, 1] });
    log.forEach((l) => { const ex = l.cs - 8; push(2, [`Phút ${l.t}: phần của trẻ em là ${l.cs}`, `Minute ${l.t}: the children get ${l.cs}`], [`${ex ? `Chỉ còn ${l.a} người lớn, thừa ${ex} viên: 8 + ${ex} = ${l.cs}. ` : `Người lớn dùng hết 4 viên, trẻ em có 8. `}Hàng trẻ em còn ${l.c}: <b>${l.last ? "đủ cho cả Bob" : "chưa tới Bob"}</b>.`, `${ex ? `Only ${l.a} adult${es(l.a)} left, ${ex} spare: 8 + ${ex} = ${l.cs}. ` : `The adults use all 4, the children have 8. `}The children's queue has ${l.c}: <b>${l.last ? "enough to reach Bob" : "not yet Bob"}</b>.`], { ...l, lines: l.last ? [2, 3] : [2, 3] }); if (!l.last) push(2, ["Hai hàng ngắn lại", "Both queues shrink"], [`Trẻ em: ${l.c} − ${l.cs} = <b>${l.c - l.cs}</b>. Người lớn: ${l.a} − ${l.ga} = <b>${l.a - l.ga}</b>. Chờ 5 phút.`, `Children: ${l.c} − ${l.cs} = <b>${l.c - l.cs}</b>. Adults: ${l.a} − ${l.ga} = <b>${l.a - l.ga}</b>. Wait 5 minutes.`], { t: l.t + 5, a: l.a - l.ga, c: l.c - l.cs, lines: [4, 5] }); });
    const z = log.at(-1); end([`Bob nhận kẹo ở phút <b>${answer}</b>.`, `Bob gets his candy at minute <b>${answer}</b>.`], ["Mỗi túi phục vụ ít nhất 8 trẻ, nên với 100 trẻ chỉ cần khoảng <b>13 túi</b>.", "Each bag serves at least 8 children, so 100 children take about <b>13 bags</b>."], ["Số nhỏ thì cứ <b>mô phỏng thẳng</b>. Chỉ cần tính phần thừa theo số người <b>trước khi phát</b>.", "With small numbers, <b>simulate directly</b>. Just compute the leftovers from the queues <b>before serving</b>."], { ...z, lines: [3] });
    return { answer, steps, A, C };
  },

  draw(st, g, { A, C, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const line = (k, tot, left, got, hue, bob, words) => { note(k + "n", words); const m = Math.min(16, Math.floor((W - 10) / 24)), rows = Math.max(1, Math.ceil(tot / m)), gone = tot - left, w = Math.min(tot, m) * 24; for (let i = 0; i < tot; i++) { const r = Math.floor(i / m), last = bob && i === tot - 1; g.box(k + i, W / 2 - w / 2 + (i % m + .5) * 24, y + 13 + r * 26, 21, 21, { r: 11, size: 13, bold: true, t: last ? "B" : "", ...look((last ? "red" : hue) + (i < gone ? "-" : i < gone + got ? "#" : "")) }); } y += rows * 26 + 8; };
    if (st.t !== undefined) chips("t", [[`phút ${st.t}`, `minute ${st.t}`]], () => "g3"); else chips("t", [["phút 0", "minute 0"]], () => "");
    line("c", C + 1, st.c, st.gc || 0, "g0", true, [`trẻ em còn ${st.c} (B là Bob)`, `children left ${st.c} (B is Bob)`]);
    line("a", A, st.a, st.ga || 0, "g1", false, [`người lớn còn ${st.a}`, `adults left ${st.a}`]);
    const bag = Array.from({ length: 12 }, (_, i) => i); if (st.cs) { note("bn", [`túi 12 viên: ${st.gc} cho trẻ em, ${st.ga} cho người lớn`, `bag of 12: ${st.gc} for children, ${st.ga} for adults`]); cells("b", bag.map(() => ""), (v, i) => (i < st.gc ? "g0#" : i < st.gc + st.ga ? "g1#" : "-"), { idx: false, h: 18, max: 25 }); } else { note("bn", ["túi 12 viên: 8 cho trẻ em, 4 cho người lớn", "bag of 12: 8 for children, 4 for adults"]); cells("b", bag.map(() => ""), (v, i) => (i < 8 ? "g0" : "g1"), { idx: false, h: 18, max: 25 }); }
    if (st.done) ans([`phút ${answer}`, `minute ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
