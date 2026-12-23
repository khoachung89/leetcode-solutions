const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 761, Special Binary String. The string is drawn as a mountain range where 1 climbs and 0 descends, hills are improved from the inside out, and neighbouring hills swap until the largest comes first. Viewers play, pause, step or scrub, switch language, change speed and try random strings. It reads like a recursive sorting visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["10110011011000"] },
    leet: { name: ["Ví dụ trong đề", "LeetCode example"], input: ["11011000"] },
    deep: { name: ["Lồng hai tầng", "Two levels deep"], input: ["110110110000"] },
  },
  random() {
    const n = 4 + Math.floor(Math.random() * 4);
    let s = "", up = 0, open = 0;
    while (s.length < 2 * n) { const one = open === 0 || up < n && Math.random() < .55; s += one ? "1" : "0"; if (one) { up++; open++; } else open--; }
    return [s];
  },
  code: [
    "def solve(s):",
    "    blocks = []; balance = start = 0",
    "    for i, ch in enumerate(s):",
    '        balance += 1 if ch == "1" else -1',
    ["        if balance == 0:              # chạm đất: hết một ngọn", "        if balance == 0:              # back on the ground: one hill"],
    ["            inner = solve(s[start + 1:i])   # làm phần trong trước", "            inner = solve(s[start + 1:i])   # fix the inside first"],
    '            blocks.append("1" + inner + "0")',
    "            start = i + 1",
    ["    blocks.sort(reverse=True)         # lớn đứng trước", "    blocks.sort(reverse=True)         # largest first"],
    '    return "".join(blocks)',
  ],

  record([s]) {
    const n = s.length, steps = [], bit = (k) => s[k];
    let ids = [...s].map((_, k) => k);
    const word = (list) => list.map(bit).join(""), push = (part, title, text, extra = {}) => steps.push({ part, title, text, ids: [...ids], ...extra });
    const split = (list) => { const out = []; let b = 0, a = 0; list.forEach((k, i) => { b += bit(k) === "1" ? 1 : -1; if (!b) { out.push(list.slice(a, i + 1)); a = i + 1; } }); return out; };
    const tops = split(ids), peaks = (s.match(/10/g) || []).length, half = n / 2, colours = (list) => list.map((b, i) => ({ ids: b, c: i })), hills = (k) => [`${k} ngọn`, `${k} hill${k === 1 ? "" : "s"}`];
    // How many different strings the swaps can reach.
    const ways = (list) => { const parts = split(list), words = parts.map((p) => word(p)), kinds = {}; let r = 1; parts.forEach((p, i) => { const inner = p.slice(1, -1), key = canon(p); kinds[key] = (kinds[key] || 0) + 1; r = r * (i + 1) / kinds[key] * (inner.length ? ways(inner) : 1); }); return Math.round(r); };
    const canon = (p) => "1" + split(p.slice(1, -1)).map(canon).sort().reverse().join("") + "0";

    push(0, ["Vẽ chuỗi thành dãy núi", "Draw the string as mountains"], [`Đọc từ trái: <b>1 đi lên</b>, <b>0 đi xuống</b>. Chuỗi "đặc biệt" là dãy núi không bao giờ chui xuống đất và kết thúc đúng ở mặt đất.`, `Read from the left: <b>1 goes up</b>, <b>0 goes down</b>. A "special" string is a range that never dips below the ground and ends exactly on it.`]);
    push(0, ["Được đổi chỗ hai ngọn kề nhau", "Swap two neighbouring hills"], tops.length > 1 ? [`Chọn hai đoạn đặc biệt <b>đứng sát nhau</b>, như ${word(tops[0])} và ${word(tops[1])}, rồi đổi chỗ. Làm bao nhiêu lần cũng được, kể cả với các ngọn nằm bên trong.`, `Take two special pieces <b>right next to each other</b>, such as ${word(tops[0])} and ${word(tops[1])}, and swap them. Do it as often as you like, also with hills inside a hill.`] : ["Chọn hai đoạn đặc biệt <b>đứng sát nhau</b> rồi đổi chỗ. Ở đây chỉ có một ngọn lớn, nên chỉ đổi được những ngọn nằm <b>bên trong</b>.", "Take two special pieces <b>right next to each other</b> and swap them. Here there is one big hill, so only hills <b>inside</b> it can be swapped."], tops.length > 1 ? { blocks: colours(tops.slice(0, 2)) } : {});
    push(0, ["Tìm chuỗi lớn nhất", "Find the largest string"], ["So hai chuỗi từ trái sang: ai có số 1 sớm hơn thì lớn hơn. Tức là <b>leo cao càng sớm càng tốt</b>.", "Compare strings from the left: the first one to have a 1 where the other has a 0 is larger. In other words, <b>climb as early as you can</b>."]);
    push(1, ["Dồn hết số 1 lên đầu?", "Move all the 1s to the front?"], peaks > 1 ? [`${"1".repeat(half)}${"0".repeat(half)} thì lớn nhất, nhưng <b>không tới được</b>. Đổi chỗ các ngọn không làm mất đỉnh nào: luôn còn <b>${peaks} đỉnh</b>, mà chuỗi kia chỉ có 1.`, `${"1".repeat(half)}${"0".repeat(half)} would be the largest, but it is <b>out of reach</b>. Swapping hills never removes a peak: there are always <b>${peaks} peaks</b>, and that string has only 1.`] : [`Chuỗi này đã là ${s}, chỉ có một đỉnh, nên không có gì để đổi.`, `This string is already ${s}, with a single peak, so there is nothing to swap.`], { peaks: true });
    const W = ways(ids);
    push(1, ["Thử mọi cách đổi chỗ?", "Try every order of swaps?"], [`Từ chuỗi này tới được <b>${W}</b> chuỗi khác nhau${W === 1 ? "" : ", tính cả chính nó"}. Số này tăng theo <b>giai thừa</b> của số ngọn đứng cạnh nhau, nên không thể thử hết với chuỗi dài.`, `From here we can reach <b>${W}</b> different string${W === 1 ? "" : "s, itself included"}. That number grows with the <b>factorial</b> of the number of hills side by side, so long strings are hopeless.`], { blocks: colours(tops) });
    push(2, ["Cắt ở chỗ chạm đất", "Cut where it touches the ground"], [`Đường đi về độ cao 0 ở đâu thì cắt ở đó: được <b>${hills(tops.length)[0]}</b>. Mỗi ngọn là 1 + phần trong + 0, mà phần trong lại là một dãy núi nhỏ hơn.`, `Cut wherever the height is back to 0: that gives <b>${hills(tops.length)[1]}</b>. Each hill is 1 + inside + 0, and the inside is a smaller mountain range.`], { blocks: colours(tops), lines: [0, 1, 2, 3, 4], cuts: true });

    const solve = (lo, hi, depth) => {
      const blocks = colours(split(ids.slice(lo, hi)));
      const show = () => { let p = lo; return blocks.map((b) => { const at = p; p += b.ids.length; return { ...b, at }; }); };
      const sync = () => { ids.splice(lo, hi - lo, ...blocks.flatMap((b) => b.ids)); };
      const area = depth ? { lo, hi, depth } : { depth: 0 };
      if (depth) push(2, [`Vào trong một ngọn: ${word(ids.slice(lo, hi))}`, `Step inside a hill: ${word(ids.slice(lo, hi))}`], blocks.length > 1 ? [`Bỏ số 1 đầu và số 0 cuối, mặt đất nâng lên một bậc. Bên trong có <b>${hills(blocks.length)[0]}</b> để sắp lại.`, `Drop the first 1 and the last 0, so the ground rises by one. Inside there are <b>${hills(blocks.length)[1]}</b> to put in order.`] : ["Bỏ số 1 đầu và số 0 cuối, mặt đất nâng lên một bậc. Bên trong chỉ có <b>một ngọn</b>, nên ở tầng này không có gì để đổi.", "Drop the first 1 and the last 0, so the ground rises by one. Inside there is only <b>one hill</b>, so there is nothing to swap at this level."], { ...area, blocks: show(), lines: [0, 1, 2, 3, 4, 5] });
      let p = lo;
      for (const b of blocks) {
        const size = b.ids.length;
        if (size > 4) { solve(p + 1, p + size - 1, depth + 1); b.ids = ids.slice(p, p + size); }
        p += size;
      }
      let moved = false;
      for (let again = true; again;) {
        again = false;
        for (let i = 0; i + 1 < blocks.length; i++) {
          const x = word(blocks[i].ids), y = word(blocks[i + 1].ids);
          if (x >= y) continue;
          [blocks[i], blocks[i + 1]] = [blocks[i + 1], blocks[i]];
          sync();
          again = moved = true;
          push(2, [`${y} lớn hơn ${x}: đổi chỗ`, `${y} beats ${x}: swap`], [`Ở chỗ khác nhau đầu tiên, ${y} có số 1. Hai ngọn đứng kề nhau nên được đổi: ngọn lớn hơn <b>đứng trước</b>.`, `Where they first differ, ${y} has the 1. The two hills are neighbours, so swapping is allowed: the larger one <b>goes first</b>.`], { ...area, blocks: show(), pair: [i, i + 1], lines: [8] });
        }
      }
      if (blocks.length > 1) push(2, moved ? [depth ? "Bên trong đã lớn nhất" : "Các ngọn đã giảm dần", depth ? "The inside is at its largest" : "The hills now decrease"] : ["Thứ tự này đã tốt nhất", "This order is already the best"], moved ? [`Thứ tự từ lớn tới nhỏ: ${show().map((b) => word(b.ids)).join(", ")}.${depth ? " Gắn lại số 1 và số 0 rồi quay ra ngoài." : ""}`, `From largest to smallest: ${show().map((b) => word(b.ids)).join(", ")}.${depth ? " Put the 1 and the 0 back and return outside." : ""}`] : [`${show().map((b) => word(b.ids)).join(", ")}: đã từ lớn tới nhỏ, không cần đổi.`, `${show().map((b) => word(b.ids)).join(", ")}: already from largest to smallest, nothing to swap.`], { ...area, blocks: show(), lines: [6, 8, 9] });
    };
    solve(0, n, 0);
    const answer = word(ids);
    push(3, answer === s ? ["Kết quả: giữ nguyên", "Result: unchanged"] : [`Kết quả: ${answer}`, `Result: ${answer}`], answer === s ? ["Chuỗi ban đầu đã là chuỗi lớn nhất có thể tới được.", "The string was already the largest one within reach."] : ["Những ngọn leo cao sớm nhất đã đứng trước. Số đỉnh vẫn như cũ, chỉ thứ tự thay đổi.", "The hills that climb earliest now come first. The number of peaks is the same; only the order changed."], { end: true, lines: [9] });
    push(3, ["Vì sao cứ xếp giảm dần là đúng?", "Why is descending order right?"], ["Mỗi ngọn chỉ về mặt đất ở <b>ký tự cuối</b>, nên không ngọn nào là phần đầu của ngọn khác. Hai ngọn khác nhau luôn phân thắng bại, và ngọn thắng đứng trước là tốt nhất.", "A hill returns to the ground only at its <b>last character</b>, so no hill is the beginning of another. Two different hills always have a winner, and the winner should go first."], { end: true });
    push(3, ["Chi phí và điều nên nhớ", "Cost, and what to remember"], ["Mỗi tầng lồng nhau quét lại chuỗi con: xấu nhất <b>O(n²)</b> thời gian và bộ nhớ. Gặp cấu trúc như ngoặc lồng nhau, hãy <b>giải phần trong trước</b>, rồi mới sắp bên ngoài.", "Each level of nesting scans its part again: at worst <b>O(n²)</b> time and memory. With nested structures like brackets, <b>solve the inside first</b>, then order the outside."], { end: true });
    let high = 0, h = 0;
    for (const c of s) high = Math.max(high, h += c === "1" ? 1 : -1);
    return { answer, steps, s, n, high };
  },

  draw(st, g, { s, n, high, answer }) {
    const { W } = g, side = W > 640, u = Math.min(side ? 62 : 40, (W - 8) / n), v = Math.min(u * 1.5, (side ? 170 : 130) / high), x0 = (W - n * u) / 2, ground = 26 + high * v, X = (p) => x0 + p * u, tile = Math.min(u - 3, 36), yt = ground + tile / 2 + 12, shade = (i) => ["g0", "g1", "g3", "g4"][i % 4];
    const owner = {};
    let q = 0;
    st.blocks?.forEach((b, i) => b.ids.forEach((id) => { owner[id] = [b.c, i]; }));
    const inside = (p) => st.lo === undefined || p >= st.lo && p < st.hi;
    g.line("ground", x0, ground, x0 + n * u, ground, { c: "line", w: 2 });
    if (st.depth) g.line("base", X(st.lo), ground - st.depth * v, X(st.hi), ground - st.depth * v, { c: "red", dash: true, w: 2 });
    st.ids.forEach((id, p) => {
      const up = s[id] === "1", next = q + (up ? 1 : -1), own = owner[id], dim = !inside(p), hot = own && st.pair?.includes(own[1]), c = own ? shade(own[0]) : st.end ? "g2" : "ink";
      g.line("m" + id, X(p), ground - q * v, X(p + 1), ground - next * v, { c: dim ? "line" : c, w: hot ? 6 : 4 });
      g.box("t" + id, X(p + .5), yt, tile, tile, { t: s[id], size: Math.min(19, tile * .62), c: dim ? "line" : own || st.end ? c : "line", fill: (own || st.end) && !dim ? "tint" : "pane", on: hot, dim: dim ? .45 : 0, r: 5 });
      if (st.peaks && up && s[st.ids[p + 1]] === "0") { g.box("pk" + id, X(p + 1), ground - next * v - 1, 12, 12, { c: "red", fill: "solid", r: 6, layer: 2 }); }
      if (st.cuts && !next) g.line("cut" + id, X(p + 1), ground - 14, X(p + 1), yt + tile / 2 + 6, { c: "red", w: 2, dash: true });
      q = next;
    });
    const y2 = yt + tile / 2 + 24;
    if (st.blocks && !st.end) {
      let list = st.blocks;
      list.forEach((b) => {
        const a = st.ids.indexOf(b.ids[0]), mid = X(a + b.ids.length / 2);
        g.line("br" + b.ids[0], X(a) + 4, y2 - 12, X(a + b.ids.length) - 4, y2 - 12, { c: shade(b.c), w: 4 });
        const i = list.indexOf(b), hot = st.pair?.includes(i);
        g.text("bn" + b.ids[0], mid, y2 + 5, [`ngọn ${i + 1}`, `hill ${i + 1}`], { c: shade(b.c), bold: hot, size: b.ids.length * u < 48 ? 13 : 14 });
      });
    } else if (st.end) {
      const f = Math.min(20, (W - 100) / n / .62);
      [[["Ban đầu", "Before"], s, "soft"], [["Kết quả", "After"], answer, "g2"]].forEach(([name, w, c], i) => { g.text("en" + i, W / 2 - n * f * .32 - 8, y2 + 8 + i * 28, name, { a: "end", size: 14, c: "ink" }); g.text("ew" + i, W / 2 - n * f * .32 + 4, y2 + 8 + i * 28, w, { a: "start", size: f, c, bold: !!i }); });
    } else if (st.peaks) g.text("pl", W / 2, y2 + 5, ["Chấm đỏ: đỉnh núi", "Red dots: peaks"], { c: "red", size: 14 });
    g.text("floor", 0, y2 + 38, "");
  },
};
