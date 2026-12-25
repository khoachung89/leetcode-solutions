const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 47, Permutations II. Equal numbers get the letters a and b, and any branch that would place b before a is cut from the decision tree, so no permutation appears twice. Viewers play, pause, step or scrub, switch language, change speed and try random numbers. It reads like a backtracking tree visualizer with duplicate pruning.",
  samples: {
    main: { name: ["Có hai số 1", "Two equal numbers"], input: [[1, 2, 1]] },
    same: { name: ["Ba số giống nhau", "Three equal numbers"], input: [[2, 2, 2]] },
    late: { name: ["Trùng số lớn", "The larger one repeats"], input: [[5, 3, 5]] },
  },
  random() {
    const v = () => Math.floor(Math.random() * 9) + 1, a = v(), out = Math.random() < .15 ? [a, a] : [a, a, v()];
    for (let i = out.length - 1; i; i--) { const j = Math.floor(Math.random() * (i + 1)); [out[i], out[j]] = [out[j], out[i]]; }
    return [out];
  },
  code: [
    ["nums.sort()  # số bằng nhau đứng cạnh nhau", "nums.sort()  # equal numbers become neighbours"],
    "def backtrack():",
    "    if len(path) == n:",
    "        result.append(path[:]); return",
    "    for i in range(n):",
    "        if used[i]: continue",
    "        if i > 0 and nums[i] == nums[i - 1] \\",
    "                 and not used[i - 1]:",
    ["            continue  # bản trước chưa dùng: bỏ qua", "            continue  # earlier copy unused: skip"],
    "        used[i] = True; path.append(nums[i])",
    "        backtrack()",
    "        path.pop(); used[i] = False",
  ],

  record([input]) {
    const n = input.length, order = input.map((_, k) => k).sort((a, b) => input[a] - input[b] || a - b), nums = order.map((k) => input[k]), show = (v) => String(v).replace("-", "−"), s = (x) => x === 1 ? "" : "s";
    // name[i]: the value, plus a letter when it has copies. order[i]: where card i stood before sorting.
    const name = nums.map((v, i) => { const c = nums.filter((w) => w === v).length; return show(v) + (c > 1 ? String.fromCharCode(97 + i - nums.indexOf(v)) : ""); });
    const steps = [], events = [], result = [], path = [], used = Array(n).fill(false);
    (function backtrack() {
      if (path.length === n) { result.push(path.map((i) => nums[i])); events.push(["keep"]); return; }
      for (let i = 0; i < n; i++) {
        if (used[i]) continue;
        if (i > 0 && nums[i] === nums[i - 1] && !used[i - 1]) { events.push(["skip", i]); continue; }
        used[i] = true; path.push(i); events.push(["put", i]);
        backtrack();
        path.pop(); used[i] = false; events.push(["undo", i]);
      }
    })();
    const total = result.length, num = (x, k) => x.toLocaleString(k ? "en" : "vi");
    let fact = 1;
    for (let k = 2; k <= n; k++) fact *= k;
    let ways = fact;
    for (const v of new Set(nums)) for (let k = 2; k <= nums.filter((w) => w === v).length; k++) ways /= k;
    if (ways !== total || new Set(result.map(String)).size !== total) throw new Error("wrong number of permutations");
    const extra = fact - total, pairAt = nums.findIndex((v, i) => i && v === nums[i - 1]), a = name[pairAt - 1], b = name[pairAt];

    let at = [], nodes = [""], cut = [], found = 0, sorted = false;
    const push = (part, title, text, more = {}) => steps.push({ part, title, text, path: [...at], nodes: [...nodes], cut: [...cut], sorted, tree: part > 1, names: part > 0, calc: part === 2 ? [{ c: "g2", t: [`đã tìm được <strong>${found}</strong> / ${num(total, 0)}`, `found <strong>${found}</strong> / ${num(total, 1)}`] }] : undefined, ...more });
    const list = (x) => `[${x.map(show).join(", ")}]`;

    push(0, ["Hoán vị, nhưng có số trùng", "Permutations, but with repeats"], [`Mảng có thể có <b>số bằng nhau</b>. Hãy liệt kê mọi cách xếp thứ tự <b>khác nhau</b>, mỗi cách đúng một lần.`, `The array may hold <b>equal numbers</b>. List every <b>different</b> order, each exactly once.`]);
    push(0, [`Ở đây có ${num(total, 0)} hoán vị`, `Here there ${total === 1 ? "is" : "are"} ${num(total, 1)} permutation${s(total)}`], extra ? [`Nếu ${n} số đều khác nhau thì có ${num(fact, 0)}. Vì có số trùng nên chỉ còn <b>${num(total, 0)}</b>.`, `${n} different numbers would give ${num(fact, 1)}. The repeats bring it down to <b>${num(total, 1)}</b>.`] : [`Mảng này không có số trùng, nên có đủ <b>${num(total, 0)}</b>.`, `This array has no repeats, so all <b>${num(total, 1)}</b> appear.`], { all: true });

    const full = [], dup = [], seen = new Set();
    if (n <= 3) (function walk(p) {
      full.push(p.join("-"));
      if (p.length === n) { const k = String(p.map((i) => nums[i])); if (seen.has(k)) dup.push(p.join("-")); seen.add(k); return; }
      for (let i = 0; i < n; i++) if (!p.includes(i)) walk([...p, i]);
    })([]);
    push(1, extra ? [`Chạy bài 46 như cũ: ${num(fact, 0)} kết quả`, `Problem 46 as it is: ${num(fact, 1)} results`] : ["Chạy bài 46 như cũ?", "Run problem 46 as it is?"], extra ? [`Gọi hai số ${show(nums[pairAt])} là ${a} và ${b}. Bài 46 coi chúng khác nhau, nên <b>${num(extra, 0)}</b> kết quả bị lặp (màu đỏ).`, `Call two of the ${show(nums[pairAt])}s ${a} and ${b}. Problem 46 treats them as different, so <b>${num(extra, 1)}</b> result${s(extra)} (red) repeat${extra === 1 ? "s" : ""}.`]
      : ["Ở đây thì đúng, vì không có số trùng. Nhưng với [1, 1, 2], nó liệt kê mỗi kết quả <b>hai lần</b>.", "It works here, with no repeats. But for [1, 1, 2] it would list each result <b>twice</b>."], { full, dup });
    push(1, ["Lọc trùng bằng tập hợp?", "Filter with a set?"], [`Được, nhưng vẫn phải <b>tạo ra hết rồi mới vứt</b>: ở đây tạo ${num(fact, 0)}, giữ ${num(total, 0)}. Với 8 số bằng nhau: tạo 40.320, giữ 1.`, `It works, but everything is <b>built first and thrown away later</b>: here build ${num(fact, 1)}, keep ${num(total, 1)}. For 8 equal numbers: build 40,320, keep 1.`], { full, dup, bin: true });

    sorted = true;
    push(2, ["Sắp xếp để số bằng nhau đứng cạnh nhau", "Sort so equal numbers are neighbours"], ["Khi đã sắp xếp, muốn biết một số có bản giống nó đứng trước không, chỉ cần nhìn <b>ô ngay bên trái</b>.", "Once sorted, to see whether a number has an earlier copy we only look at the <b>cell just to its left</b>."], { lines: [0] });
    push(2, ["Luật: bản trước phải vào trước", "Rule: the earlier copy goes first"], extra ? [`Đổi chỗ ${a} và ${b} không tạo ra gì mới. Vậy ta quy ước <b>${a} luôn đứng trước ${b}</b>: mỗi hoán vị chỉ còn một cách tạo ra.`, `Swapping ${a} and ${b} makes nothing new. So we agree that <b>${a} always comes before ${b}</b>: each permutation is then built in one way only.`]
      : ["Số bằng nhau phải vào theo thứ tự trong mảng. Ở đây không có số trùng nên luật này không bỏ gì cả.", "Equal numbers must go in by array order. There are none here, so the rule skips nothing."], { lines: [5, 6, 7, 8] });
    const put = (i) => { at.push(i); nodes.push(at.join("-")); };
    let told = 0;
    for (let k = 0; k < events.length;) {
      if (steps.length > 45) {
        while (k < events.length) { const [what, i] = events[k++]; if (what === "put") put(i); else if (what === "undo") at.pop(); else if (what === "keep") found++; }
        push(2, ["Tua nhanh", "Fast forward"], ["Phần còn lại lặp lại đúng các việc: đặt vào, bỏ qua bản trùng, ghi lại, lấy ra.", "The rest repeats the same moves: put in, skip a copy, keep, take out."], { lines: [4, 5, 6, 7, 8, 9, 10, 11] });
        break;
      }
      const [what, i] = events[k];
      if (what === "put") {
        const pos = at.length + 1, fresh = [i];
        put(i); k++;
        if (events[k][0] === "keep") {
          k++; found++;
          push(2, [`Được ${list(at.map((x) => nums[x]))}`, `Found ${list(at.map((x) => nums[x]))}`], [`${n === 1 ? "Đặt" : "Vị trí cuối chỉ còn"} ${name[i]}. path đã đủ ${n} số nên <b>chép lại</b> vào result.`, `${n === 1 ? `Put in ${name[i]}` : `Only ${name[i]} is left for the last spot`}. path is full, so <b>keep a copy</b> in result.`], { fresh, lines: [2, 3] });
        } else {
          const copy = i > 0 && nums[i] === nums[i - 1];
          push(2, [`Vị trí ${pos}: đặt ${name[i]}`, `Position ${pos}: put in ${name[i]}`], copy ? [`${name[i]} có bản trước là ${name[i - 1]}, và ${name[i - 1]} <b>đã nằm trong path</b>. Đúng thứ tự, nên được đặt.`, `${name[i]} has an earlier copy, ${name[i - 1]}, which is <b>already in path</b>. The order is right, so it may go in.`]
            : [`<b>${name[i]}</b> chưa dùng và không có bản nào đứng trước. Đặt vào rồi đi xuống một tầng.`, `<b>${name[i]}</b> is free and has no earlier copy. Put it in and go one level down.`], { fresh, lines: [4, 5, 6, 7, 9, 10] });
        }
      } else if (what === "skip") {
        const out = [];
        while (k < events.length && events[k][0] === "skip") { out.push(events[k][1]); cut.push([...at, events[k][1]].join("-")); k++; }
        const names = out.map((x) => name[x]).join(", "), pre = name[i - 1], pos = at.length + 1;
        push(2, [`Vị trí ${pos}: bỏ qua ${names}`, `Position ${pos}: skip ${names}`], told++ ? [`Bản trước (${out.map((x) => name[x - 1]).join(", ")}) chưa nằm trong path. Cắt ${out.length > 1 ? "các nhánh này" : "nhánh này"}, vì các kết quả đó đã có rồi.`, `${out.map((x) => name[x - 1]).join(", ")} ${out.length > 1 ? "are" : "is"} not in path yet. Cut ${out.length > 1 ? "these branches" : "this branch"}: the results are already there.`]
          : [`${pre} <b>chưa nằm trong path</b>, nên chưa tới lượt ${name[i]}. Nhánh này sẽ chỉ lặp lại nhánh ${pre} vừa làm: <b>cắt bỏ</b>.`, `${pre} is <b>not in path</b>, so it is not ${name[i]}'s turn. This branch would only repeat the ${pre} branch we just did: <b>cut it</b>.`], { skip: out, lines: [6, 7, 8] });
      } else {
        const out = [];
        while (k < events.length && events[k][0] === "undo") { out.push(events[k][1]); at.pop(); k++; }
        const names = out.map((x) => name[x]).join(", "), end = k === events.length;
        push(2, end ? ["Không còn gì để thử", "Nothing left to try"] : [`Quay lui: lấy ra ${names}`, `Step back: take out ${names}`], end ? ["Lấy hết các số ra. Vị trí 1 đã xét hết mọi số, nên hàm kết thúc.", "Take everything out. Every number has been considered for position 1, so the function ends."]
          : [`Lùi về <b>vị trí ${at.length + 1}</b> để xét số tiếp theo.`, `Go back up to <b>position ${at.length + 1}</b> to consider the next number.`], { gone: true, lines: [11] });
      }
    }
    push(3, [`Xong: ${num(total, 0)} hoán vị`, `Done: ${num(total, 1)} permutation${s(total)}`], extra ? ["Các nhánh ✗ bị cắt ngay từ gốc, nên <b>không có bản trùng nào được tạo ra</b>. Không cần tập hợp để lọc.", "The ✗ branches were cut at the top, so <b>no duplicate was ever built</b>. No set is needed to filter."] : ["Không có số trùng nên không nhánh nào bị cắt, giống hệt bài 46.", "With no repeats nothing was cut, exactly as in problem 46."], { done: true });
    push(3, ["Chi phí", "Cost"], ["Xấu nhất là khi mọi số khác nhau: <b>O(n · n!)</b>. Càng nhiều số trùng thì càng nhanh. Bộ nhớ thêm O(n), chưa kể kết quả.", "The worst case is all numbers different: <b>O(n · n!)</b>. More repeats mean less work. O(n) extra memory, besides the output."], { done: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Muốn tránh kết quả trùng khi có phần tử giống nhau: <b>sắp xếp, rồi bắt các bản giống nhau vào theo một thứ tự cố định</b>.", "To avoid duplicate results from equal items: <b>sort, then make equal copies go in by one fixed order</b>."], { done: true });
    return { nums, name, order, answer: result, steps };
  },

  draw(st, g, { nums, name, order, answer }) {
    const { W } = g, n = nums.length, phone = W < 500, side = W >= 900, show = (v) => String(v).replace("-", "−");
    const tw = side ? 660 : W - 4, tx = side ? W - tw - 20 : 2, c = phone ? 40 : 52, gap = c + (phone ? 6 : 16), leaves = [1, 1, 2, 6][n] || answer.length;
    const poolX = side ? 200 : W * .25, pathX = side ? 200 : W * .75, py = phone ? 54 : 62, qy = side ? 214 : py, hx = (k) => poolX + (k - (n - 1) / 2) * gap, sx = (k) => pathX + (k - (n - 1) / 2) * gap;
    g.text("pn", poolX, 14, st.sorted ? ["nums (đã sắp xếp)", "nums (sorted)"] : "nums", { size: 16, bold: true, c: "ink" });
    g.text("qn", pathX, qy - py + 14, "path", { size: 16, bold: true, c: "ink" });
    for (let k = 0; k < n; k++) {
      const used = st.path.includes(k);
      g.box("home" + k, hx(k), py, c, c, { dash: true, fill: "none", layer: 0 });
      g.box("slot" + k, sx(k), qy, c, c, { dash: true, fill: "none", layer: 0, c: "g0" });
      if (st.tree) g.text("use" + k, hx(k), py + c / 2 + 13, used ? ["đã lấy", "used"] : ["còn", "free"], { size: phone ? 13 : 15, c: used ? "g0" : "soft", bold: used });
      g.text("num" + k, sx(k), qy + c / 2 + 13, `${k + 1}`, { size: 14 });
    }
    nums.forEach((v, i) => {
      const p = st.path.indexOf(i), hot = st.fresh?.includes(i), skip = st.skip?.includes(i);
      g.box("card" + i, p < 0 ? hx(st.sorted ? i : order[i]) : sx(p), p < 0 ? py : qy, c - 6, c - 6, { t: st.names ? name[i] : show(v), size: phone ? 18 : 23, bold: true, c: hot || skip ? "red" : p < 0 ? "line" : "g0", fill: p < 0 && !skip ? "pane" : "tint", on: hot || skip, dash: skip, layer: 2 });
    });
    const top = side ? 24 : py + c / 2 + 44, lift = phone ? 64 : side ? 92 : 70, r = phone ? 30 : 38, lw = Math.min(110, tw / leaves - 5), lh = phone ? 28 : 34, mid = tx + tw / 2, under = top + 8 + n * lift + lh / 2 + 16;
    if (st.all) {
      g.text("allt", mid, top + 6, "result", { size: 16, bold: true, c: "ink" });
      const cols = Math.min(3, answer.length);
      answer.forEach((a, k) => g.box("r" + k, mid + (k % cols - (cols - 1) / 2) * (phone ? 100 : 140), top + 44 + Math.floor(k / cols) * 52, phone ? 86 : 118, 40, { t: a.map(show).join(" "), size: 20, c: "g2", fill: "tint" }));
    }
    // A node's share of the width is split evenly among the numbers still unused below it, so a cut branch leaves its gap.
    const spot = (ids) => { let a = 0, w = 1; const left = nums.map((_, k) => k); for (const i of ids) { w /= left.length; a += w * left.indexOf(i); left.splice(left.indexOf(i), 1); } return [tx + tw * (a + w / 2), top + 8 + ids.length * lift]; };
    const now = st.path.join("-"), run = st.part === 2;
    for (const key of st.tree ? st.nodes : st.full || []) {
      const ids = key ? key.split("-").map(Number) : [], [x, y] = spot(ids), on = run && key === now, along = run && (!key || now === key || now.startsWith(key + "-")), last = ids.length === n, twin = st.dup?.includes(key);
      if (key) {
        const [a, b] = spot(ids.slice(0, -1));
        g.line("e" + key, a, b, x, y, { c: along ? "g0" : "line", w: along ? 4 : 2 });
      }
      if (last) g.box("n" + key, x, y, lw, lh, { t: ids.map((i) => st.full ? name[i] : show(nums[i])).join(" "), size: phone ? st.full ? 13 : 15 : 18, c: on || twin ? "red" : "g2", fill: twin && st.bin ? "pane" : "tint", ink: twin && st.bin ? "soft" : undefined, on, bold: on, dash: twin });
      else g.box("n" + key, x, y, key ? r : phone ? 60 : 76, r, { t: key ? name[ids.at(-1)] : ["bắt đầu", "start"], size: key ? phone ? 15 : 18 : 14, r: r / 2, c: on ? "red" : along ? "g0" : "line", fill: along || on ? "tint" : "pane", on: on || along });
    }
    if (st.full && n <= 3) g.text("dn", mid, under, st.dup.length ? ["khung đứt màu đỏ: kết quả đã có rồi", "dashed red: this result was already there"] : ["không có kết quả trùng", "no repeated result"], { size: phone ? 14 : 16, c: st.dup.length ? "red" : "soft" });
    if (st.tree) {
      for (const key of st.cut) {
        const ids = key.split("-").map(Number), [x, y] = spot(ids), [a, b] = spot(ids.slice(0, -1)), hot = st.skip && key === [...st.path, ids.at(-1)].join("-");
        g.line("e" + key, a, b, x, y, { c: hot ? "red" : "line", w: 2, dash: true });
        g.box("n" + key, x, y, r, r, { t: name[ids.at(-1)], size: phone ? 15 : 18, r: r / 2, c: "red", dash: true, fill: "pane", ink: "soft", on: hot });
        g.text("x" + key, x, y + r / 2 + 13, ["✗ cắt", "✗ cut"], { size: 14, c: "red", bold: true });
      }
      if (st.done) g.text("dn", mid, under, [`${answer.length} lá = ${answer.length} hoán vị khác nhau`, answer.length === 1 ? "1 leaf = 1 permutation" : `${answer.length} leaves = ${answer.length} different permutations`], { size: 16, c: "g2", bold: true });
    }
    g.text("floor", 0, under, "");
  },
};
