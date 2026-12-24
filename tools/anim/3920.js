const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3920, Maximize Fixed Points After Deletions. A number can land on its own index only after index minus value deletions before it, so we sort by that count and take the longest rising run of values. Viewers play, pause, step or scrub, switch language, change speed and try random rows. It reads like a longest increasing subsequence visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 0, 5, 3, 2, 3, 3, 5, 0]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 1, 2]] },
    same: { name: ["Toàn số 0", "All zeros"], input: [[0, 0, 0, 0]] },
  },
  random() {
    const n = 6 + Math.floor(Math.random() * 4);
    return [Array.from({ length: n }, (_, i) => Math.floor(Math.random() * Math.min(n - 1, i + 3)))];
  },
  code: [
    ["# số v ở chỉ số i cần xóa d = i - v số trước nó", "# value v at index i needs d = i - v deletions before it"],
    "items = sorted((i - v, v) for i, v if v <= i)",
    "tails = []",
    "for d, v in items:",
    "    k = bisect_left(tails, v)",
    "    if k == len(tails): tails.append(v)",
    "    else: tails[k] = v",
    "return len(tails)",
  ],

  record([nums]) {
    const n = nums.length, steps = [], pic = n <= 14, push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text, ...extra }); }, es = (x) => (x === 1 ? "" : "s"), items = nums.map((v, i) => ({ d: i - v, v, i })).filter((e) => e.d >= 0).sort((a, b) => a.d - b.d || a.v - b.v), tails = [], log = [];
    items.forEach((e, z) => { let a = 0, b = tails.length; while (a < b) { const m = a + b >> 1; if (items[tails[m]].v < e.v) a = m + 1; else b = m; } e.prev = a ? tails[a - 1] : -1; const old = a < tails.length ? items[tails[a]].v : null; tails[a] = z; log.push({ z, k: a, old, tails: pic ? tails.map((x) => items[x].v) : null }); });
    const answer = tails.length, chain = []; for (let z = answer ? tails.at(-1) : -1; z >= 0; z = items[z].prev) chain.push(z); chain.reverse(); const fixed = chain.map((z) => items[z].i), keep = Array(n).fill(true); let pi = -1, pv = -1; for (const i of fixed) { let left = nums[i] - pv - 1; for (let j = pi + 1; j < i; j++) keep[j] = left-- > 0; pi = i; pv = nums[i]; } const kept = nums.map((_, i) => i).filter((i) => keep[i]); if (kept.filter((i, p) => nums[i] === p).length !== answer) throw new Error("the kept row does not show the promised count");
    if (n <= 12) { let best = 0; for (let s = 0; s < 1 << n; s++) { let p = 0, c = 0; for (let i = 0; i < n; i++) if (s >> i & 1) { if (nums[i] === p) c++; p++; } best = Math.max(best, c); } if (best !== answer) throw new Error("the rising run differs from trying every deletion"); }
    const greedy = []; nums.forEach((v, i) => { if (v === greedy.length) greedy.push(i); }); const orig = nums.map((_, i) => i).filter((i) => nums[i] === i), gone = n - kept.length, end = { kept, fixed }, dOf = nums.map((v, i) => i - v);

    push(0, ["Số nằm đúng chỉ số của nó", "Numbers sitting at their own index"], [`Số bằng đúng <b>chỉ số</b> của nó gọi là điểm cố định. Lúc đầu có ${orig.length}. Ta được xóa bớt số; các số còn lại dồn sang trái.`, `A number equal to its own <b>index</b> is a fixed point. At first there ${orig.length === 1 ? "is" : "are"} ${orig.length}. We may delete numbers; the rest slide left.`], { fixed: orig });
    push(0, ["Được nhiều nhất bao nhiêu?", "How many can we get?"], [gone ? `Xóa ${gone} số như hình dưới thì có <b>${answer}</b> điểm cố định. Không cách nào hơn.` : `Ở đây không cần xóa gì cũng có <b>${answer}</b> điểm cố định, không cách nào hơn.`, gone ? `Deleting ${gone} number${es(gone)} as shown below gives <b>${answer}</b> fixed point${es(answer)}. Nothing does better.` : `Here with no deletion there ${answer === 1 ? "is" : "are"} already <b>${answer}</b>, and nothing does better.`], end);
    push(1, ["Xóa hết số không khớp?", "Delete whatever does not fit?"], [`Đi từ trái sang, chỉ giữ 0, rồi 1, rồi 2… thì được <b>${greedy.length}</b>. ${greedy.length < answer ? `Nhưng số không khớp vẫn có ích: <b>giữ lại để lấp chỗ</b>, nhờ đó được <b>${answer}</b>.` : "Ở đây tình cờ là tốt nhất, nhưng thường thì số không khớp vẫn nên giữ để <b>lấp chỗ</b>."}`, `Go left to right keeping only 0, then 1, then 2… and we get <b>${greedy.length}</b>. ${greedy.length < answer ? `But misfits are useful too: <b>keep them as fillers</b> and we reach <b>${answer}</b>.` : "Here that happens to be best, but often misfits should stay as <b>fillers</b>."}`], { kept: greedy, fixed: greedy, bad: greedy.length < answer });
    push(1, ["Thử mọi cách xóa?", "Try every deletion?"], [`Mỗi số xóa hoặc giữ: 2ⁿ cách. Dãy này đã có ${2 ** Math.min(n, 30) > 1e6 ? "rất nhiều" : 2 ** n} cách, còn 100.000 số thì không thể.`, `Each number stays or goes: 2ⁿ ways. This row already has ${2 ** Math.min(n, 30) > 1e6 ? "very many" : 2 ** n}, and 100,000 numbers are hopeless.`], {});
    push(2, ["Cần xóa bao nhiêu số phía trước?", "How many deletions before it?"], ["Số v ở chỉ số i muốn về đúng chỗ v thì phải xóa <b>d = i − v</b> số đứng trước nó. Nếu v lớn hơn i thì không thể, vì số chỉ trượt sang trái.", "For value v at index i to land on v, delete <b>d = i − v</b> numbers before it. If v is larger than i it is impossible, since numbers only slide left."], { d: dOf, lines: [0] });
    push(2, ["Hai số cùng đúng chỗ khi nào?", "When can two both land?"], ["Số đứng sau phải có v <b>lớn hơn</b>, và d <b>không nhỏ hơn</b> vì số đã xóa phía trước chỉ có thể tăng. Các số xen giữa giữ hay xóa tùy ý.", "The later one needs a <b>larger</b> v, and a d that is <b>no smaller</b>, since deletions before it only add up. Numbers in between are ours to keep or delete."], { d: dOf, lines: [0] });
    if (pic) {
      push(2, ["Xếp theo d, rồi theo v", "Sort by d, then by v"], [items.length ? "Xếp như vậy thì d tự động không giảm. Chỉ còn việc chọn <b>dãy v tăng dài nhất</b> từ trái sang." : "Không số nào về đúng chỗ được.", items.length ? "Now d never falls by itself. What is left is the <b>longest rising run of v</b> from left to right." : "No number can land on its index."], { d: dOf, sorted: true, z: -1, tails: [], lines: [1, 2] });
      for (const e of log) { const v = items[e.z].v; push(2, [`d = ${items[e.z].d}, v = ${v}`, `d = ${items[e.z].d}, v = ${v}`], e.old === null ? [`${v} lớn hơn mọi đuôi, nên dãy dài nhất thành <b>${e.k + 1}</b>.`, `${v} is larger than every tail, so the longest run becomes <b>${e.k + 1}</b>.`] : e.old === v ? [`Dãy dài ${e.k + 1} đã kết thúc bằng ${v}, không có gì đổi.`, `A run of length ${e.k + 1} already ends in ${v}; nothing changes.`] : [`Dãy dài ${e.k + 1} giờ có thể kết thúc bằng ${v} thay vì ${e.old}. Đuôi <b>nhỏ hơn</b> dễ nối tiếp hơn.`, `A run of length ${e.k + 1} can now end in ${v} instead of ${e.old}. A <b>smaller</b> tail is easier to extend.`], { d: dOf, sorted: true, z: e.z, tails: e.tails, k: e.k, at: items[e.z].i, lines: e.old === null ? [3, 4, 5] : [3, 4, 6] }); }
      if (answer) push(2, ["Các số được chọn", "The chosen numbers"], [`Dò ngược lại được dãy v tăng <b>${chain.map((z) => items[z].v).join(", ")}</b>. Đây là các số sẽ về đúng chỗ.`, `Tracing back gives the rising run <b>${chain.map((z) => items[z].v).join(", ")}</b>. These numbers will land on their index.`], { d: dOf, sorted: true, z: items.length, tails: log.at(-1).tails, chain, fixed, lines: [7] });
    }
    push(3, [`Đáp án: ${answer}`, `Answer: ${answer}`], gone ? [`Xóa ${gone} số, giữ các số lấp chỗ: <b>${answer}</b> số nằm đúng chỉ số.`, `Delete ${gone}, keep the fillers: <b>${answer}</b> number${es(answer)} sit${answer === 1 ? "s" : ""} at the right index.`] : [`Không cần xóa: <b>${answer}</b> số nằm đúng chỉ số.`, `No deletion needed: <b>${answer}</b> at the right index.`], { ...end, lines: [7] });
    push(3, ["Chi phí", "Cost"], ["Xếp thứ tự rồi tìm nhị phân cho từng số: <b>O(n log n)</b>. Bộ nhớ O(n).", "Sorting, then one binary search per number: <b>O(n log n)</b>. Memory is O(n)."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Thay vì nghĩ “xóa số nào”, hãy hỏi <b>“số nào sẽ đúng chỗ, và cần gì”</b>. Hai điều kiện cùng tăng thì xếp theo một, tìm dãy tăng dài nhất theo điều kiện kia.", "Instead of “which to delete”, ask <b>“which will land, and what do they need”</b>. With two rising conditions, sort by one and find the longest rising run in the other."], end);
    return { nums, n, items: pic ? items : [], pic, answer, steps };
  },

  draw(st, g, { nums, n, items, pic }) {
    const { W } = g, side = W >= 640; if (!pic) { g.text("big", W / 2, 60, [`dãy ${n} số`, `a row of ${n} numbers`], { size: 16, c: "soft" }); g.text("floor", 0, 120, ""); return; }
    const lab = side ? 120 : 0, a = Math.min(side ? 58 : 46, (W - 6 - lab) / n), X = (i, m = n) => lab / 2 + W / 2 + (i - (m - 1) / 2) * a, B = a - 7, fs = (t, w, m) => Math.min(m, w * 1.65 / String(t).length), Lx = X(0) - a / 2, small = { size: side ? 14 : 12.5, c: "soft" }, name = (k, y, t) => side ? g.text(k, Lx - 12, y, t, { ...small, a: "end" }) : g.text(k, W / 2, y - 27, t, small);
    const y1 = side ? 34 : 34; for (let i = 0; i < n; i++) g.text("i" + i, X(i), y1 - 25, i, { size: Math.min(13, a * .36), c: "soft" }); if (side) name("nn", y1, ["dãy số", "numbers"]);
    nums.forEach((v, i) => { const fx = st.fixed?.includes(i), out = st.kept && !st.kept.includes(i), at = st.at === i; g.box("n" + i, X(i), y1, B, 34, { t: v, size: fs(v, B, 18), bold: true, r: 7, c: fx ? st.bad ? "red" : "g2" : at ? "g1" : out ? "line" : "g0", fill: fx || at ? "solid" : "pane", dash: out, dim: out && .6 }); });
    const y2 = side ? 84 : 96; if (st.d) { name("nd", y2, ["cần xóa trước nó (d)", "delete before it (d)"]); st.d.forEach((d, i) => g.box("d" + i, X(i), y2, B, 24, { t: d < 0 ? "✕" : d, size: 14, bold: st.at === i, r: 5, c: d < 0 ? "line" : "g1", fill: st.at === i ? "solid" : "pane", dim: d < 0 && .7 })); }
    const y3 = side ? 146 : 168;
    if (st.sorted) {
      const m = items.length; if (m) { name("ns", y3, ["xếp lại: d nhỏ ở trên, v ở dưới", "sorted: small d above, v below"].map((t, z) => side ? ["xếp theo d", "sorted by d"][z] : t)); }
      items.forEach((e, z) => { const x = X(z, side ? n : m), pick = st.chain?.includes(z), cur = st.z === z, late = z > st.z; g.text("sd" + z, x, y3 - 9, e.d, { size: 13, bold: true, c: "g1" }); g.box("s" + z, x, y3 + 13, B, 30, { t: e.v, size: fs(e.v, B, 17), bold: true, r: 6, c: pick ? "g2" : cur ? "g1" : "g0", fill: pick || cur ? "solid" : late ? "pane" : "tint", dim: st.chain && !pick && .5 }); });
      const y4 = side ? 216 : 238; if (m) name("nt", y4, side ? ["đuôi nhỏ nhất", "smallest tails"] : ["đuôi nhỏ nhất của dãy dài 1, 2, 3…", "smallest tail of runs of length 1, 2, 3…"]); st.tails.forEach((v, k) => g.box("t" + k, X(k, side ? n : Math.max(m, 1)), y4, B, 30, { t: v, size: fs(v, B, 17), bold: true, r: 6, c: "g3", fill: st.k === k ? "solid" : "tint" }));
    } else if (st.kept) {
      const m = st.kept.length; name("nk", y3 + 6, ["sau khi xóa", "after deleting"]); st.kept.forEach((i, p) => { const fx = st.fixed.includes(i), x = X(p, side ? n : m); g.box("r" + i, x, y3 + 6, B, 34, { t: nums[i], size: fs(nums[i], B, 18), bold: true, r: 7, c: fx ? st.bad ? "red" : "g2" : "g0", fill: fx ? "solid" : "pane", from: [X(i), y1] }); g.text("ri" + p, x, y3 + 34, p, { size: Math.min(13, a * .36), c: "soft" }); });
    }
    g.text("floor", 0, side ? 236 : 258, "");
  },
};
