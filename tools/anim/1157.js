const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1157, Online Majority Element In Subarray. Different numbers cancel each other in a segment tree, one candidate survives, and its sorted positions confirm the count. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a segment tree visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, 3, 5, 5, 2, 5, 7, 7], [[0, 5, 4], [0, 6, 5], [6, 7, 2]]] },
    tie: { name: ["Triệt tiêu hết", "All cancelled"], input: [[4, 4, 9, 9, 9, 6], [[0, 3, 3], [1, 4, 3]]] },
    one: { name: ["Chỉ một số", "A single number"], input: [[8], [[0, 0, 1]]] },
  },
  input: ([, args]) => [args[0][0], args.slice(1)],
  expected: (c) => c.output.slice(1),
  random() { const R = (a) => Math.floor(Math.random() * a), arr = Array.from({ length: 8 }, () => [2, 2, 6, 9][R(4)]); return [arr, Array.from({ length: 2 }, () => { const l = R(5), r = l + 1 + R(7 - l), len = r - l + 1, t = Math.floor(len / 2) + 1; return [l, r, Math.min(len, t + R(2))]; })]; },
  code: [
    ["def merge(a, b):          # (số, phiếu dư)", "def merge(a, b):          # (value, surplus)"],
    "    if a[0] == b[0]: return a[0], a[1] + b[1]",
    "    if a[1] >= b[1]: return a[0], a[1] - b[1]",
    "    return b[0], b[1] - a[1]",
    "tree = build(arr, merge)",
    ["pos[v] = các vị trí của v, tăng dần", "pos[v] = sorted positions of v"],
    "def query(left, right, threshold):",
    "    cand = tree.query(left, right)[0]",
    "    count = bisect_right(pos[cand], right)",
    "          - bisect_left(pos[cand], left)",
    "    return cand if count >= threshold else -1",
  ],

  record([arr, queries]) {
    const n = arr.length, steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), s = (x, one, many) => `${x} ${x === 1 ? one : many}`;
    const merge = (a, b) => a[0] === b[0] ? [a[0], a[1] + b[1]] : a[1] >= b[1] ? [a[0], a[1] - b[1]] : [b[0], b[1] - a[1]];
    const nodes = [], build = (l, r) => { const id = nodes.push({ l, r, h: 0 }) - 1, o = nodes[id]; if (l === r) o.v = [arr[l], 1]; else { const m = (l + r) >> 1; o.a = build(l, m); o.b = build(m + 1, r); o.v = merge(nodes[o.a].v, nodes[o.b].v); o.h = 1 + Math.max(nodes[o.a].h, nodes[o.b].h); } return id; };
    build(0, n - 1); const H = nodes[0].h, vi = (v) => v[1] ? `${v[0]} dư ${v[1]}` : "hòa", en = (v) => v[1] ? `${v[0]} with ${v[1]} left` : "a tie";
    const pick = (id, l, r, out) => { const o = nodes[id]; if (r < o.l || o.r < l) return out; if (l <= o.l && o.r <= r) { out.push(id); return out; } pick(o.a, l, r, out); return pick(o.b, l, r, out); };
    const runs = queries.map(([l, r, t]) => { const ids = pick(0, l, r, []), v = ids.map((i) => nodes[i].v).reduce(merge), at = arr.flatMap((x, i) => x === v[0] ? [i] : []), count = at.filter((i) => i >= l && i <= r).length, res = count >= t ? v[0] : -1, tally = new Map(); for (let i = l; i <= r; i++) tally.set(arr[i], (tally.get(arr[i]) || 0) + 1); const plain = [...tally].find(([, c]) => c >= t); if ((plain ? plain[0] : -1) !== res) throw new Error(`plain counting disagrees on ${l},${r},${t}`); return { l, r, t, ids, v, at, count, res }; });
    const answer = runs.map((r) => r.res), q0 = runs[0], neg = (x) => x < 0 ? "−1" : String(x), Q = (r) => ({ l: r.l, r: r.r, t: r.t });

    push(0, ["Mảng và các câu hỏi", "An array and questions"], [`Mỗi câu hỏi cho một đoạn và một ngưỡng: trong đoạn <b>${q0.l} tới ${q0.r}</b>, số nào có mặt <b>ít nhất ${q0.t} lần</b>?`, `Each question gives a range and a threshold: between <b>${q0.l} and ${q0.r}</b>, which number appears <b>at least ${s(q0.t, "time", "times")}</b>?`], { q: Q(q0) });
    push(0, ["Ngưỡng luôn quá nửa đoạn", "Always more than half"], [`Vì quá nửa nên <b>nhiều nhất một số</b> đạt được. Không có thì trả về <b>−1</b>. Câu này: <b>${neg(q0.res)}</b>.`, `More than half means <b>at most one number</b> can qualify. If none does, return <b>−1</b>. Here: <b>${neg(q0.res)}</b>.`], { q: Q(q0) });
    push(1, ["Đếm lại từng đoạn?", "Count every range again?"], ["Mảng tới 20 000 số và 10 000 câu hỏi. Đếm lại từ đầu mỗi lần là <b>200 triệu bước</b>.", "The array has up to 20,000 numbers and there are 10,000 questions. Counting afresh takes <b>200 million steps</b>."], { q: Q(q0) });
    push(2, ["Hai số khác nhau thì triệt tiêu", "Two different numbers cancel"], ["Cứ bỏ đi từng cặp số khác nhau. Số chiếm quá nửa <b>không thể bị bỏ hết</b>, nên nó phải là số <b>còn dư</b>.", "Keep removing pairs of different numbers. A number with more than half <b>cannot be used up</b>, so it must be the one <b>left over</b>."], { lines: [0, 1, 2, 3] });
    for (let h = 1; h <= Math.min(H, 4); h++) { const o = nodes.find((x) => x.h === h), a = nodes[o.a].v, b = nodes[o.b].v, k = a[0] === b[0] ? 1 : a[1] >= b[1] ? 2 : 3; push(2, h === 1 ? ["Gộp từng cặp cạnh nhau", "Merge neighbours"] : [`Gộp tiếp tầng ${h}`, `Merge level ${h}`], [`Ví dụ đoạn ${o.l} tới ${o.r}: ${vi(a)}, gộp với ${vi(b)}, được <b>${vi(o.v)}</b>.`, `For example ${o.l} to ${o.r}: ${en(a)}, merged with ${en(b)}, gives <b>${en(o.v)}</b>.`], { lvl: h, lines: [4, k] }); }
    runs.slice(0, 3).forEach((r, k) => { const c = r.ids.length, base = { lvl: H, q: Q(r) };
      push(2, [`Câu ${k + 1}: ghép ${c} nút`, `Question ${k + 1}: ${s(c, "node", "nodes")}`], [`Đoạn ${r.l} tới ${r.r} ghép từ <b>${c} nút</b>. ${r.v[1] ? `Còn dư số <b>${r.v[0]}</b>: đó là ứng viên duy nhất.` : `Tất cả <b>triệt tiêu hết</b>, chắc chắn không số nào quá nửa. Mã vẫn kiểm tra số ${r.v[0]}.`}`, `Range ${r.l} to ${r.r} is made of <b>${s(c, "node", "nodes")}</b>. ${r.v[1] ? `The number left is <b>${r.v[0]}</b>, the only candidate.` : `Everything <b>cancels</b>, so no number has more than half. The code still checks ${r.v[0]}.`}`], { ...base, pick: r.ids, lines: [6, 7] });
      push(2, [`Đếm số ${r.v[0]}: ${r.count} lần`, `Count ${r.v[0]}: ${s(r.count, "time", "times")}`], [`Tìm nhị phân hai đầu trong danh sách vị trí. Có ${r.count}, cần ${r.t}: ${r.res < 0 ? "<b>không đủ, trả về −1</b>" : `<b>đủ, trả về ${r.res}</b>`}.`, `Binary search both ends in the list of positions. Found ${r.count}, need ${r.t}: ${r.res < 0 ? "<b>not enough, return −1</b>" : `<b>enough, return ${r.res}</b>`}.`], { ...base, pick: r.ids, at: r.at, cand: r.v[0], ok: r.res >= 0, lines: [8, 9, 10] }); });
    const shown = answer.slice(0, 10).map(neg).join(", ") + (answer.length > 10 ? ", …" : "");
    push(3, [`Kết quả: [${shown}]`, `Result: [${shown}]`], [`Mỗi câu hỏi chỉ cần <b>vài nút</b> và hai lần tìm nhị phân.`, `Each question needs only <b>a few nodes</b> and two binary searches.`], { lvl: H });
    push(3, ["Chi phí", "Cost"], ["Dựng cây mất <b>O(n)</b>, mỗi câu hỏi mất <b>O(log n)</b>. Bộ nhớ O(n).", "Building the tree takes <b>O(n)</b>, each question <b>O(log n)</b>. Memory is O(n)."], { lvl: H });
    push(3, ["Điều nên nhớ", "What to remember"], ["Triệt tiêu chỉ cho <b>ứng viên</b>, chưa phải đáp án, nên luôn phải <b>đếm lại</b>. Vì hai kết quả gộp được với nhau nên dùng được cây phân đoạn.", "Cancelling gives only a <b>candidate</b>, so always <b>count it again</b>. Because two results can be merged, a segment tree works."], { lvl: H });
    return { answer, steps, arr, nodes, H };
  },

  draw(st, g, { arr, nodes, H }) {
    const { W } = g, side = W > 640, n = arr.length, cx = W / 2, w = Math.min(side ? 74 : 56, (W - 8) / n), X = (i) => cx + (i - (n - 1) / 2) * w, Y = (h) => 68 + h * 48, q = st.q, pick = new Set(st.pick || []), B = Y(H) + 42;
    g.text("floor", 0, B + 76, "");
    if (q) g.text("q", cx, 12, [`Đoạn ${q.l} tới ${q.r}, cần ít nhất ${q.t} lần`, `Range ${q.l} to ${q.r}, at least ${q.t} times`], { size: 15, bold: true, c: "g1" });
    nodes.forEach((o, id) => { const h = o.h, x = (X(o.l) + X(o.r)) / 2, inQ = q && o.l === o.r && o.l >= q.l && o.l <= q.r, on = pick.has(id);
      if (h > (st.lvl || 0)) return;
      if (h) for (const k of [o.a, o.b]) { const c = nodes[k]; g.line("e" + k, (X(c.l) + X(c.r)) / 2, Y(c.h) + 18, x, Y(h) - 17, { c: "line", w: 1.5, layer: 0 }); }
      const fresh = !q && h === st.lvl && st.part === 2 && h > 0, v = o.v, t = h ? (v[1] ? `${v[0]} ×${v[1]}` : ["hòa", "tie"]) : String(v[0]);
      if (!h) g.text("i" + id, x, Y(0) - 30, String(o.l), { size: 13, c: inQ ? "g1" : "soft", bold: !!inQ });
      g.box("n" + id, x, Y(h), h ? Math.min(side ? 96 : 76, (o.r - o.l + 1) * w - 6) : w - 5, 34, { t, size: h ? 15 : 18, bold: true, c: on ? "g3" : inQ ? "g1" : fresh ? "g2" : h ? "g0" : "ink", fill: on || inQ || fresh ? "tint" : "pane", on: on || fresh, dim: !!(st.pick && !on && !inQ) }); });
    if (st.at) { const A = st.at.slice(0, 12), aw = Math.min(44, (W - 10) / A.length), c = st.ok ? "g2" : "red"; g.text("pl", cx, B, [`Các vị trí của số ${st.cand}`, `Positions of ${st.cand}`], { size: 14 }); A.forEach((p, i) => { const hit = p >= q.l && p <= q.r; g.box("p" + i, cx + (i - (A.length - 1) / 2) * aw, B + 34, aw - 5, 34, { t: String(p), size: 16, bold: hit, c: hit ? c : "soft", fill: hit ? "tint" : "none", on: hit, dash: !hit }); }); }
  },
};
