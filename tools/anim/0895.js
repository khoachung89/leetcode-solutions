const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 895, Maximum Frequency Stack. The n-th copy of a value goes on floor n, every floor is an ordinary stack, and pop always takes the last item of the highest floor. Viewers play, pause, step or scrub, switch language, change speed and try random operations. It reads like a stack of stacks visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["push", 5], ["push", 7], ["push", 5], ["push", 7], ["push", 4], ["push", 5], ["pop"], ["pop"], ["pop"], ["pop"]] },
    mixed: { name: ["Xen kẽ push và pop", "Pushes between pops"], input: [["push", 1], ["push", 1], ["push", 2], ["pop"], ["push", 2], ["push", 3], ["pop"], ["push", 3], ["pop"], ["pop"]] },
    once: { name: ["Mỗi số một lần", "All different"], input: [["push", 1], ["push", 2], ["push", 3], ["pop"], ["pop"], ["pop"]] },
  },
  random() {
    const R = (n) => Math.floor(Math.random() * n), ops = [];
    let size = 0;
    while (ops.length < 10) {
      if (size > 1 && ops.length > 3 && R(2)) { ops.push(["pop"]); size--; } else { ops.push(["push", 1 + R(3)]); size++; }
    }
    return ops;
  },
  input: ([ops, args]) => ops.slice(1).map((o, i) => [o, ...args[i + 1]]),
  expected: (c) => c.output.slice(1),
  code: [
    "def push(val):",
    "    freq[val] += 1",
    "    f = freq[val]",
    "    max_freq = max(max_freq, f)",
    ["    group[f].append(val)          # bản thứ f nằm ở tầng f", "    group[f].append(val)          # copy number f goes on floor f"],
    "def pop():",
    ["    val = group[max_freq].pop()   # cuối tầng cao nhất", "    val = group[max_freq].pop()   # end of the highest floor"],
    "    freq[val] -= 1",
    "    if not group[max_freq]:",
    ["        max_freq -= 1             # tầng này đã trống", "        max_freq -= 1             # this floor is empty now"],
    "    return val",
  ],

  record(ops) {
    const steps = [], answer = [], said = [], run = [], keys = [...new Set(ops.filter((o) => o.length > 1).map((o) => o[1]))];
    // A slow stack beside the fast one: count every value, then walk back from the end.
    let slow = [], best = null;
    const plain = ops.map(([o, v], t) => {
      if (o === "push") { slow.push({ v, id: t }); return null; }
      const count = (x) => slow.filter((e) => e.v === x).length, most = Math.max(...slow.map((e) => count(e.v)));
      let at = slow.length - 1;
      while (count(slow[at].v) < most) at--;
      const e = { row: slow.map((x) => ({ ...x })), at, most, t };
      // The best moment to explain the trap is one where the last item is the wrong one.
      if (!best || (best.at === best.row.length - 1 && at < slow.length - 1)) best = e;
      return slow.splice(at, 1)[0].v;
    });
    const freq = new Map(), floors = [[]];
    let max = 0, high = 1, wide = 1, at = -1;
    const snap = (title, text, lines, extra = {}) => run.push({ part: 2, title, text, lines, at, said: [...said], max, floors: floors.map((f) => f.map((e) => ({ ...e }))), live: true, calc: [...freq].filter(([, f]) => f).map(([v, f]) => ({ t: `${v}: <strong>×${f}</strong>`, c: "g" + keys.indexOf(v) % 5 })), ...extra });
    ops.forEach(([o, v], t) => {
      at = t;
      if (o === "push") {
        const f = (freq.get(v) || 0) + 1, up = f > max;
        freq.set(v, f); max = Math.max(max, f);
        (floors[f] ||= []).push({ v, id: t });
        high = Math.max(high, f); wide = Math.max(wide, floors[f].length);
        answer.push(null);
        snap([`push ${v}: lên tầng ${f}`, `push ${v}: onto floor ${f}`], f === 1 ? [`Đây là bản <b>đầu tiên</b> của ${v} trong ngăn xếp, nên đặt vào cuối tầng 1.`, `This is the <b>first</b> copy of ${v} in the stack, so it goes to the end of floor 1.`] : [`Đây là bản <b>thứ ${f}</b> của ${v}, nên đặt vào cuối tầng ${f}. ${f - 1 === 1 ? "Bản cũ vẫn ở tầng 1." : `Các bản cũ vẫn nằm từ tầng 1 đến tầng ${f - 1}.`}${up ? ` Tầng cao nhất giờ là ${f}.` : ""}`, `This is copy <b>number ${f}</b> of ${v}, so it goes to the end of floor ${f}. ${f - 1 === 1 ? "The older copy stays on floor 1." : `The older copies stay on floors 1 to ${f - 1}.`}${up ? ` The highest floor is now ${f}.` : ""}`], [0, 1, 2, 3, 4], { hot: t });
        return;
      }
      const top = floors[max], e = top.at(-1), tie = top.length;
      snap([`pop: nhìn tầng ${max}`, `pop: look at floor ${max}`], tie > 1 ? [`Tầng cao nhất có ${top.map((x) => x.v).join(", ")}: đều đang có ${max} bản, <b>hòa nhau</b>. Số cuối tầng, <b>${e.v}</b>, được push muộn nhất nên ra trước.`, `The highest floor holds ${top.map((x) => x.v).join(", ")}: all have ${max} cop${max === 1 ? "y" : "ies"}, a <b>tie</b>. The last one, <b>${e.v}</b>, was pushed latest, so it leaves first.`] : [`Chỉ có <b>${e.v}</b> đạt tới tầng ${max}, tức là nó xuất hiện nhiều nhất. Lấy nó ra.`, `Only <b>${e.v}</b> reaches floor ${max}, so it is the most frequent. Take it out.`], [5, 6], { hot: e.id });
      top.pop(); freq.set(e.v, freq.get(e.v) - 1); said[t] = e.v; answer.push(e.v);
      const was = max;
      if (!top.length) max--;
      snap([`pop trả về ${e.v}`, `pop returns ${e.v}`], top.length ? [`Tầng ${was} vẫn còn số, nên nó <b>vẫn là tầng cao nhất</b>.`, `Floor ${was} still holds something, so it <b>stays the highest</b>.`] : max ? [`Tầng ${was} trống, tầng cao nhất tụt xuống <b>${max}</b>. Chỉ tụt đúng một: ${e.v} vẫn còn bản nằm ở tầng dưới.`, `Floor ${was} is empty, so the highest drops to <b>${max}</b>. Never by more than one: ${e.v} still has a copy on the floor below.`] : ["Không còn số nào. Ngăn xếp trống.", "Nothing is left. The stack is empty."], top.length ? [7, 8, 10] : [7, 8, 9, 10], { out: { ...e, f: was } });
    });
    if (JSON.stringify(plain) !== JSON.stringify(answer)) throw new Error("the floors differ from the slow stack");

    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, at: -1, said: [], floors: [], ...extra }), pops = ops.filter((o) => o[0] === "pop").length;
    const last = best?.row.at(-1), right = best?.row[best.at], cut = ops.findIndex((o) => o[0] === "pop"), first = ops.slice(0, cut < 0 ? ops.length : cut).map((o, id) => ({ v: o[1], id })), row = best ? best.row : first, before = best ? ops.slice(0, best.t).filter((o) => o[0] === "pop").length : 0;
    push(0, ["Ngăn xếp ưu tiên số xuất hiện nhiều", "A stack that favours frequent values"], ["<b>push</b> bỏ một số vào. <b>pop</b> lấy ra và trả về số đang <b>xuất hiện nhiều nhất</b> trong ngăn xếp, không phải số vào sau cùng.", "<b>push</b> puts a number in. <b>pop</b> takes out and returns the value that is <b>most frequent</b> in the stack right now, not simply the newest."], { row: first });
    push(0, ["Hòa nhau thì sao?", "What about ties?"], ["Nếu nhiều số có cùng số lần xuất hiện, lấy số được push <b>gần đây nhất</b> trong số đó.", "If several values are equally frequent, take the one among them that was pushed <b>most recently</b>."], { row: first, count: true });
    push(1, ["Ngăn xếp thường thì sai", "An ordinary stack gets it wrong"], best && best.at < best.row.length - 1 ? [`${before ? `Sau ${before} lần pop, ngăn xếp còn như hình. ` : ""}Số cuối là <b>${last.v}</b>, nhưng <b>${right.v}</b> mới có nhiều bản nhất (${best.most}). Phải lấy từ giữa ngăn xếp ra.`, `${before ? `After ${before} pop${before === 1 ? "" : "s"} the stack looks like this. ` : ""}The newest is <b>${last.v}</b>, but <b>${right.v}</b> has the most copies (${best.most}). It must come out of the middle.`] : ["Ở đây số cuối tình cờ cũng là số cần lấy. Nhưng với 5 5 7, số cuối là 7 trong khi 5 mới xuất hiện nhiều nhất.", "Here the newest happens to be the right one. But with 5 5 7 the newest is 7, while 5 is the most frequent."], { row, count: true, pick: best && { right: best.at, wrong: best.at < best.row.length - 1 ? best.row.length - 1 : -1 } });
    push(1, ["Đếm lại mỗi lần pop thì chậm", "Counting again at every pop is slow"], ["Mỗi lần pop lại đếm mọi số rồi dò từ cuối về. Với 10.000 lần push và 10.000 lần pop, có thể tới <b>50 triệu</b> lần xem.", "Each pop counts everything, then searches back from the end. With 10,000 pushes and 10,000 pops that can be <b>50 million</b> looks."], { row, scan: true, count: true });
    push(2, ["Ý chính: xếp các bản vào từng tầng", "Key idea: copies go on floors"], ["Bản <b>thứ f</b> của một số nằm ở <b>tầng f</b>. Mỗi tầng là một ngăn xếp bình thường, số mới đặt vào cuối. Số nào xuất hiện nhiều nhất thì lên tới tầng cao nhất.", "Copy <b>number f</b> of a value sits on <b>floor f</b>. Every floor is an ordinary stack, new items at the end. The most frequent values are the ones that reach the highest floor."], { live: true, floors: [[]], lines: [4] });
    steps.push(...run);
    const end = { live: true, floors: run.length ? run.at(-1).floors : [[]], max, said: [...said], at: ops.length, calc: run.length ? run.at(-1).calc : [] };
    push(3, ["Xong", "Done"], pops ? [`${pops} lần pop trả về <b>${said.filter((x) => x !== undefined).join(", ")}</b>. Không lần nào phải đếm lại hay tìm kiếm.`, `The ${pops === 1 ? "pop returns" : `${pops} pops return`} <b>${said.filter((x) => x !== undefined).join(", ")}</b>. Nothing was ever counted again or searched.`] : ["Chưa có lần pop nào, các số đang nằm chờ trên tầng của mình.", "There was no pop, so the numbers wait on their floors."], end);
    push(3, ["Chi phí", "Cost"], ["Mỗi push hay pop chỉ chạm vào cuối một tầng và một ô đếm: <b>O(1)</b>. Bộ nhớ <b>O(n)</b>, vì mỗi bản nằm đúng ở một tầng.", "Every push or pop touches only the end of one floor and one counter: <b>O(1)</b>. Memory is <b>O(n)</b>, since each copy sits on exactly one floor."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Đừng gom các bản giống nhau làm một. Cho mỗi bản một chỗ <b>theo số thứ tự của nó</b>, thì “nhiều nhất” thành “tầng cao nhất”, “gần nhất” thành “cuối tầng”.", "Do not merge equal values. Give each copy a place <b>by its own number</b>: then “most frequent” becomes “highest floor” and “most recent” becomes “end of the floor”."], end);
    return { answer, steps, ops, keys, high, wide, len: Math.max(row.length, first.length) };
  },

  draw(st, g, { ops, keys, high, wide, len }) {
    const { W } = g, side = W > 640, hue = (v) => "g" + keys.indexOf(v) % 5, short = (v) => String(v).length > 5 ? String(v).slice(0, 4) + "…" : String(v);
    const per = Math.min(Math.max(ops.length, 1), Math.floor(W / 80)), ow = Math.min(94, W / per), rows = Math.ceil(ops.length / per);
    ops.forEach(([o, v], i) => {
      const r = Math.floor(i / per), inRow = Math.min(per, ops.length - r * per), now = st.at === i, past = i < st.at;
      g.box("op" + i, W / 2 + (i % per - (inRow - 1) / 2) * ow, 16 + r * 32, ow - 6, 26, { t: o === "push" ? `push ${short(v)}` : st.said[i] !== undefined ? `pop: ${short(st.said[i])}` : "pop", size: 14, c: now ? "red" : "line", on: now, fill: now ? "tint" : past ? "pane" : "none", bold: now, dim: !now && !past && st.at >= 0 && .6 });
    });
    const top = rows * 32 + 34, rh = side ? 48 : 44, bottom = top + high * rh, end = Math.max(bottom + 26, top + 126);
    if (!st.live) {
      const cw = Math.min(side ? 64 : 46, (W - 8) / Math.max(len, 1)), n = st.row.length, x0 = (W - cw * n) / 2, y = top + 46, X = (i) => x0 + (i + .5) * cw;
      g.text("first", x0, top + 4, ["vào trước", "first in"], { a: "start", size: 14 });
      if (n > 3) g.text("last", x0 + cw * n, top + 4, ["vào sau", "last in"], { a: "end", size: 14 });
      const total = {};
      st.row.forEach((e) => { total[e.v] = (total[e.v] || 0) + 1; });
      st.row.forEach((e, i) => {
        const ok = st.pick?.right === i, bad = st.pick?.wrong === i;
        g.box("k" + e.id, X(i), y, cw - 6, 38, { t: short(e.v), size: 19, c: st.scan ? "red" : hue(e.v), fill: "tint", on: ok || bad || st.scan, dash: bad, pop: ok, r: 9 });
        if (st.count) g.text("n" + e.id, X(i), y + 34, `×${total[e.v]}`, { size: 15, c: hue(e.v), bold: ok });
        if (ok || bad) g.text("m" + i, X(i), y + 56, ok ? ["đúng", "right"] : ["sai", "wrong"], { size: 14, bold: true, c: ok ? "g2" : "red" });
      });
      if (st.count && !st.pick) g.text("cap", W / 2, y + 62, ["Dưới mỗi số: số bản đang có", "Under each number: how many copies there are"], { size: 14 });
      g.text("floor", 0, end, "");
      return;
    }
    const lab = side ? 96 : 66, slot = Math.min(side ? 84 : 62, (W - lab - 78) / wide), w = slot * wide, x0 = (W - lab - w - 70) / 2 + lab;
    for (let f = 1; f <= high; f++) {
      const y = bottom - (f - .5) * rh, list = st.floors[f] || [], tall = st.max === f && list.length;
      g.box("fl" + f, x0 + w / 2, y, w + 8, rh - 6, { layer: 0, c: tall ? "red" : "line", on: tall, dash: !list.length, r: 9 });
      g.text("fn" + f, x0 - 14, y, [`tầng ${f}`, `floor ${f}`], { a: "end", size: 15, bold: tall, c: tall ? "red" : list.length ? "ink" : "soft" });
      list.forEach((e, i) => g.box("k" + e.id, x0 + (i + .5) * slot, y, slot - 10, rh - 16, { t: short(e.v), size: 18, c: hue(e.v), fill: "tint", on: st.hot === e.id, pop: st.hot === e.id, r: 8 }));
    }
    if (st.out) {
      const y = bottom - (st.out.f - .5) * rh, x = Math.min(x0 + w + 44, W - 32);
      g.box("k" + st.out.id, x, y, Math.min(slot - 10, 52), rh - 16, { t: short(st.out.v), size: 18, c: "red", fill: "solid", r: 8 });
      g.text("ot", x, y - rh / 2 - 6, ["trả về", "returned"], { size: 14, c: "red", bold: true });
    }
    g.text("leg", W / 2, bottom + 18, ["Số ở cuối mỗi tầng là số mới nhất của tầng đó", "The last item of a floor is its newest"], { size: 14 });
    g.text("floor", 0, end, "");
  },
};
