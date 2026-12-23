const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 354, Russian Doll Envelopes. Envelopes are drawn to scale, sorted by width, and their heights are dealt onto the tails row by binary search to find the longest nesting chain. Viewers play, pause, step or scrub, switch language, change speed and try random envelopes.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[5, 4], [6, 4], [6, 7], [2, 3], [4, 6], [7, 8], [2, 5]]] },
    same: { name: ["Cùng chiều rộng", "Equal widths"], input: [[[4, 3], [4, 5], [4, 7], [6, 6]]] },
    zig: { name: ["Bị ghi đè nhiều", "Many overwrites"], input: [[[1, 5], [2, 7], [3, 2], [4, 3], [5, 6], [6, 4], [7, 5]]] },
  },
  random() {
    return [Array.from({ length: 5 + Math.floor(Math.random() * 3) }, () => [2 + Math.floor(Math.random() * 7), 2 + Math.floor(Math.random() * 7)])];
  },
  code: [
    ["# rộng tăng dần; cùng rộng thì cao giảm dần", "# width ascending; equal widths: height descending"],
    "envelopes.sort(key=lambda e: (e[0], -e[1]))",
    ["tails = []    # tails[k]: chiều cao cuối nhỏ nhất của chuỗi dài k + 1", "tails = []    # tails[k]: smallest last height of a chain of k + 1"],
    "for _, h in envelopes:",
    ["    i = bisect_left(tails, h)    # vị trí đầu tiên có tails[i] >= h", "    i = bisect_left(tails, h)    # first position with tails[i] >= h"],
    "    if i == len(tails):",
    "        tails.append(h)",
    "    else:",
    "        tails[i] = h",
    "return len(tails)",
  ],

  record([input]) {
    const n = input.length, steps = [], E = input.map(([w, h], id) => ({ w, h, id })), fits = (a, b) => a.w < b.w && a.h < b.h;
    const order = [...E].sort((a, b) => a.w - b.w || b.h - a.h), up = [...E].sort((a, b) => a.w - b.w || a.h - b.h), ids = (x) => x.map((e) => e.id), P = (e) => `${e.w}×${e.h}`;
    // Independent answer: longest path in the "fits inside" relation, O(n²).
    const best = [], from = [];
    order.forEach((e, k) => { best[k] = 1; from[k] = -1; for (let j = 0; j < k; j++) if (fits(order[j], e) && best[j] + 1 > best[k]) { best[k] = best[j] + 1; from[k] = j; } });
    const most = Math.max(...best), chain = [];
    for (let k = best.indexOf(most); k >= 0; k = from[k]) chain.unshift(order[k].id);
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, order: ids(E), ...extra }), one = most === 1;

    push(0, ["Lồng phong bì vào nhau", "Put envelopes inside each other"], [`Có ${n} phong bì, ghi rộng×cao. Phong bì nhỏ lọt vào phong bì lớn khi <b>cả rộng lẫn cao đều nhỏ hơn hẳn</b>. Không được xoay.`, `There ${n === 1 ? "is 1 envelope" : `are ${n} envelopes`}, written width×height. One fits in another only if <b>both width and height are strictly smaller</b>. No turning.`]);
    push(0, [`Lồng được nhiều nhất ${most} cái`, `At most ${most} can be nested`], one ? ["Ở đây không phong bì nào lọt vào phong bì khác, nên chuỗi dài nhất chỉ có <b>1 cái</b>.", "Here no envelope fits in another, so the longest chain is just <b>1 envelope</b>."] : [`Một chuỗi dài nhất: <b>${chain.map((i) => P(E[i])).join(" → ")}</b>. Mỗi cái nằm gọn trong cái sau.`, `One longest chain: <b>${chain.map((i) => P(E[i])).join(" → ")}</b>. Each sits inside the next.`], { chain, nest: chain });

    push(1, ["Thử mọi nhóm phong bì?", "Try every group?"], [`Mỗi phong bì lấy hay bỏ: 2 mũ ${n} = <b>${2 ** Math.min(n, 40)} cách</b>. Quy hoạch động so mọi cặp thì O(n²), vẫn quá chậm khi có 100000 phong bì.`, `Take or skip each one: 2 to the ${n} = <b>${2 ** Math.min(n, 40)} ways</b>. Dynamic programming over all pairs is O(n²), still too slow for 100000 envelopes.`]);
    push(1, ["Sắp theo rộng, rồi chỉ nhìn cao?", "Sort by width, then look at heights?"], ["Khi rộng đã tăng dần, chỉ cần tìm <b>dãy con tăng</b> dài nhất của chiều cao (được bỏ bớt). Nhưng cẩn thận với các phong bì <b>rộng bằng nhau</b>.", "With widths ascending, we only need the longest <b>increasing subsequence</b> of heights (skipping is allowed). But watch out for envelopes of <b>equal width</b>."], { order: ids(up), heights: true });
    const twin = up.findIndex((e, k) => k && up[k - 1].w === e.w && up[k - 1].h < e.h);
    push(1, ["Rộng bằng nhau thì không lồng được", "Equal widths cannot nest"], twin > 0
      ? [`Nếu cùng rộng mà cao tăng dần, dãy cao ${up[twin - 1].h}, ${up[twin].h} trông như một chuỗi. Nhưng ${P(up[twin - 1])} <b>không lọt</b> vào ${P(up[twin])}: hai cái rộng bằng nhau.`, `If equal widths go up in height, the heights ${up[twin - 1].h}, ${up[twin].h} look like a chain. But ${P(up[twin - 1])} <b>does not fit</b> in ${P(up[twin])}: they are equally wide.`]
      : ["Ví dụ 4×3 và 4×5: chiều cao 3, 5 tăng nên trông như một chuỗi, nhưng <b>4×3 không lọt vào 4×5</b> vì rộng bằng nhau.", "Take 4×3 and 4×5: the heights 3, 5 rise and look like a chain, but <b>4×3 does not fit in 4×5</b>, as they are equally wide."], { order: ids(up), clash: twin > 0 ? [up[twin - 1].id, up[twin].id] : undefined, nest: twin > 0 ? [up[twin - 1].id, up[twin].id] : undefined });

    const base = { order: ids(order), row: true };
    push(2, ["Mẹo: cùng rộng thì cao giảm dần", "The trick: equal widths, height going down"], ["Trong một nhóm cùng rộng, chiều cao nay đi xuống, nên một dãy tăng chỉ lấy được <b>nhiều nhất một cái</b> trong nhóm. Hết lo.", "Inside a group of equal width the heights now go down, so a rising run can take <b>at most one</b> of them. Problem solved."], { ...base, lines: [0, 1], tails: undefined, row: false, heights: true });
    push(2, ["Hàng tails: kết thúc càng thấp càng tốt", "The tails row: end as low as possible"], ["tails[k] là <b>chiều cao cuối nhỏ nhất</b> trong mọi chuỗi dài k + 1. Kết thúc thấp thì về sau dễ nối thêm hơn.", "tails[k] is the <b>smallest last height</b> among all chains of length k + 1. Ending low leaves more room to go on."], { ...base, lines: [2], tails: [] });

    const tails = [], owner = [];
    order.forEach((e, k) => {
      const { h } = e;
      // The binary search itself, one record per probe.
      let lo = 0, hi = tails.length;
      const probes = [];
      while (lo < hi) { const mid = (lo + hi) >> 1; probes.push([mid, tails[mid] >= h]); if (tails[mid] >= h) hi = mid; else lo = mid + 1; }
      const i = lo, old = tails[i], before = [...tails], prior = [...owner], grown = i === before.length;
      const said = [0, 1].map((l) => probes.map(([m, ok]) => `${before[m]} ${ok ? "≥" : "&lt;"} ${h}`).join(", "));
      const find = before.length ? [`Dò nhị phân: ${said[0]}. `, `Binary search: ${said[1]}. `] : ["", ""];
      tails[i] = h; owner[i] = e.id;
      const look = { ...base, cur: k, at: i, probes: probes.map((x) => x[0]), old: grown ? undefined : old, tails: [...tails], owner: [...owner], was: prior };
      const equal = old === h;
      push(2, grown ? [`Cao ${h}: thêm vào cuối, dài ${tails.length}`, `Height ${h}: append, length ${tails.length}`] : equal ? [`Cao ${h}: đã có sẵn ở ô ${i}`, `Height ${h}: already at slot ${i}`] : [`Cao ${h}: thay ${old} ở ô ${i}`, `Height ${h}: replaces ${old} at slot ${i}`], grown
        ? [`${find[0]}${before.length ? `Mọi số trong tails đều nhỏ hơn ${h}, nên có chuỗi <b>dài ${tails.length}</b>.` : `tails đang trống, nên ${h} mở đầu chuỗi <b>dài 1</b>.`}`, `${find[1]}${before.length ? `Everything in tails is below ${h}, so there is a chain of <b>length ${tails.length}</b>.` : `tails is empty, so ${h} starts a chain of <b>length 1</b>.`}`]
        : equal ? [`${find[0]}Ô ${i} giữ đúng số ${h}, ghi đè cũng như không. Không thể đứng sau chính nó vì phải <b>tăng hẳn</b>.`, `${find[1]}Slot ${i} already holds ${h}, so writing it changes nothing. It cannot follow itself: heights must <b>strictly rise</b>.`]
        : [`${find[0]}Chuỗi dài ${i + 1} nay kết thúc ở ${h} <b>thấp hơn</b> ${old}. Độ dài chưa tăng, nhưng dễ nối thêm hơn.`, `${find[1]}A chain of length ${i + 1} can now end at ${h}, <b>lower</b> than ${old}. No longer yet, but easier to extend.`], { ...look, lines: grown ? [3, 4, 5, 6] : [3, 4, 7, 8] });
    });
    if (tails.length !== most) throw new Error("recorded run differs from the O(n²) answer");
    const end = { ...base, tails: [...tails], owner: [...owner], all: true };
    push(3, [`Kết quả: ${most}`, `Result: ${most}`], [`tails có ${most} ô, nên lồng được nhiều nhất <b>${most} phong bì</b>.`, `tails has ${most} slot${one ? "" : "s"}, so at most <b>${most} envelope${one ? "" : "s"}</b> can be nested.`], { ...end, lines: [9] });
    const fake = tails.some((h, k) => k && order.findIndex((e) => e.id === owner[k]) < order.findIndex((e) => e.id === owner[k - 1]));
    push(3, ["tails không phải là chuỗi thật", "tails is not the chain itself"], fake ? ["Các số trong tails thuộc những chuỗi khác nhau. Ở đây chúng <b>không xếp được theo đúng thứ tự</b> phong bì. Chỉ độ dài là đúng.", "The numbers in tails belong to different chains. Here they do <b>not even follow the order</b> of the envelopes. Only the length is right."] : ["Các ô trong tails có thể thuộc <b>những chuỗi khác nhau</b>, nên nói chung không được đọc nó như lời giải. Chỉ độ dài là chắc chắn đúng.", "The slots of tails may belong to <b>different chains</b>, so in general do not read it as the solution. Only its length is sure to be right."], { ...end, chain, nest: chain });
    push(3, ["Chi phí", "Cost"], ["Sắp xếp và n lần tìm nhị phân: thời gian <b>O(n log n)</b>. tails tốn bộ nhớ <b>O(n)</b>.", "One sort and n binary searches: <b>O(n log n)</b> time. tails takes <b>O(n)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Bài hai chiều: <b>sắp xếp để khử một chiều</b>, chiều còn lại là dãy con tăng. Phá thế hoà bằng cách sắp ngược chiều kia.", "For two dimensions, <b>sort one of them away</b>; the other is an increasing subsequence. Break ties by sorting the other one downwards."], end);
    return { E, n, answer: tails.length, steps };
  },

  draw(st, g, { E, n }) {
    const { W } = g, side = W >= 640, pitch = Math.min(116, W / Math.max(n, 3)), big = Math.max(...E.map((e) => Math.max(e.w, e.h))), u = Math.min(side ? 128 : 70, pitch * 1.6, 200) / big, uw = Math.min(u, (pitch - 6) / big), uh = uw;
    const X = (k) => W / 2 + (k - (st.order.length - 1) / 2) * pitch, tallest = big * uh, base = 12 + Math.max(tallest, 44), numY = base + 20;
    const pos = {}, tone = (w) => "g" + [...new Set(E.map((e) => e.w))].sort((a, b) => a - b).indexOf(w) % 5;
    // Envelopes standing on one line, drawn to scale.
    g.line("ground", X(0) - pitch / 2, base + 2, X(st.order.length - 1) + pitch / 2, base + 2, { c: "line", w: 1 });
    st.order.forEach((id, k) => {
      const e = E[id], x = X(k), w = e.w * uw, h = e.h * uh, now = st.cur === k, inChain = st.chain?.includes(id), clash = st.clash?.includes(id), later = st.cur !== undefined && k > st.cur, c = now || clash ? "red" : inChain ? "g0" : "soft";
      pos[id] = [x, base - h / 2];
      g.box("e" + id, x, base - h / 2, w, h, { c, fill: now || clash || inChain ? "tint" : "pane", on: now || clash || inChain, r: 2, edge: 1.5, dim: later && .45 });
      // The flap makes it an envelope.
      g.line("f1" + id, x - w / 2 + 1, base - h + 1, x, base - h * .55, { c, w: 1.5, layer: 2, dim: later });
      g.line("f2" + id, x + w / 2 - 1, base - h + 1, x, base - h * .55, { c, w: 1.5, layer: 2, dim: later });
      g.text("w" + id, x, numY, `${e.w}×${e.h}`, { size: Math.min(18, pitch * .36), c: now || clash ? "red" : "ink", bold: now || clash || inChain });
    });
    // Groups of equal width, once sorted.
    if (st.order !== undefined && (st.row !== undefined || st.clash)) {
      let a = 0;
      while (a < n) {
        let b = a;
        while (b + 1 < n && E[st.order[b + 1]].w === E[st.order[a]].w) b++;
        if (b > a) {
          g.line("gr" + a, X(a) - pitch * .38, numY + 15, X(b) + pitch * .38, numY + 15, { c: st.clash ? "red" : "g2", w: 3 });
          g.text("gt" + a, (X(a) + X(b)) / 2, numY + 29, side || b - a > 1 ? [`cùng rộng ${E[st.order[a]].w}`, `same width ${E[st.order[a]].w}`] : [`rộng ${E[st.order[a]].w}`, `width ${E[st.order[a]].w}`], { size: 14, c: st.clash ? "red" : "g2", bold: true });
        }
        a = b + 1;
      }
    }
    const y2 = numY + (side ? 100 : 88), rest = st.part >= 2 && st.tails;
    // The chain, really nested.
    const nested = (cx, cy, size) => st.nest.slice().reverse().forEach((id, k) => { const e = E[id], v = size / big; g.box("n" + id, cx, cy, e.w * v, e.h * v, { c: "g" + k % 5, fill: "tint", edge: 2, r: 2, layer: 1, from: pos[id] }); });
    if (st.heights) {
      g.text("hl", W / 2, numY + 62, ["chỉ còn chiều cao, từ trái sang phải", "only the heights remain, left to right"], { size: 14 });
      st.order.forEach((id, k) => g.box("hh" + id, X(k), numY + 98, Math.min(46, pitch - 6), Math.min(46, pitch - 6), { t: E[id].h, size: 19, c: "g0", fill: "tint", from: pos[id] }));
    }
    const pane = side ? 190 : 150;
    if (st.nest && !rest) nested(W / 2, numY + 30 + pane / 2, pane);
    if (rest) {
      const m = Math.max(n, 3), c = Math.min(64, (W - (side ? 90 : 60)) / m), lab = side ? 80 : 54, tx = (k) => (W - lab - c * m) / 2 + lab + (k + .5) * c;
      g.text("tl", tx(0) - c / 2 - 8, y2, "tails", { a: "end", size: side ? 18 : 16, bold: true, c: "ink" });
      for (let k = 0; k < m; k++) {
        const h = st.tails[k], hot = st.at === k, seen = st.probes?.includes(k);
        g.box("ts" + k, tx(k), y2, c - 5, c - 5, { c: hot ? "red" : seen ? "g1" : h === undefined ? "line" : "g0", fill: "none", dash: h === undefined, on: hot || seen, dim: h === undefined && .5 });
        if (h !== undefined) g.box("t" + k + "-" + st.owner[k], tx(k), y2, c - 11, c - 11, { t: h, size: c * .42, c: hot ? "red" : "g0", fill: "tint", edge: 0, from: pos[st.owner[k]] });
        g.text("ti" + k, tx(k), y2 - c / 2 - 7, k, { size: 13 });
        g.text("tn" + k, tx(k), y2 + c / 2 + 9, seen && !hot ? ["so " + (st.probes.indexOf(k) + 1), "try " + (st.probes.indexOf(k) + 1)] : hot && st.old !== undefined && st.old !== h ? st.old + " → " + h : hot ? "i" : "", { size: c < 46 ? 13 : 14, c: hot ? "red" : "g1", bold: hot });
      }
      g.text("len", W / 2, y2 + c / 2 + 34, [`chuỗi dài nhất tới giờ: ${st.tails.length}`, `longest chain so far: ${st.tails.length}`], { size: 16, c: "g0", bold: true });
      if (st.nest) nested(W / 2, 4 + y2 + c / 2 + 50 + (side ? 45 : 40), side ? 90 : 80);
    }
    g.text("floor", 0, numY + 30 + pane - 6, "");
  },
};
