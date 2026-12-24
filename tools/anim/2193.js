const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2193, Minimum Number of Moves to Make Palindrome. Match the outermost letter with its nearest partner from the other end, swap it into place, and shrink inwards. Viewers play, pause, step or scrub, switch language, change speed and try random strings. It reads like a two-pointer swapping visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["letelt"] },
    lone: { name: ["Có chữ lẻ", "With a lone letter"], input: ["aabbc"] },
    long: { name: ["Tám chữ", "Eight letters"], input: ["abcdabcd"] },
  },
  random() { const h = 2 + Math.floor(Math.random() * 2), a = []; for (let i = 0; i < h; i++) { const c = "abcd"[Math.floor(Math.random() * 4)]; a.push(c, c); } if (Math.random() < 0.5) a.push("abcde"[Math.floor(Math.random() * 5)]); for (let i = a.length - 1; i; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return [a.join("")]; },
  code: [
    ["trái, phải = hai đầu chuỗi;  bước = 0", "left, right = the two ends;  moves = 0"],
    ["khi trái < phải:", "while left < right:"],
    ["    k = chữ giống s[trái], tìm từ phải vào", "    k = letter equal to s[left], from the right"],
    ["    k = trái: chữ lẻ, đẩy nó sang phải 1", "    k = left: a lone letter, nudge it right by 1"],
    ["    ngược lại: đổi chỗ dần đưa k tới phải", "    otherwise: swap it step by step to right"],
    ["        bước += phải − k;  thu hẹp hai đầu", "        moves += right − k;  move both ends in"],
    ["return bước", "return moves"],
  ],

  record([s]) {
    const n = s.length, ch = [...s], id = ch.map((_, i) => i), small = n <= 9, log = []; let l = 0, r = n - 1, mv = 0; const sw = (i) => { [ch[i], ch[i + 1]] = [ch[i + 1], ch[i]]; [id[i], id[i + 1]] = [id[i + 1], id[i]]; }; while (l < r) { let k = r; while (ch[k] !== ch[l]) k--; const o = mv, b4 = [...id], c = ch[l]; if (k === l) { sw(l); mv++; if (small) log.push({ lone: true, l, r, k, c, o, mv, b4, id: [...id], me: id[l + 1] }); continue; } for (let j = k; j < r; j++) sw(j); mv += r - k; if (small) log.push({ l, r, k, c, o, mv, b4, id: [...id], me: id[r], pa: id[l] }); l++; r--; }
    if (ch.join("") !== [...ch].reverse().join("")) throw new Error("the result is not a palindrome"); if (n <= 7) { const seen = new Set([s]); let q = [s], d = 0, z = -1; while (z < 0) { for (const x of q) if (x === [...x].reverse().join("")) z = d; if (z >= 0) break; const nx = []; for (const x of q) for (let i = 0; i + 1 < n; i++) { const y = x.slice(0, i) + x[i + 1] + x[i] + x.slice(i + 2); if (!seen.has(y)) { seen.add(y); nx.push(y); } } q = nx; d++; } if (z !== mv) throw new Error("breadth-first search over strings disagrees"); }
    const steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), I0 = s.split("").map((_, i) => i), S = small ? { id: I0, l: 0, r: n - 1, st: true } : {}, f = (x) => String(x).replace(/\B(?=(\d{3})+$)/g, "\u00a0"), e = (x) => String(x).replace(/\B(?=(\d{3})+$)/g, ","), G = [...log];
    push(0, ["Xếp thành chuỗi đối xứng", "Rearrange into a palindrome"], ["Mỗi bước đổi chỗ <b>hai chữ đứng cạnh nhau</b>. Ít nhất mấy bước thì chuỗi đọc xuôi ngược như nhau? (Đề bảo đảm luôn làm được.)", "Each move swaps <b>two neighbouring letters</b>. What is the fewest moves until it reads the same both ways? (It is always possible.)"], S);
    push(1, ["Có vô số chuỗi đích", "Many possible targets"], ["Từ một chuỗi có thể tới <b>rất nhiều chuỗi đối xứng</b>, chưa biết chuỗi nào gần nhất. Thử hết thì không nổi.", "Many <b>different palindromes</b> can be reached, and we do not know which is nearest. Trying them all is hopeless."], S);
    push(2, ["Lo hai đầu trước", "Settle the two ends first"], ["Giữ nguyên chữ ngoài cùng bên trái. Tìm bạn của nó <b>gần đầu phải nhất</b>, đẩy ra đầu phải. Hai đầu xong thì <b>bỏ qua, làm tiếp bên trong</b>.", "Keep the leftmost letter. Find its partner <b>nearest the right end</b> and push it there. Then <b>set both aside and continue inside</b>."], { ...S, lines: [0, 1, 2] });
    if (small) for (let j = 0; j < G.length; j++) { const x = G[j]; if (x.lone) { push(2, [`Chữ "${x.c}" không có bạn`, `"${x.c}" has no partner`], ["Nó là <b>chữ lẻ</b>, chỗ của nó ở chính giữa. Đẩy nhẹ sang phải <b>một bước</b> rồi xét lại.", "It is the <b>lone letter</b> and belongs in the middle. Nudge it right by <b>one move</b> and look again."], { id: x.id, l: x.l, r: x.r, me: x.me, mv: x.mv, calc: [{ t: [`số bước: ${x.o} → ${x.mv}`, `moves: ${x.o} → ${x.mv}`], c: "g1" }], lines: [2, 3] }); continue; } const d = x.r - x.k; push(2, [`Ghép cặp "${x.c}"`, `Pair up "${x.c}"`], d ? [`Bạn của nó còn cách đầu phải <b>${d} bước</b>: đổi chỗ dần ra ngoài.`, `Its partner is <b>${d} ${d === 1 ? "move" : "moves"}</b> from the right end: swap it outwards.`] : ["Bạn của nó <b>đã ở đúng chỗ</b>.", "Its partner is <b>already in place</b>."], { id: x.id, l: x.l, r: x.r, me: x.me, pa: x.pa, mv: x.mv, calc: d ? [{ t: [`số bước: ${x.o} → ${x.mv}`, `moves: ${x.o} → ${x.mv}`], c: "g1" }] : undefined, lines: d ? [2, 4, 5] : [2, 5] }); }
    else push(2, ["Thu dần vào trong", "Work inwards"], ["Mỗi lần chốt được <b>một cặp</b> ở hai đầu.", "Each round settles <b>one pair</b> at the ends."], { lines: [1, 2, 3, 4, 5] });
    push(2, ["Vì sao tham lam là đúng?", "Why is greedy right?"], ["Cặp nào nằm ngoài cũng phải tách khỏi các chữ khác đúng chừng đó bước. Đưa cặp nào ra trước <b>không làm cặp khác tốn thêm</b>.", "Whichever pair goes outside, the same letters must be crossed. Settling this pair first <b>never costs the others more</b>."], small ? { id: [...id], l: 9, r: -1, mv } : {});
    const F = small ? { id: [...id], l: 9, r: -1, mv, end: true } : {}; push(3, [`Kết quả: ${f(mv)}`, `Result: ${e(mv)}`], small ? [mv ? `<b>${mv} bước</b> để được "${ch.join("")}".` : "Chuỗi <b>đã đối xứng sẵn</b>.", mv ? `<b>${mv} ${mv === 1 ? "move" : "moves"}</b> to reach "${ch.join("")}".` : "It is <b>already a palindrome</b>."] : [mv ? `Tốn <b>${f(mv)} bước</b>.` : "Chuỗi <b>đã đối xứng sẵn</b>.", mv ? `It takes <b>${e(mv)} ${mv === 1 ? "move" : "moves"}</b>.` : "It is <b>already a palindrome</b>."], { ...F, lines: [6] });
    push(3, ["Chi phí", "Cost"], ["Mỗi cặp dò và đẩy tối đa n ô: <b>n²</b>, với n không quá 2000.", "Each pair scans and moves at most n cells: <b>n²</b>, with n up to 2000."], F);
    push(3, ["Điều nên nhớ", "What to remember"], ["Chuỗi đối xứng thì làm <b>từ ngoài vào trong</b>: mỗi lần chốt một cặp, bài toán nhỏ đi hai chữ.", "With palindromes, work <b>from the outside in</b>: each settled pair makes the problem two letters smaller."], F);
    return { answer: mv, steps, s, n, small };
  },

  draw(st, g, { s, n, small }) {
    const { W } = g; if (!small) { g.text("big", W / 2, 60, [`chuỗi ${n} chữ`, `${n} ${n === 1 ? "letter" : "letters"}`], { size: 16 }); g.text("floor", 0, 200, ""); return; }
    const u = Math.min(70, (W - 8) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * u, y = 76, pos = []; st.id.forEach((v, i) => (pos[v] = i)); for (let v = 0; v < n; v++) { const p = pos[v], me = v === st.me, pa = v === st.pa, done = st.end || p < st.l || p > st.r; g.box("c" + v, X(p), y, u - 10, 44, { t: s[v], size: 20, bold: true, c: me ? "g1" : pa ? "g0" : done && !st.st ? "g2" : "g0", fill: me || pa || (done && !st.st) ? "tint" : "pane", on: me || pa, r: 6, layer: me ? 2 : 1 }); } if (st.pa !== undefined && st.pa >= 0) g.line("arc", X(pos[st.pa]), y - 24, X(pos[st.me]), y - 24, { bend: Math.min(38, (pos[st.me] - pos[st.pa]) * 10), c: "g1", w: 3 }); if (st.end) for (let i = 0; i < n - 1 - i; i++) g.line("q" + i, X(i), y - 24, X(n - 1 - i), y - 24, { bend: Math.min(38, (n - 1 - 2 * i) * 8), c: "g2", w: 2 });
    g.text("mv", W / 2, y + 56, st.mv !== undefined ? [`số bước: ${st.mv}`, `moves: ${st.mv}`] : "", { size: 18, bold: true, c: "g3" }); g.text("floor", 0, y + 74, "");
  },
};
