const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 765, Couples Holding Hands. People sit on double seats, a graph below joins the two seats each couple is split over, and every swap cuts one couple out of a cycle. Viewers play, pause, step or scrub, switch language, change speed and try random rows. It reads like a cycle decomposition visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[0, 2, 4, 6, 3, 1, 7, 9, 8, 5]] },
    ring: { name: ["Một vòng dài", "One long cycle"], input: [[0, 2, 4, 6, 7, 1, 3, 5]] },
    calm: { name: ["Đã ngồi đúng", "Already seated"], input: [[3, 2, 0, 1, 5, 4]] },
  },
  random() {
    const n = 4 + Math.floor(Math.random() * 2), row = Array.from({ length: 2 * n }, (_, i) => i);
    for (let i = row.length - 1; i; i--) { const j = Math.floor(Math.random() * (i + 1)); [row[i], row[j]] = [row[j], row[i]]; }
    return [row];
  },
  code: [
    "pos = {person: seat for seat, person in enumerate(row)}",
    "swaps = 0",
    ["for i in range(0, len(row), 2):      # từng ghế đôi", "for i in range(0, len(row), 2):      # each double seat"],
    ["    partner = row[i] ^ 1             # 0-1, 2-3, 4-5 là một cặp", "    partner = row[i] ^ 1             # 0-1, 2-3, 4-5 are couples"],
    "    j = pos[partner]",
    "    if j != i + 1:",
    "        other = row[i + 1]",
    "        row[i + 1], row[j] = partner, other",
    "        pos[partner], pos[other] = i + 1, j",
    "        swaps += 1",
    "return swaps",
  ],

  record([start]) {
    const row = [...start], n = row.length / 2, steps = [], pos = [];
    row.forEach((p, i) => { pos[p] = i; });
    const cycles = () => { const seen = new Set(), out = []; for (let s = 0; s < n; s++) { const ring = []; let at = s; while (!seen.has(at)) { seen.add(at); ring.push(at); const next = [0, 1].map((k) => pos[row[2 * at + k] ^ 1] >> 1).find((x) => !seen.has(x)); if (next === undefined) break; at = next; } if (ring.length) out.push(ring); } return out; };
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, row: [...row], ...extra });
    const split = () => { let k = 0; for (let c = 0; c < n; c++) if (pos[2 * c] >> 1 !== pos[2 * c + 1] >> 1) k++; return k; };
    const S = (k, w) => `${k} ${w}${k === 1 ? "" : "s"}`, first = cycles(), apart = split(), need = n - first.length, long = first.reduce((a, b) => b.length > a.length ? b : a);
    push(0, ["Mỗi cặp phải ngồi cạnh nhau", "Every couple must sit together"], [`${n} cặp ngồi trên ${n} ghế đôi. Người 0 và 1 là một cặp, 2 và 3 là một cặp, cứ thế (cùng màu).`, `${S(n, "couple")} ${n === 1 ? "sits" : "sit"} on ${S(n, "double seat")}. Persons 0 and 1 are a couple, 2 and 3 are a couple, and so on (same colour).`]);
    push(0, ["Đổi chỗ ít nhất bao nhiêu lần?", "What is the fewest swaps?"], [apart ? `Có <b>${apart} cặp</b> đang ngồi lạc nhau. Mỗi lần được đổi chỗ <b>hai người bất kỳ</b>. Trái phải trong cùng một ghế không quan trọng.` : "Cặp nào cũng đã ngồi cùng ghế. Mỗi lần được đổi chỗ hai người bất kỳ, nhưng ở đây chắc không cần.", apart ? `<b>${S(apart, "couple")}</b> ${apart === 1 ? "is" : "are"} apart. One swap exchanges <b>any two people</b>. Left or right within a seat does not matter.` : "Every couple already shares a seat. One swap exchanges any two people, though none seems needed here."], { arcs: true });
    let all = 1;
    for (let i = 2; i <= 2 * n; i++) all *= i;
    push(1, ["Dò mọi cách ngồi?", "Search every seating?"], [`${2 * n} người có <b>${all.toLocaleString("en-US").replace(/,/g, " ")}</b> cách ngồi. Dò từng cách để tìm đường ngắn nhất thì quá chậm, và với 60 người thì không tưởng.`, `${2 * n} people can sit in <b>${all.toLocaleString("en-US")}</b> ways. Searching them all for the shortest route is too slow, and with 60 people it is out of the question.`], { arcs: true });
    push(1, ["Mỗi cặp lạc nhau tốn một lần?", "One swap per split couple?"], apart ? [`${apart} cặp lạc nhau, nhưng đáp án chỉ là <b>${need}</b>. Có những lần đổi <b>sửa được hai cặp</b> cùng lúc. Phải hiểu ai đang vướng với ai.`, `${S(apart, "couple")} ${apart === 1 ? "is" : "are"} apart, yet the answer is only <b>${need}</b>. Some swaps <b>fix two couples</b> at once. We must see who is tangled with whom.`] : ["Ở đây là 0. Nhưng với hàng 0 2 | 1 3 thì hai cặp lạc nhau mà chỉ cần <b>một</b> lần đổi, nên đếm cặp lạc là sai.", "Here it is 0. But in the row 0 2 | 1 3 two couples are apart and <b>one</b> swap is enough, so counting split couples is wrong."], { arcs: true });

    push(2, ["Nối ghế với ghế", "Join seat to seat"], ["Mỗi ghế là một nút. Mỗi cặp là một <b>cạnh</b> nối hai ghế mà hai người đang ngồi. Ngồi cùng ghế thì cạnh vòng về chính nó.", "Each double seat is a node. Each couple is an <b>edge</b> between the two seats its members use. If they share a seat, the edge loops back."], { graph: true });
    push(2, ["Đồ thị luôn là các vòng", "The graph is always cycles"], [`Mỗi ghế có hai người, nên mỗi nút có đúng hai đầu cạnh: mọi thứ khép thành <b>vòng</b>. Ở đây có ${first.length} vòng${long.length > 1 ? `, dài nhất gồm ${long.length} ghế` : ""}. Xong việc là khi có đủ ${n} vòng riêng lẻ.`, `Each seat holds two people, so each node has exactly two edge ends, and everything closes into <b>cycles</b>. Here there ${first.length === 1 ? "is 1 cycle" : `are ${first.length} cycles`}${long.length > 1 ? `, the longest with ${long.length} seats` : ""}. We are done when there are ${n} separate ones.`], { graph: true, calc: [{ t: [`Số vòng: <strong>${first.length}</strong>`, `Cycles: <strong>${first.length}</strong>`], c: "g2" }] });
    push(2, ["Mỗi lần đổi thêm tối đa một vòng", "A swap adds at most one cycle"], [`Đi từ ${first.length} vòng tới ${n} vòng thì cần <b>ít nhất ${n} − ${first.length} = ${need}</b> lần đổi. Vậy chỉ cần lần nào cũng tách được một vòng là tối ưu.`, `Going from ${S(first.length, "cycle")} to ${n} takes <b>at least ${n} − ${first.length} = ${need}</b> ${need === 1 ? "swap" : "swaps"}. So if every swap splits off one cycle, we are optimal.`], { graph: true, lines: [0, 1] });

    let swaps = 0;
    const chips = () => [{ t: [`Đã đổi: <strong>${swaps}</strong>`, `Swaps: <strong>${swaps}</strong>`], c: "red" }, { t: [`Số vòng: <strong>${cycles().length}</strong>`, `Cycles: <strong>${cycles().length}</strong>`], c: "g2" }];
    for (let i = 0; i < 2 * n; i += 2) {
      const me = row[i], partner = me ^ 1, j = pos[partner], seat = i / 2 + 1;
      if (j === i + 1) { push(2, [`Ghế ${seat}: đã đúng`, `Seat ${seat}: already right`], [`${me} đang ngồi cạnh ${partner}, đúng cặp. Sang ghế tiếp theo.`, `${me} sits next to ${partner}, its partner. Move on.`], { graph: true, seat: i / 2, calc: chips(), lines: [2, 3, 4, 5] }); continue; }
      const other = row[i + 1], size = cycles().find((c) => c.includes(i / 2)).length, before = cycles().length;
      push(2, [`Ghế ${seat}: ${me} cần ${partner}`, `Seat ${seat}: ${me} needs ${partner}`], [`Cạnh ${me} đang là ${other}, sai cặp. ${partner} ngồi ở ghế ${(j >> 1) + 1}.${size > 2 ? ` Ghế này nằm trong một vòng ${size} ghế.` : " Hai ghế này vướng nhau thành vòng 2."}`, `Next to ${me} is ${other}, not the partner. ${partner} sits on seat ${(j >> 1) + 1}.${size > 2 ? ` This seat is in a cycle of ${size}.` : " The two seats form a cycle of 2."}`], { graph: true, seat: i / 2, arc: [i + 1, j], hot: [other, partner], calc: chips(), lines: [2, 3, 4, 5, 6] });
      row[i + 1] = partner; row[j] = other; pos[partner] = i + 1; pos[other] = j; swaps++;
      if (cycles().length !== before + 1) throw new Error("a swap must split off one cycle");
      push(2, [`Đổi chỗ ${partner} và ${other}`, `Swap ${partner} and ${other}`], size > 2 ? [`Cặp ${Math.min(me, partner)}, ${Math.max(me, partner)} tách ra thành vòng riêng ở ghế ${seat}. Vòng cũ còn ${size - 1} ghế.`, `The couple ${Math.min(me, partner)}, ${Math.max(me, partner)} becomes its own cycle at seat ${seat}. The old cycle has ${size - 1} seats left.`] : [`Vòng 2 tách làm hai vòng riêng. Một lần đổi mà <b>hai cặp cùng xong</b>.`, `The cycle of 2 splits into two single ones. One swap, and <b>two couples are done</b>.`], { graph: true, seat: i / 2, hot: [other, partner], calc: chips(), lines: [7, 8, 9] });
    }
    push(3, [`Kết quả: ${swaps} lần đổi`, `Result: ${S(swaps, "swap")}`], [`Mọi cặp đã ngồi cạnh nhau. Đúng bằng số ghế trừ số vòng ban đầu: ${n} − ${first.length} = <b>${swaps}</b>.`, `Every couple sits together. That equals seats minus the cycles at the start: ${n} − ${first.length} = <b>${swaps}</b>.`], { graph: true, end: true, lines: [10] });
    push(3, ["Chi phí", "Cost"], ["Đi qua mỗi ghế một lần, tìm người ấy nhờ bảng vị trí trong O(1): thời gian <b>O(n)</b>, bộ nhớ <b>O(n)</b>.", "Visit each seat once and find the partner in O(1) with the position table: <b>O(n)</b> time and <b>O(n)</b> memory."], { graph: true, end: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Bài đổi chỗ ít nhất thường là bài <b>đếm vòng</b>: vòng dài c cần đúng c − 1 lần đổi. Biết điều đó rồi thì tham lam từ trái sang là đủ.", "Fewest-swaps problems are often about <b>counting cycles</b>: a cycle of length c needs exactly c − 1 swaps. Knowing that, a left-to-right greedy is enough."], { graph: true, end: true });
    // Seats of one cycle stand next to each other on the circle, so edges never cross.
    return { answer: swaps, steps, n, spot: first.flat().reduce((o, s, k) => { o[s] = k; return o; }, []) };
  },

  draw(st, g, { n, spot }) {
    const { W } = g, side = W > 640, u = Math.min(side ? 58 : 44, (W - 4) / (2 * n)), x0 = (W - 2 * n * u) / 2, X = (i) => x0 + (i + .5) * u + (i % 2 ? -2 : 2), y = side ? 66 : 58, d = Math.min(u - 5, 42), shade = (p) => "g" + ((p >> 1) % 5), at = [];
    st.row.forEach((p, i) => { at[p] = i; });
    for (let s = 0; s < n; s++) {
      const now = st.seat === s;
      g.box("s" + s, x0 + (2 * s + 1) * u, y, 2 * u - 6, d + 12, { c: now ? "red" : "line", on: now, r: 12, layer: 0 });
      g.text("sn" + s, x0 + (2 * s + 1) * u, y + d / 2 + 20, [`ghế ${s + 1}`, `seat ${s + 1}`], { size: 14, c: now ? "red" : "soft", bold: now });
    }
    st.row.forEach((p, i) => { const hot = st.hot?.includes(p); g.box("p" + p, X(i), y, d, d, { t: String(p), size: Math.min(18, d * .5), c: shade(p), fill: hot || st.end ? "solid" : "tint", on: hot, r: d / 2 }); });
    // Before the graph appears, arcs show who is separated from whom.
    if (st.arcs) for (let c = 0; c < n; c++) { const [a, b] = [at[2 * c], at[2 * c + 1]].sort((p, q) => p - q); if (a >> 1 !== b >> 1) g.line("a" + c, X(a), y - d / 2 - 2, X(b), y - d / 2 - 2, { c: "g" + c % 5, w: 3, bend: Math.min(36, 8 + (b - a) * 3.6) }); }
    if (st.arc) { const [a, b] = st.arc; g.line("swap", X(a), y - d / 2 - 6, X(b), y - d / 2 - 6, { c: "red", w: 3, arrow: true, dash: true, bend: 16 }); g.line("swap2", X(b), y - d / 2 - 6, X(a), y - d / 2 - 6, { c: "red", w: 3, arrow: true, dash: true, bend: -16 }); }

    const top = y + d / 2 + 44, rx = side ? 190 : 104, ry = side ? 84 : 78, cx = W / 2, nr = 17, cy = top + ry + nr + 34;
    if (st.graph) {
      const P = [...Array(n).keys()].map((s) => { const a = -Math.PI / 2 + spot[s] / n * 2 * Math.PI; return [cx + rx * Math.cos(a), cy + ry * Math.sin(a), Math.cos(a), Math.sin(a)]; });
      const used = {};
      for (let c = 0; c < n; c++) {
        const s = at[2 * c] >> 1, e = at[2 * c + 1] >> 1, [a, b] = s < e ? [s, e] : [e, s], [x1, y1, ax, ay] = P[a], [x2, y2] = P[b], col = "g" + c % 5;
        let lx, ly;
        if (a === b) {
          g.box("e" + c, x1 + ax * 26, y1 + ay * 26, 30, 30, { c: col, fill: "none", edge: 3, r: 15, layer: 0 });
          lx = x1 + ax * 41 + (Math.abs(ax) > .3 ? Math.sign(ax) * 8 : 0); ly = y1 + ay * 41;
        } else {
          const key = a + "," + b, twin = [...Array(n).keys()].some((o) => o !== c && [at[2 * o] >> 1, at[2 * o + 1] >> 1].sort().join() === [a, b].join()), bend = twin ? used[key] ? -21 : 21 : 0, len = Math.hypot(x2 - x1, y2 - y1);
          used[key] = true;
          g.line("l" + c, x1, y1, x2, y2, { c: col, w: 4, bend });
          lx = (x1 + x2) / 2 + (y2 - y1) / len * bend; ly = (y1 + y2) / 2 - (x2 - x1) / len * bend;
        }
        g.box("t" + c, lx, ly, 34, 19, { t: `${2 * c}, ${2 * c + 1}`, size: 13, c: col, fill: "solid", r: 9, layer: 2 });
      }
      P.forEach(([x, yy], s) => { const now = st.seat === s; g.box("n" + s, x, yy, nr * 2, nr * 2, { t: String(s + 1), size: 16, c: now ? "red" : "ink", fill: now ? "tint" : "pane", on: now, r: 9 }); });
      g.text("gl", cx, cy + ry + 58, ["Ô vuông: ghế đôi. Đường nối: một cặp.", "Square: a double seat. Line: a couple."], { size: 14 });
    }
    g.text("floor", 0, cy + ry + 58, "");
  },
};
