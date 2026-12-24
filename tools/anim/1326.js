const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1326, Minimum Number of Taps to Open to Water a Garden. From the left, each round opens the tap that touches the watered part and reaches furthest. Viewers play, pause, step or scrub, switch language, change speed and try random gardens. It reads like a greedy interval covering visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [9, [1, 1, 2, 2, 1, 1, 2, 1, 1, 3]] },
    one: { name: ["Một vòi là đủ", "One tap is enough"], input: [5, [3, 4, 1, 1, 0, 0]] },
    gap: { name: ["Có chỗ không tưới được", "A gap that stays dry"], input: [7, [1, 2, 0, 0, 0, 1, 2, 0]] },
  },
  random() { const n = 5 + Math.floor(Math.random() * 5); return [n, Array.from({ length: n + 1 }, () => [0, 0, 1, 1, 1, 2, 2, 3][Math.floor(Math.random() * 8)])]; },
  code: [
    ["for mỗi vòi i, bán kính r:", "for each tap i with radius r:"],
    "    reach[max(0, i-r)] = max(reach[max(0, i-r)], min(n, i+r))",
    "taps = end = far = 0",
    "for i in range(n):",
    "    far = max(far, reach[i])",
    ["    if i == end:                 # hết phần đã tưới", "    if i == end:                 # the watered part ends"],
    "        if far <= i: return -1",
    "        taps += 1; end = far",
    "return taps",
  ],

  record([n, ranges]) {
    const steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), pl = (x, one, many) => `${x} ${x === 1 ? one : many}`;
    const iv = ranges.map((r, i) => [Math.max(0, i - r), Math.min(n, i + r)]), wet = (o) => { const z = Array(n).fill(false); o.forEach((t) => { for (let x = iv[t][0]; x < iv[t][1]; x++) z[x] = true; }); return z; };
    const reach = Array(n + 1).fill(0); iv.forEach(([l, r]) => (reach[l] = Math.max(reach[l], r))); let taps = 0, end = 0, far = 0, ans = null; for (let i = 0; i < n; i++) { far = Math.max(far, reach[i]); if (i === end) { if (far <= i) { ans = -1; break; } taps++; end = far; } } ans ??= taps;
    if (n <= 10) { let b = Infinity; for (let m = 0; m < 1 << (n + 1); m++) { const o = ranges.map((_, i) => i).filter((i) => (m >> i) & 1); if (o.length < b && wet(o).every(Boolean)) b = o.length; } if ((b === Infinity ? -1 : b) !== ans) throw new Error(`trying every set of taps gives ${b}, not ${ans}`); }
    const wide = []; [...ranges.keys()].sort((a, b) => iv[b][1] - iv[b][0] - (iv[a][1] - iv[a][0]) || a - b).forEach((t) => { const z = wet(wide); if (z.slice(iv[t][0], iv[t][1]).some((x) => !x)) wide.push(t); }); const need = wide.filter((_, k) => !wet(wide.slice(0, k)).every(Boolean)), nw = need.length;

    push(0, ["Tưới kín khu vườn", "Water the whole garden"], [`Vườn là đoạn từ 0 đến ${n}. Vòi i tưới <b>một khoảng quanh nó</b> (thanh ngang). Mở <b>ít nhất</b> mấy vòi để không chỗ nào khô?`, `The garden runs from 0 to ${n}. Tap i waters <b>a stretch around it</b> (its bar). What is the <b>fewest</b> taps that leave nothing dry?`], { open: [], all: true });
    push(1, ["Mở vòi rộng nhất trước?", "Widest tap first?"], ans < 0 ? ["Mở hết mọi vòi <b>vẫn còn chỗ khô</b>. Cần một cách đi từ trái sang để biết ngay chỗ nào <b>không vòi nào với tới</b>.", "Even with every tap open <b>something stays dry</b>. Going left to right shows at once where <b>no tap reaches</b>."] : nw > ans ? [`Cứ chọn vòi rộng nhất thì phải mở <b>${nw} vòi</b>, trong khi <b>${ans}</b> là đủ. Các vòi rộng có thể <b>tưới chồng lên nhau</b>.`, `Always taking the widest opens <b>${pl(nw, "tap", "taps")}</b>, while <b>${ans}</b> would do. Wide taps may <b>water the same ground</b>.`] : [`Ở đây may mắn cũng ra ${ans}, nhưng <b>không phải lúc nào cũng đúng</b>: các vòi rộng có thể tưới chồng lên nhau.`, `It happens to give ${ans} here, but <b>not always</b>: wide taps may water the same ground.`], { open: ans < 0 ? [...ranges.keys()].filter((i) => ranges[i]) : need, bad: ans < 0 || nw > ans });
    push(2, ["Đi từ trái sang", "Go from the left"], ["Chỗ khô <b>đầu tiên bên trái</b> kiểu gì cũng phải có vòi tưới. Trong các vòi tưới được chỗ đó, lấy vòi <b>với xa nhất về bên phải</b>.", "The <b>leftmost dry spot</b> must be watered by some tap. Of the taps that cover it, take the one <b>reaching furthest right</b>."], { open: [], end: 0, all: true, lines: [0, 1, 2] });
    const open = []; end = 0; while (end < n) { const c = [...ranges.keys()].filter((i) => iv[i][0] <= end && iv[i][1] > end); if (!c.length) { push(2, [`Kẹt ở ${end}`, `Stuck at ${end}`], [`Không vòi nào tưới được đoạn từ ${end} đến ${end + 1}. <b>Dừng ngay</b>.`, `No tap waters the stretch from ${end} to ${end + 1}. <b>Stop here</b>.`], { open: open.slice(), end, gap: true, lines: [4, 5, 6] }); break; } const f = Math.max(...c.map((i) => iv[i][1])), b = c.find((i) => iv[i][1] === f), old = end; open.push(b); end = f;
      push(2, [`Mở vòi ${b}`, `Open tap ${b}`], c.length > 1 ? [`Đang khô từ ${old}. Vòi ${c.join(", ")} tưới được chỗ này, trong đó <b>vòi ${b} với tới ${f}</b>${c.filter((i) => iv[i][1] === f).length > 1 ? ", không vòi nào xa hơn" : ", xa nhất"}.`, `Dry from ${old}. Taps ${c.join(", ")} cover this spot, and <b>tap ${b} reaches ${f}</b>, ${c.filter((i) => iv[i][1] === f).length > 1 ? "with none going further" : "the furthest"}.`] : [`Đang khô từ ${old}. Chỉ có <b>vòi ${b}</b> tưới được chỗ này, tới ${f}.`, `Dry from ${old}. Only <b>tap ${b}</b> covers this spot, up to ${f}.`], { open: open.slice(), end, from: old, cand: c, now: b, calc: [{ t: [`${pl(open.length, "vòi", "vòi")}, tưới tới ${f}`, `${pl(open.length, "tap", "taps")}, wet up to ${f}`], c: "g2" }], lines: [4, 5, 7] }); }
    const E = { open: open.slice(), end, fin: true, gap: ans < 0 };
    push(3, [`Kết quả: ${ans < 0 ? "−1" : ans}`, `Result: ${ans < 0 ? "−1" : ans}`], ans < 0 ? [`Đoạn từ ${end} đến ${end + 1} <b>luôn khô</b>, nên trả về −1.`, `The stretch from ${end} to ${end + 1} <b>always stays dry</b>, so return −1.`] : [`Tưới kín từ 0 đến ${n} với <b>${ans} vòi</b>: ${open.join(", ")}.`, `Everything from 0 to ${n} is wet with <b>${pl(ans, "tap", "taps")}</b>: ${open.join(", ")}.`], { ...E, lines: [ans < 0 ? 6 : 8] });
    push(3, ["Chi phí", "Cost"], ["Với mỗi <b>đầu trái</b>, chỉ nhớ vòi với xa nhất. Sau đó đi một lượt từ 0 đến n: <b>n bước</b>.", "For each <b>left end</b>, remember only the furthest reach. Then one walk from 0 to n: <b>n steps</b>."], E);
    push(3, ["Điều nên nhớ", "What to remember"], ["Phủ kín một đoạn bằng <b>ít khoảng nhất</b>: từ mép trái, luôn lấy khoảng <b>còn chạm vào phần đã phủ</b> và <b>kéo xa nhất</b>.", "To cover a line with the <b>fewest intervals</b>: from the left edge, always take one that <b>touches the covered part</b> and <b>stretches furthest</b>."], E);
    return { answer: ans, steps, n, iv, wetOf: wet };
  },

  draw(st, g, { n, iv, wetOf }) {
    const { W } = g, N = Math.min(n, 10), w = Math.min((W - 40) / N, 72), X = (k) => W / 2 + (k - N / 2) * w, rh = Math.min(30, 250 / (N + 1)), top = 76, Y = (i) => top + (i + 0.5) * rh, z = wetOf(st.open);
    for (let k = 0; k < N; k++) g.box("s" + k, X(k + 0.5), 18, w - 2, 24, { t: "", c: z[k] ? "g0" : st.gap && k === st.end ? "red" : "g4", fill: z[k] ? "solid" : "tint", on: !!(st.gap && k === st.end), r: 3 });
    for (let k = 0; k <= N; k++) g.text("t" + k, X(k), 46, String(k), { size: 15, bold: k === st.end, c: k === st.end ? "ink" : undefined });
    if (st.end !== undefined && !st.fin) g.line("end", X(st.end), 58, X(st.end), st.all ? top + (N + 1) * rh : st.now !== undefined ? Y(st.now) + rh / 2 : Y(st.end) - rh / 2, { c: "red", w: 2, dash: true, layer: 0 });
    for (let i = 0; i <= N; i++) { const [l, r] = iv[i], o = st.open.includes(i), now = st.now === i, c = st.cand?.includes(i); if (r > l) g.box("b" + i, (X(l) + X(Math.min(r, N))) / 2, Y(i), X(Math.min(r, N)) - X(l) - 2, rh - 6, { t: "", c: now ? "g2" : o ? "g0" : c ? "g1" : "soft", fill: o || c ? "tint" : "pane", on: now, dim: !st.all && !o && !c, r: 5 }); g.text("n" + i, X(i) + (r > l ? (i === 0 ? 11 : i === N ? -11 : 0) : 0), Y(i), String(i), { size: 15, bold: o || c, c: o || c ? "ink" : undefined, layer: 2 }); }
    g.text("floor", 0, top + (N + 1) * rh + 6, "");
  },
};
