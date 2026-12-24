const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1944, Number of Visible People in a Queue. Scanning from the right, a stack keeps the people who can still be seen, and shorter ones are popped for good. Viewers play, pause, step or scrub, switch language, change speed and try random queues. It reads like a monotonic stack visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[10, 6, 8, 5, 11, 9]] },
    tall: { name: ["Đầu và cuối cao", "Tall at both ends"], input: [[5, 1, 2, 3, 10]] },
    up: { name: ["Cao dần", "Growing"], input: [[1, 2, 3, 4, 5]] },
  },
  random() { const a = Array.from({ length: 12 }, (_, i) => i + 2).sort(() => Math.random() - 0.5); return [a.slice(0, 4 + Math.floor(Math.random() * 5))]; },
  code: [
    ["chồng = rỗng", "stack = empty"],
    ["với mỗi người i, từ phải sang trái:", "for each person i, from right to left:"],
    ["    trong khi đỉnh chồng thấp hơn i:", "    while the top of the stack is shorter than i:"],
    ["        lấy ra, đếm thêm 1", "        pop it, count 1"],
    ["    chồng còn người: đếm thêm 1", "    someone still in the stack: count 1"],
    ["    thấy[i] = số đếm;  đặt i lên chồng", "    sees[i] = count;  push i"],
    ["return thấy", "return sees"],
  ],

  record([H]) {
    const n = H.length, small = n <= 8 && Math.max(...H) < 1000, ans = Array(n).fill(0), st = [], log = []; for (let i = n - 1; i >= 0; i--) { const pop = []; let c = 0; while (st.length && H[st.at(-1)] < H[i]) { const x = st.pop(); c++; if (small) pop.push(x); } const top = st.length ? st.at(-1) : -1; if (top >= 0) c++; ans[i] = c; st.push(i); if (small) log.push({ i, pop, top, st: [...st], c }); }
    if (n <= 400) for (let i = 0; i < n; i++) { let c = 0, m = 0; for (let j = i + 1; j < n; j++) { if (m < Math.min(H[i], H[j])) c++; m = Math.max(m, H[j]); } if (c !== ans[i]) throw new Error("looking directly disagrees"); }
    const steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), S = small ? { at: n } : {};
    push(0, ["Nhìn thấy mấy người phía trước?", "How many people can you see?"], ["Mọi người đứng thành hàng, cùng nhìn <b>sang phải</b>. Hai người thấy nhau khi <b>ai đứng giữa cũng thấp hơn cả hai</b>. Mỗi người thấy được mấy người?", "People stand in a row, all looking <b>right</b>. One sees another when <b>everyone between is shorter than both</b>. How many does each person see?"], S);
    push(1, ["Mỗi người nhìn hết hàng?", "Let each scan the row?"], ["Hàng có tới 100\u00a0000 người. Ai cũng nhìn tới cuối là <b>5 tỉ lần nhìn</b>.", "The row can have 100,000 people. Everyone looking to the end makes <b>5 billion looks</b>."], S);
    push(2, ["Thấp mà đứng sau thì khuất", "Short and behind means hidden"], ["Đi từ phải sang. Người đứng sau một người <b>cao hơn và gần hơn</b> sẽ không ai bên trái thấy nữa: <b>bỏ hẳn</b>. Những người còn giữ xếp thành chồng.", "Go from the right. Whoever stands behind someone <b>taller and closer</b> is never seen again from the left: <b>drop them</b>. Those kept form a stack."], { ...S, lines: [0, 1] });
    if (small) log.forEach((l) => { const p = l.pop.map((x) => H[x]); push(2, [`Người cao ${H[l.i]}`, `The person of height ${H[l.i]}`], [(p.length ? `Thấy <b>${p.join(", ")}</b> thấp hơn, và từ nay che khuất họ. ` : "") + (l.top >= 0 ? `Thấy <b>${H[l.top]}</b> cao hơn, tầm mắt dừng ở đó.` : p.length ? "Không còn ai cao hơn." : "Bên phải <b>không có ai</b>."), (p.length ? `Sees the shorter <b>${p.join(", ")}</b> and hides them from now on. ` : "") + (l.top >= 0 ? `Sees the taller <b>${H[l.top]}</b>, and the view stops there.` : p.length ? "Nobody taller is left." : "There is <b>nobody</b> to the right.")], { at: l.i, pop: l.pop, top: l.top, st: l.st, calc: p.length && l.top >= 0 ? [{ t: `${p.length} + 1 = ${l.c}`, c: "g2" }] : undefined, lines: [2, 3, 4, 5] }); });
    else push(2, ["Từng người một", "One person at a time"], ["Lấy khỏi chồng mọi người <b>thấp hơn</b> và đếm họ, rồi đếm thêm <b>người cao hơn đầu tiên</b> nếu có.", "Pop everyone <b>shorter</b> and count them, then count the <b>first taller person</b> if there is one."], { lines: [2, 3, 4, 5] });
    const F = small ? { at: 0, end: true } : {}; push(3, ["Kết quả", "Result"], n <= 10 ? [`Từ trái sang: <b>${ans.join(", ")}</b>.`, `From left to right: <b>${ans.join(", ")}</b>.`] : [`Đã đếm xong cho <b>${n} người</b>.`, `Counted for all <b>${n} people</b>.`], { ...F, lines: [6] });
    push(3, ["Chi phí", "Cost"], ["Mỗi người lên chồng một lần, ra nhiều nhất một lần: <b>một lượt đi qua hàng</b>.", "Each person is pushed once and popped at most once: <b>one pass over the row</b>."], F);
    push(3, ["Điều nên nhớ", "What to remember"], ["Người mới có che <b>mãi mãi</b> người cũ không? Có thì vứt người cũ đi: đó là <b>chồng đơn điệu</b>.", "Does a newcomer hide an old one <b>forever</b>? Then throw the old one away: that is a <b>monotonic stack</b>."], F);
    return { answer: ans, steps, H, ans, n, small };
  },

  draw(st, g, { H, ans, n, small }) {
    const { W } = g, side = W > 640; if (!small) { g.text("big", W / 2, 60, [`hàng có ${n} người`, `a row of ${n} people`], { size: 16 }); g.text("floor", 0, 200, ""); return; }
    const lab = side ? 80 : 40, u = Math.min(64, (W - lab - 4) / n), x0 = W / 2 - (lab + n * u) / 2 + lab, mx = Math.max(...H), by = 184, X = (i) => x0 + (i + 0.5) * u; H.forEach((h, i) => { const hh = 26 + (h / mx) * 122, me = i === st.at && !st.end, p = st.pop?.includes(i), t = st.top === i, seen = i > st.at, out = seen && !st.end && !p && !t && !st.st?.includes(i); g.box("b" + i, X(i), by - hh / 2, u - 8, hh, { t: String(h), size: u < 40 ? 16 : 18, bold: true, c: me ? "g1" : p ? "g2" : t ? "g3" : "g0", fill: me || p || t ? "tint" : "pane", on: me, dim: out, r: 6 }); if (me) g.text("eye", X(i) , by - hh - 13, "→", { size: 18, bold: true, c: "g1" }); }); g.line("gr", x0, by + 2, x0 + n * u, by + 2, { c: "soft", w: 2 });
    g.text("ls", x0 - 6, by + 30, ["thấy", "sees"], { size: 14, a: "end" }); for (let i = 0; i < n; i++) { const d = i >= st.at || st.end, me = i === st.at && !st.end; g.box("c" + i, X(i), by + 30, u - 8, 30, { t: d ? String(ans[i]) : "", size: 17, bold: true, c: !d ? "line" : me || st.end ? "g2" : "g0", fill: d && (me || st.end) ? "tint" : "pane", on: me, dim: !d, r: 5 }); } g.text("cap", W / 2, by + 64, st.at < n && !st.end ? ["xanh lá: thấp hơn, bị che; tím: cao hơn", "green: shorter, now hidden; purple: taller"] : ["số trong cột: chiều cao", "number in a bar: height"], { size: 14 }); g.text("floor", 0, by + 80, "");
  },
};
