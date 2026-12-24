const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2092, Find All People With Secret. Meetings are handled one time slot at a time: everyone linked to someone who knows learns the secret, and the other links are forgotten. Viewers play, pause, step or scrub, switch language, change speed and try random schedules. It reads like a union find by time visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [6, [[1, 2, 5], [2, 3, 8], [1, 5, 10], [3, 4, 3]], 1] },
    same: { name: ["Cùng một giờ", "All at once"], input: [5, [[3, 4, 2], [1, 2, 1], [2, 3, 1]], 1] },
    late: { name: ["Gặp quá sớm", "Met too early"], input: [4, [[3, 1, 3], [1, 2, 2], [0, 3, 3]], 3] },
  },
  random() { const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), n = R(5, 7), M = [], s = new Set(), t = R(5, 7); while (M.length < t) { const a = R(0, n - 1), b = R(0, n - 1), h = R(1, 4); if (a === b || s.has([Math.min(a, b), Math.max(a, b), h].join())) continue; s.add([Math.min(a, b), Math.max(a, b), h].join()); M.push([a, b, h]); } return [n, M, R(1, n - 1)]; },
  code: [
    ["xếp các cuộc gặp theo giờ", "sort the meetings by time"],
    ["biết = {0, người đầu tiên}", "knows = {0, first person}"],
    ["với mỗi giờ, lấy mọi cuộc gặp lúc đó:", "for each time, take all its meetings:"],
    ["    gộp những người gặp nhau thành nhóm", "    join the people who meet into groups"],
    ["    nhóm có người biết: cả nhóm biết", "    a group with someone who knows: all know"],
    ["    nhóm khác: tách ra, quên các cuộc gặp này", "    other groups: split up, forget these links"],
    ["return biết", "return knows"],
  ],

  record([n, M, fp]) {
    const S = [...M].sort((a, b) => a[2] - b[2]), pa = Array.from({ length: n }, (_, i) => i), fd = (x) => { while (pa[x] !== x) x = pa[x] = pa[pa[x]]; return x; }; pa[fd(fp)] = fd(0); const small = n <= 7 && M.length <= 8 && new Set(M.map((x) => x[2])).size <= 5, log = [], kn = () => Array.from({ length: n }, (_, i) => i).filter((i) => fd(i) === fd(0)); for (let i = 0; i < S.length; ) { let j = i; const old = small ? kn() : null; while (j < S.length && S[j][2] === S[i][2]) { pa[fd(S[j][0])] = fd(S[j][1]); j++; } const E = S.slice(i, j); if (small) { const k = kn(); log.push({ t: S[i][2], E, old, k, nw: k.filter((x) => !old.includes(x)) }); } const P = new Set(); for (const [a, b] of E) { P.add(a); P.add(b); } const z = fd(0), rs = [...P].filter((x) => fd(x) !== z); for (const x of rs) pa[x] = x; i = j; } const ans = kn();
    if (n * M.length <= 40000) { const k = new Set([0, fp]); for (const t of [...new Set(S.map((x) => x[2]))]) { const E = S.filter((x) => x[2] === t); for (let ch = true; ch; ) { ch = false; for (const [a, b] of E) if (k.has(a) !== k.has(b)) { k.add(a); k.add(b); ch = true; } } } if ([...k].sort((a, b) => a - b).join() !== ans.join()) throw new Error("spreading the secret directly disagrees"); }
    const steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), T = small ? { k: [...new Set([0, fp])].sort((a, b) => a - b), E: [], nw: [] } : {}, V = (a) => a.join(", ");
    push(0, ["Ai sẽ biết bí mật?", "Who ends up knowing?"], [`Lúc đầu người 0 kể cho <b>người ${fp}</b>. Ai biết thì kể cho mọi người mình gặp, và trong cùng một giờ thì <b>truyền tiếp ngay</b>. Cuối cùng ai biết?`, `Person 0 first tells <b>person ${fp}</b>. Whoever knows tells everyone they meet, and within one time slot it <b>passes on at once</b>. Who knows in the end?`], T);
    push(1, ["Gộp hết rồi xem chung nhóm?", "Just join everyone who meets?"], ["Sai: gặp nhau <b>trước khi</b> người kia biết thì không nghe được gì. <b>Thứ tự thời gian</b> mới quyết định.", "Wrong: meeting someone <b>before</b> they know tells you nothing. The <b>order in time</b> decides."], T);
    push(2, ["Xử lý từng giờ một", "One time slot at a time"], ["Mỗi giờ, gộp những người gặp nhau. Nhóm nào có người biết thì <b>cả nhóm biết</b>. Nhóm còn lại <b>tách ra như chưa từng gặp</b>.", "In each slot, join the people who meet. If one in a group knows, <b>all of them do</b>. The other groups <b>split as if they never met</b>."], { ...T, lines: [0, 1, 2] });
    if (small) log.forEach((l) => { const m = l.E.map(([a, b]) => `${a} và ${b}`).join(", "), me = l.E.map(([a, b]) => `${a} and ${b}`).join(", "), rest = l.E.filter(([a]) => !l.k.includes(a)).length; push(2, [`Lúc ${l.t} giờ`, `Time ${l.t}`], [`Gặp nhau: ${m}. ` + (l.nw.length ? `<b>Người ${V(l.nw)} biết thêm.</b>` : rest === l.E.length ? "<b>Không ai trong đó biết</b>, nên quên luôn." : "<b>Không có ai biết thêm.</b>"), `Meeting: ${me}. ` + (l.nw.length ? `<b>${l.nw.length === 1 ? "Person" : "People"} ${V(l.nw)} now ${l.nw.length === 1 ? "knows" : "know"}.</b>` : rest === l.E.length ? "<b>None of them knows</b>, so forget it." : "<b>Nobody new learns it.</b>")], { k: l.k, E: l.E, nw: l.nw, t: l.t, lines: [2, 3, ...(rest < l.E.length ? [4] : []), ...(rest ? [5] : [])] }); });
    else push(2, ["Lần lượt từng giờ", "Slot by slot"], ["Gộp, xem ai chung nhóm với <b>người 0</b>, rồi tách những người còn lại.", "Join, see who shares a group with <b>person 0</b>, then split the rest."], { lines: [2, 3, 4, 5] });
    const F = small ? { k: ans, E: [], nw: [], end: true } : {}; push(3, [`Kết quả: ${ans.length} người biết`, `Result: ${ans.length} ${ans.length === 1 ? "person knows" : "people know"}`], n <= 12 ? [`Đó là <b>${V(ans)}</b>.`, `They are <b>${V(ans)}</b>.`] : [`Trong ${n} người, <b>${ans.length} người</b> nghe được bí mật.`, `Of ${n} people, <b>${ans.length}</b> hear the secret.`], { ...F, lines: [6] });
    push(3, ["Chi phí", "Cost"], ["Xếp các cuộc gặp là phần tốn nhất: <b>m log m</b>. Gộp và tách gần như tức thì.", "Sorting the meetings costs the most: <b>m log m</b>. Joining and splitting are almost free."], F);
    push(3, ["Điều nên nhớ", "What to remember"], ["Tập hợp rời không biết thời gian. Muốn có, xử lý <b>từng đợt</b> và <b>gỡ những gì vô ích</b> trước khi sang đợt sau.", "Union find knows nothing of time. To add it, work <b>in batches</b> and <b>undo what did not help</b> before the next."], F);
    return { answer: ans, steps, n, tm: small ? log.map((l) => l.t) : [], cnt: M.length, small };
  },

  draw(st, g, { n, tm, cnt, small }) {
    const { W } = g; if (!small) { g.text("big", W / 2, 60, [`${n} người, ${cnt} cuộc gặp`, `${n} people, ${cnt} ${cnt === 1 ? "meeting" : "meetings"}`], { size: 16 }); g.text("floor", 0, 200, ""); return; }
    const rx = Math.min(170, W / 2 - 34), ry = 82, cy = 112, P = Array.from({ length: n }, (_, i) => [W / 2 + rx * Math.cos(Math.PI + (2 * Math.PI * i) / n), cy + ry * Math.sin(Math.PI + (2 * Math.PI * i) / n)]); st.E.forEach(([a, b]) => { const ok = st.k.includes(a); g.line(`e${Math.min(a, b)}-${Math.max(a, b)}`, ...P[a], ...P[b], { c: ok ? "g2" : "soft", w: ok ? 4 : 2.5, dash: !ok, layer: 0 }); }); P.forEach(([x, y], i) => { const k = st.k.includes(i); g.box("p" + i, x, y, 42, 42, { t: String(i), size: 18, bold: true, c: st.end && k ? "g2" : k ? "g1" : "g0", fill: k ? "tint" : "pane", on: st.nw.includes(i), r: 21, layer: 1 }); });
    const y = cy + ry + 46; g.text("cap", W / 2, y, ["màu cam: đã biết; nét đứt: gặp mà không biết", "orange: knows; dashed: met, but neither knows"], { size: 14 }); const u = Math.min(74, (W - 4) / Math.max(1, tm.length)); tm.forEach((t, i) => { const d = st.end || (st.t != null && t < st.t), me = t === st.t; g.box("t" + i, W / 2 + (i - (tm.length - 1) / 2) * u, y + 34, u - 8, 28, { t: [`${t} giờ`, `time ${t}`], size: 14, bold: me, c: me ? "g1" : d ? "soft" : "g0", fill: me ? "tint" : "pane", on: me, dim: d, r: 6 }); }); g.text("floor", 0, y + 56, "");
  },
};
