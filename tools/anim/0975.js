const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 975, Odd Even Jump. A sorted order and a stack find where every odd and even jump lands, then a two-row table is filled from right to left to count the good starting positions. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a monotonic stack and jump game visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, 1, 3, 6, 2, 4]] },
    ties: { name: ["Có số trùng", "With equal values"], input: [[2, 3, 1, 1, 4]] },
    down: { name: ["Giảm dần", "Decreasing"], input: [[5, 4, 3, 2, 1]] },
  },
  random() { const R = (a) => Math.floor(Math.random() * a), n = 4 + R(4); return [Array.from({ length: n }, () => 1 + R(9))]; },
  code: [
    ["def landing(order):       # nơi mỗi vị trí nhảy tới", "def landing(order):       # where each position lands"],
    "    to, stack = [None]*n, []",
    "    for j in order:",
    "        while stack and stack[-1] < j: to[stack.pop()] = j",
    "        stack.append(j)",
    "    return to",
    "up   = landing(sorted(range(n), key=lambda i: ( a[i], i)))",
    "down = landing(sorted(range(n), key=lambda i: (-a[i], i)))",
    "odd[n-1] = even[n-1] = True",
    "for i in reversed(range(n-1)):",
    "    odd[i]  = up[i]   is not None and even[up[i]]",
    "    even[i] = down[i] is not None and odd[down[i]]",
    "return odd.count(True)",
  ],

  record([a]) {
    const n = a.length, steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), idx = a.map((_, i) => i);
    // Straight from the rules: look at everything to the right.
    const look = (i, up) => { let b = -1; for (let j = i + 1; j < n; j++) if (up ? a[j] >= a[i] && (b < 0 || a[j] < a[b]) : a[j] <= a[i] && (b < 0 || a[j] > a[b])) b = j; return b; };
    const walk = (i, up = true) => { const p = [i]; while (i < n - 1) { i = look(i, up); if (i < 0) break; p.push(i); up = !up; } return p; };
    const landing = (order, visit) => { const to = Array(n).fill(-1), stack = []; for (const j of order) { const out = []; while (stack.length && stack.at(-1) < j) { const i = stack.pop(); to[i] = j; out.push(i); } stack.push(j); visit?.(j, out, [...stack], [...to]); } return to; };
    const byUp = [...idx].sort((x, y) => a[x] - a[y] || x - y), byDown = [...idx].sort((x, y) => a[y] - a[x] || x - y), up = landing(byUp), down = landing(byDown);
    idx.forEach((i) => { if (up[i] !== look(i, true) || down[i] !== look(i, false)) throw new Error("landing spots differ"); });
    const odd = Array(n).fill(null), even = Array(n).fill(null); odd[n - 1] = even[n - 1] = true;
    for (let i = n - 2; i >= 0; i--) { odd[i] = up[i] >= 0 && even[up[i]]; even[i] = down[i] >= 0 && odd[down[i]]; }
    const answer = odd.filter(Boolean).length, big = n > 12;
    if (answer !== idx.filter((i) => walk(i).at(-1) === n - 1).length) throw new Error("walks disagree");
    const list = (xs, w) => xs.length < 2 ? xs.join("") : xs.slice(0, -1).join(", ") + ` ${w} ` + xs.at(-1), empty = Array(n).fill(-1);

    push(0, ["Một dãy số", "An array of numbers"], [`Dãy có <b>${n} số</b>, chỉ số nhỏ ghi bên dưới. Từ một vị trí ta chỉ nhảy <b>sang phải</b>.`, `The array holds <b>${n} number${n > 1 ? "s" : ""}</b>, with positions written below. From a position we only jump <b>right</b>.`]);
    const su = idx.findIndex((i) => up[i] >= 0), sd = idx.findIndex((i) => down[i] >= 0);
    push(0, ["Lượt lẻ: nhảy lên", "Odd jumps go up"], su >= 0 ? [`Lượt 1, 3, 5… tới <b>số nhỏ nhất mà không bé hơn</b> chỗ đang đứng. Từ ${a[su]} là tới ${a[up[su]]}. Trùng thì lấy số gần nhất.`, `Jumps 1, 3, 5… go to the <b>smallest value that is not lower</b>. From ${a[su]} that is ${a[up[su]]}. On ties take the nearest.`] : ["Lượt 1, 3, 5… tới <b>số nhỏ nhất mà không bé hơn</b> chỗ đang đứng. Dãy này không có chỗ nào nhảy lên được.", "Jumps 1, 3, 5… go to the <b>smallest value that is not lower</b>. Nothing in this array can jump up."], su >= 0 ? { arcs: [[su, up[su], "up"]], at: su, hit: up[su] } : {});
    push(0, ["Lượt chẵn: nhảy xuống", "Even jumps go down"], sd >= 0 ? [`Lượt 2, 4, 6… tới <b>số lớn nhất mà không vượt</b> chỗ đang đứng. Từ ${a[sd]} là tới ${a[down[sd]]}.`, `Jumps 2, 4, 6… go to the <b>largest value that is not higher</b>. From ${a[sd]} that is ${a[down[sd]]}.`] : ["Lượt 2, 4, 6… tới <b>số lớn nhất mà không vượt</b> chỗ đang đứng. Dãy này không có chỗ nào nhảy xuống được.", "Jumps 2, 4, 6… go to the <b>largest value that is not higher</b>. Nothing in this array can jump down."], sd >= 0 ? { arcs: [[sd, down[sd], "down"]], at: sd, hit: down[sd] } : {});
    const walks = idx.map((i) => walk(i)), best = walks.filter((p) => p.at(-1) === n - 1).reduce((x, y) => y.length > x.length ? y : x), hop = (p) => p.slice(1).map((j, k) => [p[k], j, k % 2 ? "down" : "up"]);
    push(0, ["Có mấy điểm xuất phát tốt?", "How many good starts?"], best.length > 1 ? [`Bắt đầu ở vị trí ${best[0]} với lượt 1, ta nhảy ${best.length - 1} lần và <b>tới được cuối dãy</b>. Đếm các điểm xuất phát như vậy.`, `Starting at position ${best[0]} with jump 1, ${best.length - 1} jump${best.length > 2 ? "s reach" : " reaches"} <b>the end</b>. Count the starts that manage it.`] : ["Đếm các điểm xuất phát <b>tới được cuối dãy</b>. Vị trí cuối thì khỏi nhảy, nên luôn tính.", "Count the starts that <b>reach the end</b>. The last position needs no jump, so it always counts."], { arcs: hop(best), at: best[0], hit: n - 1 });
    push(1, ["Nhảy thử từ từng vị trí?", "Try every start?"], ["Mỗi lần nhảy lại phải <b>dò hết phần bên phải</b>. Đề cho tới 20 000 số, làm vậy từ mọi vị trí thì quá chậm.", "Every jump has to <b>scan everything to the right</b>. With up to 20,000 numbers, doing that from every start is far too slow."]);
    const mix = idx.find((i) => odd[i] !== even[i]);
    push(1, ["Ghi mỗi vị trí một dấu?", "One mark per position?"], mix !== undefined ? [`Chưa đủ. Đứng ở vị trí ${mix}, tới lượt ${odd[mix] ? "lẻ" : "chẵn"} thì về đích, tới lượt ${odd[mix] ? "chẵn" : "lẻ"} thì <b>kẹt</b>. Phải nhớ <b>cả lượt</b>.`, `Not enough. From position ${mix}, an ${odd[mix] ? "odd" : "even"} turn gets home and an ${odd[mix] ? "even" : "odd"} turn <b>gets stuck</b>. The <b>turn</b> matters too.`] : ["Chưa đủ. Cùng một vị trí, lượt lẻ và lượt chẵn đi hai nơi khác nhau. Phải nhớ <b>cả lượt</b>.", "Not enough. From one position, odd and even turns go to different places. The <b>turn</b> matters too."], mix !== undefined ? { at: mix, arcs: [...hop(walk(mix, true)).slice(0, 1), ...(down[mix] >= 0 ? [[mix, down[mix], "down"]] : [])] } : {});
    push(2, ["Hai việc tách riêng", "Two separate jobs"], ["Trước hết tìm <b>nơi đáp</b> của mọi cú nhảy. Sau đó đi <b>từ phải sang trái</b> để biết chỗ nào về đích.", "First find <b>where every jump lands</b>. Then go <b>from right to left</b> to see which spots reach the end."], { lines: [0] });
    push(2, ["Duyệt các số từ bé tới lớn", "Visit values from low to high"], ["Xếp vị trí theo giá trị tăng dần. Với mỗi vị trí, nơi đáp lượt lẻ là <b>vị trí đầu tiên đứng sau trong hàng này mà nằm bên phải nó</b>.", "Line positions up by rising value. For each one, its odd jump lands on the <b>next in this line that lies to its right</b>."], { order: byUp, k: -1, lines: [6] });
    if (!big) landing(byUp, (j, out, stack, to) => {
      const k = byUp.indexOf(j), o = [...out].reverse();
      push(2, out.length ? [`Số ${a[j]} đón ${list(o.map((i) => a[i]), "và")}`, `${a[j]} receives ${list(o.map((i) => a[i]), "and")}`] : [`Số ${a[j]} vào chờ`, `${a[j]} starts waiting`], out.length ? [`Vị trí ${list(o, "và")} đang chờ và nằm bên trái ${j}, nên <b>nhảy tới ${j}</b>. Giờ ${j} vào chờ.`, `Position${o.length > 1 ? "s" : ""} ${list(o, "and")} ${o.length > 1 ? "were" : "was"} waiting to the left of ${j}, so ${o.length > 1 ? "they jump" : "it jumps"} <b>to ${j}</b>. Now ${j} waits.`] : [k ? `Không ai đang chờ ở bên trái vị trí ${j}. Nó <b>vào chờ</b>.` : `Vị trí ${j} đi đầu hàng, <b>vào chờ</b> một số lớn hơn ở bên phải.`, k ? `Nobody waiting sits left of position ${j}. It <b>starts waiting</b>.` : `Position ${j} is first in line and <b>waits</b> for a larger value on its right.`], { order: byUp, k, at: j, wait: stack, arcs: idx.filter((i) => to[i] >= 0).map((i) => [i, to[i], "up", !out.includes(i)]), lines: out.length ? [3, 4] : [4] });
    });
    const all = (to, kind, soft) => idx.filter((i) => to[i] >= 0).map((i) => [i, to[i], kind, soft]), stuck = idx.filter((i) => i < n - 1 && up[i] < 0);
    if (stuck.length && !big) push(2, ["Ai còn chờ thì kẹt", "Whoever still waits is stuck"], [`Hết hàng mà vị trí ${list(stuck, "và")} vẫn chờ: lượt lẻ từ đó <b>không nhảy được</b>.`, `The line is over and position${stuck.length > 1 ? "s" : ""} ${list(stuck, "and")} still wait${stuck.length > 1 ? "" : "s"}: an odd jump from there is <b>impossible</b>.`], { order: byUp, k: n, wait: stuck, arcs: all(up, "up"), lines: [5] });
    push(2, ["Lượt chẵn: xếp ngược lại", "Even jumps: reverse the line"], ["Xếp từ lớn tới bé rồi làm <b>y hệt</b>, được nơi đáp của mọi lượt chẵn, vẽ bên dưới dãy.", "Line up from high to low and do <b>exactly the same</b>. That gives every even landing, drawn below the array."], { order: byDown, down: true, k: n, arcs: [...all(up, "up", true), ...all(down, "down")], lines: [7] });
    const O = Array(n).fill(null), E = Array(n).fill(null); O[n - 1] = E[n - 1] = true;
    const snap = (x) => ({ O: [...O], E: [...E], ...x });
    push(2, ["Bắt đầu từ vị trí cuối", "Start from the last position"], [`Vị trí ${n - 1} <b>đã là đích</b>, dù tới lượt lẻ hay chẵn.`, `Position ${n - 1} <b>is the goal already</b>, on either turn.`], snap({ at: n - 1, arcs: [...all(up, "up", true), ...all(down, "down", true)], lines: [8] }));
    if (!big) for (let i = n - 2; i >= 0; i--) {
      O[i] = odd[i]; E[i] = even[i];
      const v = (to, ok, odd) => to[i] < 0 ? `${odd ? "Lượt lẻ" : "Lượt chẵn"} không nhảy được.` : `${odd ? "Lượt lẻ" : "Lượt chẵn"} tới ${to[i]}, ở đó ${odd ? "lượt chẵn" : "lượt lẻ"} <b>${ok ? "về đích" : "kẹt"}</b>.`, w = (to, ok, odd) => to[i] < 0 ? `${odd ? "Odd" : "Even"}: no jump.` : `${odd ? "Odd" : "Even"}: lands on ${to[i]}, whose ${odd ? "even" : "odd"} turn <b>${ok ? "gets home" : "is stuck"}</b>.`;
      push(2, [`Vị trí ${i} (số ${a[i]})`, `Position ${i} (value ${a[i]})`], [`${v(up, odd[i], true)} ${v(down, even[i], false)}`, `${w(up, odd[i], true)} ${w(down, even[i], false)}`], snap({ at: i, see: [up[i], down[i]], arcs: [...(up[i] >= 0 ? [[i, up[i], "up"]] : []), ...(down[i] >= 0 ? [[i, down[i], "down"]] : [])], lines: [9, 10, 11] }));
    }
    const good = idx.filter((i) => odd[i]), end = { O: odd, E: even, good };
    push(3, [`Kết quả: ${answer}`, `Result: ${answer}`], [`Lượt đầu tiên là lượt lẻ, nên đếm dấu ✓ ở <b>hàng lẻ</b>: <b>${answer} điểm xuất phát tốt</b>.`, `The first jump is odd, so count the ✓ in the <b>odd row</b>: <b>${answer} good start${answer > 1 ? "s" : ""}</b>.`], { ...end, lines: [12] });
    push(3, ["Chi phí", "Cost"], ["Sắp xếp tốn <b>O(n log n)</b>. Mỗi vị trí vào và ra hàng chờ một lần, nên phần còn lại là O(n). Bộ nhớ <b>O(n)</b>.", "Sorting costs <b>O(n log n)</b>. Each position joins and leaves the waiting stack once, so the rest is O(n). Memory is <b>O(n)</b>."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Muốn tìm “số lớn hơn gần nhất về giá trị, nằm bên phải”, hãy <b>duyệt theo giá trị và giữ một ngăn xếp vị trí</b>.", "To find “the next higher value lying to the right”, <b>visit by value and keep a stack of positions</b>."], end);
    return { answer, steps, a, n };
  },

  draw(st, g, { a, n }) {
    const { W } = g, side = W > 640, lab = st.O ? (side ? 70 : 44) : 0, pit = Math.min(side ? 96 : 60, (W - 12 - lab) / n), cw = Math.min(side ? 58 : 44, pit - 6), x0 = W / 2 - (n * pit - lab) / 2, X = (i) => x0 + (i + .5) * pit, Y = 92, H = 44;
    const COL = { up: "g0", down: "g1" }, arcs = st.arcs || [];
    g.text("floor", 0, 262, "");
    a.forEach((v, i) => {
      const on = st.at === i, wait = st.wait?.includes(i), hit = st.hit === i || st.see?.includes(i) || st.good?.includes(i);
      g.box("v" + i, X(i), Y, cw, H, { t: "", r: 6, c: on ? "g3" : hit ? "g2" : wait ? "g4" : "line", fill: on || hit || wait ? "tint" : "pane", on, dash: wait && !on });
      g.text("t" + i, X(i), Y - 7, v, { size: 18, bold: true, c: "ink", layer: 2 });
      g.text("i" + i, X(i), Y + 13, i, { size: 13, c: "soft", layer: 2 });
    });
    arcs.forEach(([i, j, kind, soft]) => { const up = kind === "up", y = up ? Y - H / 2 - 3 : Y + H / 2 + 3, d = j - i; g.line(`${kind}${i}`, X(i) + 5, y, X(j) - 5, y, { bend: (up ? 1 : -1) * Math.min(12 + d * 9, 50), arrow: true, c: COL[kind], w: soft ? 1.5 : 2.5, dim: soft ? .35 : undefined, layer: 1 }); });
    if (st.order) {
      const p = Math.min(side ? 70 : 48, (W - 12) / n), sx = (k) => W / 2 + (k - (n - 1) / 2) * p;
      g.text("ot", sx(0) - p / 2 + 3, 196, !st.down ? ["từ bé tới lớn", "low to high"] : ["từ lớn tới bé", "high to low"], { a: "start", size: 14, c: "soft" });
      st.order.forEach((i, k) => {
        const on = k === st.k, past = k < st.k, wait = st.wait?.includes(i);
        g.box("s" + i, sx(k), 230, Math.min(p - 6, 46), 40, { t: "", r: 6, c: on ? "g3" : wait ? "g4" : past ? "g2" : "line", fill: on || past ? "tint" : "pane", on, dash: wait && !on });
        g.text("st" + i, sx(k), 224, a[i], { size: 16, bold: true, c: "ink", layer: 2 }); g.text("si" + i, sx(k), 241, i, { size: 13, c: "soft", layer: 2 });
      });
    }
    if (st.O) [["O", ["lẻ", "odd"], 196], ["E", ["chẵn", "even"], 234]].forEach(([k, name, y]) => {
      g.text("r" + k, x0 - lab + 4, y, name, { a: "start", size: 15, bold: true, c: k === "O" ? "g0" : "g1" });
      st[k].forEach((ok, i) => {
        const see = k === "O" ? st.see?.[1] === i : st.see?.[0] === i, big = st.at === i || (st.good && k === "O" && ok) || see;
        g.box(`${k}${i}`, X(i), y, Math.min(cw, 40), 30, { t: ok === null ? "" : ok ? "✓" : "✗", size: 17, bold: true, r: 6, c: ok === null ? "line" : ok ? "g2" : "red", fill: ok === null ? "pane" : "tint", on: big, dim: st.good && k === "E" ? .45 : undefined });
      });
    });
  },
};
