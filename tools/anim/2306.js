const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2306, Naming a Company. Group the ideas by first letter, and for two groups only the endings that they do not share can be swapped. Viewers play, pause, step or scrub, switch language, change speed and try random ideas. It reads like a hashing and counting visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["coffee", "donuts", "time", "toffee"]] },
    more: { name: ["Ba nhóm", "Three groups"], input: [["bat", "bin", "cat", "cog", "day", "din"]] },
    none: { name: ["Đổi ra tên cũ", "Always an old name"], input: [["lack", "back"]] },
  },
  random() { const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), S = new Set(), k = R(5, 7); while (S.size < k) S.add("bcdt"[R(0, 3)] + ["at", "og", "in", "ay"][R(0, 3)]); return [[...S]]; },
  code: [
    ["nhóm[c] = các đuôi của ý tưởng bắt đầu bằng c", "group[c] = endings of ideas starting with c"],
    ["với mỗi cặp nhóm A, B:", "for each pair of groups A, B:"],
    ["    chung = số đuôi có ở cả hai", "    shared = endings found in both"],
    ["    kết quả += 2 · (|A| − chung) · (|B| − chung)", "    result += 2 · (|A| − shared) · (|B| − shared)"],
  ],

  record([ideas]) {
    const G = new Map(); for (const w of ideas) { if (!G.has(w[0])) G.set(w[0], new Set()); G.get(w[0]).add(w.slice(1)); } const K = [...G.keys()].sort(), n = ideas.length, small = K.length <= 5 && Math.max(...K.map((c) => G.get(c).size)) <= 4 && Math.max(...ideas.map((w) => w.length)) <= 7, log = []; let ans = 0; for (let i = 0; i < K.length; i++) for (let j = i + 1; j < K.length; j++) { const A = G.get(K[i]), B = G.get(K[j]); let c = 0; for (const x of A) if (B.has(x)) c++; const v = 2 * (A.size - c) * (B.size - c); ans += v; if (small) log.push({ i, j, c, a: A.size - c, b: B.size - c, v, tot: ans }); } const list = small ? K.map((c) => ({ c, e: [...G.get(c)].sort() })) : [];
    if (n <= 150) { const S = new Set(ideas); let z = 0; for (const a of ideas) for (const b of ideas) if (a !== b && !S.has(b[0] + a.slice(1)) && !S.has(a[0] + b.slice(1))) z++; if (z !== ans) throw new Error("trying every pair of ideas disagrees"); }
    const steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), f = (x) => String(x).replace(/\B(?=(\d{3})+$)/g, "\u00a0"), e = (x) => String(x).replace(/\B(?=(\d{3})+$)/g, ","), E = (k) => `${k} ${k === 1 ? "ending" : "endings"}`;
    push(0, ["Ghép hai ý tưởng thành tên", "Two ideas make a name"], ["Lấy hai ý tưởng khác nhau, <b>đổi chữ đầu cho nhau</b>. Nếu cả hai từ mới đều <b>chưa có trong danh sách</b> thì ghép lại thành một tên. Đếm số tên.", "Take two different ideas and <b>swap their first letters</b>. If both new words are <b>not on the list</b>, together they make a name. Count the names."], {});
    push(1, ["Thử mọi cặp ý tưởng?", "Try every pair of ideas?"], ["Với 50\u00a0000 ý tưởng thì hơn <b>một tỉ cặp</b>, mỗi cặp lại phải tra hai từ mới.", "With 50,000 ideas that is over <b>a billion pairs</b>, each needing two look-ups."], {});
    push(2, ["Xếp nhóm theo chữ đầu", "Group by first letter"], ["Hai ý tưởng <b>cùng chữ đầu</b> thì đổi cũng như không. Với hai nhóm khác nhau, đuôi nào <b>có ở cả hai nhóm</b> thì đổi xong lại ra từ cũ, nên bỏ.", "Ideas with <b>the same first letter</b> swap into themselves. Between two groups, an ending <b>found in both</b> turns into an old word, so it is out."], { lines: [0, 1, 2] });
    if (small) log.forEach((x) => push(2, [`Nhóm ${K[x.i]} và nhóm ${K[x.j]}`, `Group ${K[x.i]} and group ${K[x.j]}`], x.v ? [(x.c ? `Bỏ <b>${x.c} đuôi chung</b>. ` : "Không có đuôi chung. ") + `Còn ${x.a} và ${x.b} đuôi, ghép tự do, <b>tính hai thứ tự</b>.`, (x.c ? `Drop <b>${x.c} shared ${x.c === 1 ? "ending" : "endings"}</b>. ` : "Nothing is shared. ") + `That leaves ${x.a} and ${x.b}, freely paired, <b>in both orders</b>.`] : [`Bỏ <b>${x.c} đuôi chung</b> thì một nhóm <b>không còn gì</b> để ghép.`, `Dropping <b>${x.c} shared ${x.c === 1 ? "ending" : "endings"}</b> leaves one group with <b>nothing to pair</b>.`], { ...x, calc: [{ t: `2 × ${x.a} × ${x.b} = ${x.v}`, c: x.v ? "g2" : "soft" }], lines: [1, 2, 3] }));
    if (!small || !log.length) push(2, ["Duyệt mọi cặp nhóm", "Go over pairs of groups"], K.length < 2 ? ["Chỉ có <b>một nhóm</b> nên không có cặp nào.", "There is just <b>one group</b>, so no pair."] : ["Chỉ có 26 chữ cái nên nhiều nhất <b>325 cặp nhóm</b>.", "With 26 letters there are at most <b>325 pairs of groups</b>."], { lines: [1, 2, 3] });
    const F = small ? { tot: ans, end: true } : {}; push(3, [`Kết quả: ${f(ans)}`, `Result: ${e(ans)}`], small && log.length > 1 ? [`Cộng các cặp nhóm: <b>${log.map((x) => x.v).join(" + ")}</b>.`, `Adding the pairs of groups: <b>${log.map((x) => x.v).join(" + ")}</b>.`] : ans ? [`Có <b>${f(ans)} tên</b> hợp lệ.`, `There ${ans === 1 ? "is" : "are"} <b>${e(ans)} valid ${ans === 1 ? "name" : "names"}</b>.`] : ["Không ghép được <b>tên nào</b>.", "<b>No name</b> can be made."], F);
    push(3, ["Chi phí", "Cost"], ["Mỗi ý tưởng được tra <b>nhiều nhất 25 lần</b>, mỗi lần với một nhóm khác.", "Each idea is looked up <b>at most 25 times</b>, once per other group."], F);
    push(3, ["Điều nên nhớ", "What to remember"], ["Điều kiện chỉ phụ thuộc <b>chữ đầu và đuôi</b> thì gom nhóm, rồi <b>nhân số lượng</b> thay vì duyệt từng cặp.", "When a condition depends only on <b>first letter and ending</b>, group and <b>multiply counts</b> instead of walking the pairs."], F);
    return { answer: ans, steps, list, n, small };
  },

  draw(st, g, { list, n, small }) {
    const { W } = g; if (!small) { g.text("big", W / 2, 60, [`${n} ý tưởng`, `${n} ${n === 1 ? "idea" : "ideas"}`], { size: 16 }); g.text("floor", 0, 200, ""); return; }
    const mx = Math.max(...list.map((r) => r.e.length)), u = Math.min(104, (W - 66) / mx), x0 = W / 2 - (56 + mx * u) / 2, sel = st.i !== undefined && !st.end, oth = (r) => (r === st.i ? list[st.j].e : r === st.j ? list[st.i].e : []); list.forEach((r, k) => { const y = 32 + k * 50, me = sel && (k === st.i || k === st.j), c = k === st.i && sel ? "g0" : k === st.j && sel ? "g1" : "g3"; g.box("h" + k, x0 + 22, y, 40, 40, { t: r.c, size: 20, bold: true, c: sel && !me ? "line" : c, fill: sel && !me ? "pane" : "solid", ink: sel && !me ? undefined : "bg", r: 8 }); r.e.forEach((w, i) => { const sh = me && oth(k).includes(w); g.box(`e${k}-${i}`, x0 + 56 + (i + 0.5) * u, y, u - 8, 36, { t: w, size: 16, bold: me && !sh, c: sel && !me ? "line" : sh ? "red" : c, fill: me && !sh ? "tint" : sel ? "pane" : "tint", dash: sh, on: me && !sh, r: 6 }); }); });
    const Y = 32 + list.length * 50; g.text("cap", W / 2, Y, sel ? ["gạch đứt: đuôi chung, bị loại", "dashed: shared endings, ruled out"] : ["ô đậm: chữ đầu, ô nhạt: phần đuôi", "solid: first letter, light: endings"], { size: 14 }); g.text("t", W / 2, Y + 30, st.tot !== undefined ? [`đã đếm: ${st.tot}`, `counted: ${st.tot}`] : "", { size: 18, bold: true, c: "g2" }); g.text("floor", 0, Y + 48, "");
  },
};
