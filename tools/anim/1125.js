const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1125, Smallest Sufficient Team. Every set of covered skills is one state, adding a person moves to a larger state, and the fewest people for each state is kept. Viewers play, pause, step or scrub, switch language, change speed and try random teams. It reads like a bitmask dynamic programming visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["java", "sql", "css", "test"], [["java"], ["java", "sql"], ["sql", "css"], ["css"], ["test"]]] },
    pair: { name: ["Hai người là đủ", "Two are enough"], input: [["java", "sql", "css", "test"], [["java", "css"], ["sql"], ["java", "sql"], ["css", "test"]]] },
    three: { name: ["Ba kỹ năng", "Three skills"], input: [["java", "sql", "css"], [["java"], ["sql"], ["css"], ["java", "css"]]] },
  },
  random() {
    const R = (a) => Math.floor(Math.random() * a), req = ["java", "sql", "css", "test"].slice(0, 3 + R(2)), k = 3 + R(3), P = Array.from({ length: k }, () => new Set([req[R(req.length)], req[R(req.length)]]));
    req.forEach((x) => { if (!P.some((p) => p.has(x))) P[R(k)].add(x); }); return [req, P.map((p) => req.filter((x) => p.has(x)))];
  },
  code: [
    ["mask[i] = các kỹ năng của người i, mỗi kỹ năng một bit", "mask[i] = skills of person i, one bit per skill"],
    ["size = [vô cực] * 2^k; size[0] = 0", "size = [infinity] * 2^k; size[0] = 0"],
    "for m in range(2^k):",
    "    if size[m] is infinity: continue",
    "    for i, pm in enumerate(mask):",
    "        nm = m | pm",
    "        if size[m] + 1 < size[nm]:",
    "            size[nm] = size[m] + 1",
    "            prev[nm] = m; who[nm] = i",
    "m = full; while m: team.append(who[m]); m = prev[m]",
  ],

  record([req, people]) {
    const k = req.length, n = people.length, steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), s = (x, one, many) => `${x} ${x === 1 ? one : many}`;
    const ini = req.map((x) => x[0].toUpperCase()), L = new Set(ini).size === k ? ini : req.map((_, i) => i < 26 ? String.fromCharCode(65 + i) : "S" + i), bit = new Map(req.map((x, i) => [x, i])), mask = people.map((p) => p.reduce((a, x) => bit.has(x) ? a | (1 << bit.get(x)) : a, 0)), full = (1 << k) - 1;
    const sup = (x) => [...String(x)].map((d) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[d]).join(""), name = (m) => L.filter((_, i) => m >> i & 1).join(""), size = Array(full + 1).fill(Infinity), prev = Array(full + 1).fill(-1), who = Array(full + 1).fill(-1), small = k <= 4, snap = () => small ? { size: size.map((x) => x === Infinity ? null : x) } : {};
    size[0] = 0; const start = snap(), moves = []; let moved = 0;
    for (let m = 0; m <= full; m++) { if (size[m] === Infinity) continue; const better = []; for (let i = 0; i < n; i++) { const t = m | mask[i]; if (t !== m && size[m] + 1 < size[t]) { better.push([i, t, size[t] !== Infinity]); size[t] = size[m] + 1; prev[t] = m; who[t] = i; } } if (better.length) { moved++; if (moves.length < 12) moves.push({ m, better, ...snap() }); } }
    const answer = [], trail = [full]; for (let m = full; m; m = prev[m]) { answer.push(who[m]); trail.push(prev[m]); }
    if (n <= 12) { let best = n + 1; for (let g = 0; g < 1 << n; g++) { let c = 0, all = 0; for (let i = 0; i < n; i++) if (g >> i & 1) { c++; all |= mask[i]; } if (all === full) best = Math.min(best, c); } if (best !== answer.length) throw new Error("trying every group gives " + best); }
    const end = snap(), list = req.slice(0, 6).map((x, i) => `${x} (${L[i]})`).join(", ") + (k > 6 ? ", …" : ""), team = answer.join(", ");

    push(0, ["Kỹ năng cần có, và từng người", "Skills needed, and the people"], [`Cần <b>${k} kỹ năng</b>: ${list}. Có ${n} người, mỗi người biết vài thứ.`, `We need <b>${s(k, "skill", "skills")}</b>: ${list}. There ${n === 1 ? "is" : "are"} ${s(n, "person", "people")}, each with some of them.`], {});
    push(0, ["Chọn ít người nhất mà đủ hết", "The fewest people covering them all"], [`Nhóm <b>${team}</b> gộp lại đủ mọi kỹ năng, chỉ cần <b>${answer.length} người</b>.`, `People <b>${team}</b> together hold every skill, with only <b>${s(answer.length, "person", "people")}</b>.`], { team: answer });
    push(1, ["Thử mọi nhóm người?", "Try every group of people?"], ["Có thể tới 60 người, tức <b>2⁶⁰ nhóm</b>. Chọn trước người biết nhiều nhất cũng <b>có thể sai</b>.", "There may be 60 people, which means <b>2⁶⁰ groups</b>. Taking the most skilled person first <b>can also be wrong</b>."], {});
    push(2, ["Đếm theo bộ kỹ năng, không theo người", "Count skill sets, not people"], [`Kỹ năng thì ít: ${k} cái chỉ có <b>2${sup(k)} = ${full + 1} bộ</b>. Với mỗi bộ, chỉ cần nhớ <b>ít người nhất</b> để có nó.`, `Skills are few: ${k} of them make only <b>2${sup(k)} = ${full + 1} sets</b>. For each set, remember just the <b>fewest people</b> who give it.`], { ...start, grid: true, lines: [0, 1] });
    moves.forEach((v) => { const at = name(v.m), more = v.better.length, one = v.better[0], again = v.better.some((b) => b[2]);
      push(2, v.m ? [`Từ bộ ${at}: ${size[v.m]} người`, `From ${at}: ${s(size[v.m], "person", "people")}`] : ["Bắt đầu: chưa có ai", "Start: nobody yet"], more === 1 ? [`Thêm người <b>${one[0]}</b> thì được bộ <b>${name(one[1])}</b> với ${size[v.m] + 1} người.${again ? " Ít hơn số cũ." : ""}`, `Adding person <b>${one[0]}</b> gives <b>${name(one[1])}</b> with ${s(size[v.m] + 1, "person", "people")}.${again ? " Fewer than before." : ""}`] : [`Thử thêm từng người, <b>${more} lần</b> được bộ mới${again ? " hoặc ít người hơn" : ""}, đều dùng ${size[v.m] + 1} người.`, `Try adding each person: <b>${more} times</b> we get a new set${again ? " or a smaller team" : ""}, all with ${s(size[v.m] + 1, "person", "people")}.`], { size: v.size, grid: true, cur: v.m, fresh: v.better.map((b) => b[1]), add: v.better.map((b) => b[0]), lines: [4, 5, 6, 7, 8] }); });
    if (moved > moves.length) push(2, ["Các bộ còn lại", "The remaining sets"], [`${moved - moves.length} bộ nữa làm <b>y như vậy</b>.`, `${s(moved - moves.length, "more set is", "more sets are")} handled <b>the same way</b>.`], { ...end, grid: true, lines: [2, 4] });
    push(2, [`Bộ đủ: ${answer.length} người`, `Full set: ${s(answer.length, "person", "people")}`], [`Các bộ khác <b>không cải thiện</b> thêm gì. Mỗi bộ có nhớ đã tới từ đâu, nên giờ <b>lần ngược</b> để biết là ai.`, `The other sets <b>improve nothing</b> more. Each set remembers where it came from, so now <b>trace back</b> to see who.`], { ...end, grid: true, trail: [full], lines: [2, 3] });
    answer.slice(0, 8).forEach((i, q) => push(2, [`Lần ngược: người ${i}`, `Trace back: person ${i}`], [`Bộ <b>${name(trail[q])}</b> có được nhờ thêm người ${i} vào ${trail[q + 1] ? `bộ <b>${name(trail[q + 1])}</b>` : "<b>nhóm trống</b>"}.`, `<b>${name(trail[q])}</b> came from adding person ${i} to ${trail[q + 1] ? `<b>${name(trail[q + 1])}</b>` : "the <b>empty team</b>"}.`], { ...end, grid: true, trail: trail.slice(0, q + 2), team: answer.slice(0, q + 1), lines: [9] }));
    const last = { ...end, grid: true, trail, team: answer };
    push(3, [`Kết quả: [${team}]`, `Result: [${team}]`], [`<b>${answer.length} người</b> là ít nhất. Nhóm khác cùng số người cũng được chấp nhận.`, `<b>${s(answer.length, "person", "people")}</b> is the fewest. Another team of the same size is accepted too.`], { ...last, lines: [9] });
    push(3, ["Chi phí", "Cost"], ["Với k kỹ năng và n người: thời gian <b>O(2ᵏ · n)</b>, bộ nhớ <b>O(2ᵏ)</b>. Vì k ≤ 16 nên chỉ khoảng 4 triệu bước.", "With k skills and n people: <b>O(2ᵏ · n)</b> time and <b>O(2ᵏ)</b> memory. As k ≤ 16, that is about 4 million steps."], last);
    push(3, ["Điều nên nhớ", "What to remember"], ["Có hai nhóm đồ vật thì liệt kê tập con của <b>nhóm nhỏ</b>. Muốn trả về cách chọn, nhớ thêm <b>đã tới từ đâu</b>.", "With two kinds of things, list the subsets of the <b>smaller kind</b>. To return the choice itself, also remember <b>where you came from</b>."], last);
    return { answer, steps, k, n, mask, full, name };
  },

  draw(st, g, { k, n, mask, full, name }) {
    const { W } = g, side = W > 640, cx = W / 2, pw = Math.min(side ? 110 : 76, (W - 6) / n), PX = (i) => cx + (i - (n - 1) / 2) * pw, team = st.team || [], add = st.add || [];
    g.text("pt", cx, 10, ["Từng người và kỹ năng của họ", "Each person and their skills"], { size: 14 });
    mask.forEach((m, i) => { const t = team.includes(i), a = add.includes(i); g.box("p" + i, PX(i), 42, pw - 6, 36, { t: name(m) || "–", size: 18, bold: true, c: t ? "g2" : a ? "g1" : "g0", fill: t || a ? "tint" : "pane", on: t || a }); g.text("q" + i, PX(i), 72, [`người ${i}`, side ? `person ${i}` : `no. ${i}`], { size: 14, bold: t || a, c: t ? "g2" : a ? "g1" : "soft" }); });
    const cols = 4, w = Math.min(150, (W - 4) / cols), h = 44, total = full + 1, rows = Math.ceil(total / cols), y0 = 112;
    g.text("floor", 0, y0 + rows * h + 26, "");
    if (!st.grid) return;
    for (let m = 0; m < total; m++) {
      const c = m % cols, x = cx + (c - (cols - 1) / 2) * w, y = y0 + h / 2 + Math.floor(m / cols) * h, v = st.size[m], cur = st.cur === m, fresh = (st.fresh || []).includes(m), way = (st.trail || []).includes(m), known = v !== null, col = way ? "g2" : cur ? "g1" : fresh ? "g3" : known ? "ink" : "line";
      g.box("s" + m, x, y, w - 6, h - 6, { t: "", c: col, fill: way || cur || fresh ? "tint" : "pane", on: cur || way || fresh, dash: !known });
      g.text("n" + m, x - w / 2 + 11, y, m ? name(m) : ["trống", "none"], { size: m ? 16 : 14, a: "start", bold: known, c: col === "line" ? "soft" : col, dim: !known });
      if (known) g.text("v" + m, x + w / 2 - 13, y, String(v), { size: 18, a: "end", bold: true, c: col });
    }
    g.text("cap", cx, y0 + rows * h + 14, ["Số bên phải: ít người nhất để có bộ đó", "Right number: fewest people for that set"], { size: 14 });
  },
};
