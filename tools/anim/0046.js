const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 46, Permutations. Number cards move into the path one position at a time and move back out, while the decision tree grows a leaf for every permutation found. Viewers play, pause, step or scrub, switch language, change speed and try random numbers. It reads like a backtracking tree visualizer.",
  samples: {
    main: { name: ["Ba số", "Three numbers"], input: [[1, 2, 3]] },
    two: { name: ["Hai số", "Two numbers"], input: [[5, -5]] },
    one: { name: ["Một số", "One number"], input: [[7]] },
  },
  random() {
    const pool = [...Array(10).keys()], n = Math.random() < .25 ? 2 : 3;
    return [Array.from({ length: n }, () => pool.splice(Math.floor(Math.random() * pool.length), 1)[0])];
  },
  code: [
    "result, path = [], []",
    "used = [False] * n",
    "def backtrack():",
    "    if len(path) == n:",
    ["        result.append(path[:])  # chép lại", "        result.append(path[:])  # keep a copy"],
    "        return",
    "    for i in range(n):",
    "        if used[i]: continue",
    "        used[i] = True; path.append(nums[i])",
    "        backtrack()",
    ["        path.pop(); used[i] = False  # quay lui", "        path.pop(); used[i] = False  # step back"],
  ],

  record([nums]) {
    const n = nums.length, steps = [], events = [], result = [], show = (v) => String(v).replace("-", "−"), s = (x) => x === 1 ? "" : "s";
    // The real algorithm, noting each move.
    const path = [], used = Array(n).fill(false);
    (function backtrack() {
      if (path.length === n) { result.push(path.map((i) => nums[i])); events.push(["keep"]); return; }
      for (let i = 0; i < n; i++) {
        if (used[i]) continue;
        used[i] = true; path.push(i); events.push(["put", i]);
        backtrack();
        path.pop(); used[i] = false; events.push(["undo", i]);
      }
    })();
    const total = result.length, num = (x, k) => x.toLocaleString(k ? "en" : "vi");
    let at = [], nodes = [""], found = 0;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, path: [...at], nodes: [...nodes], found, tree: part > 1, calc: part === 2 ? [{ c: "g2", t: [`đã tìm được <strong>${found}</strong> / ${num(total, 0)}`, `found <strong>${found}</strong> / ${num(total, 1)}`] }] : undefined, ...extra });
    const list = (a) => `[${a.map(show).join(", ")}]`;

    push(0, ["Xếp các số theo mọi thứ tự", "Every possible order"], [n === 1 ? "Chỉ có một số, nhưng vẫn phải trả về danh sách các <b>hoán vị</b> của nó." : `Cho ${n} số khác nhau. Hãy liệt kê <b>mọi cách xếp thứ tự</b> của chúng, tức là mọi hoán vị.`, n === 1 ? "There is a single number, and we still return the list of its <b>permutations</b>." : `Given ${n} different numbers, list <b>every way to order them</b>. Each order is a permutation.`]);
    push(0, [`Ở đây có ${num(total, 0)} hoán vị`, `Here there ${total === 1 ? "is" : "are"} ${num(total, 1)} permutation${s(total)}`], n === 1 ? ["Chỉ có <b>một</b> cách xếp.", "There is just <b>one</b> order."] : [`${n} cách chọn số đầu, rồi còn ${n - 1} cách cho số sau${n > 2 ? ", cứ thế ít dần" : ""}: <b>${Array.from({ length: n }, (_, k) => n - k).join(" × ")} = ${num(total, 0)}</b>.`, `${n} choices for the first spot, ${n - 1} for the next${n > 2 ? ", and so on down" : ""}: <b>${Array.from({ length: n }, (_, k) => n - k).join(" × ")} = ${num(total, 1)}</b>.`], { all: true });

    push(1, ["Lồng n vòng for?", "Nest n loops?"], ["Mỗi vị trí một vòng for. Nhưng <b>n chỉ biết khi chạy</b>, ta không viết trước được số vòng lồng nhau.", "One loop per position. But <b>n is known only at run time</b>, so we cannot write the right number of loops in advance."], { loops: true });
    const tuples = n ** n;
    push(1, n > 1 ? ["Và phần lớn bị bỏ đi", "And most of it is thrown away"] : ["Và rất phí khi n lớn", "And wasteful for larger n"], [`Các vòng for tạo <b>${n}${n > 1 ? " mũ " + n : ""} = ${num(tuples, 0)}</b> dãy, chỉ <b>${num(total, 0)}</b> dãy không dùng lại số nào. Với n = 8: 16.777.216 dãy, chỉ 40.320 dãy đúng.`, `The loops build <b>${n}${n > 1 ? " to the power " + n : ""} = ${num(tuples, 1)}</b> list${s(tuples)}, and only <b>${num(total, 1)}</b> use${total === 1 ? "s" : ""} no number twice. For n = 8: 16,777,216 lists, only 40,320 good.`], { tuples: true });

    push(2, ["Điền từng vị trí một", "Fill one position at a time"], ["Chọn một số <b>chưa dùng</b> cho vị trí này, rồi giao các vị trí sau cho chính hàm đó. Xong thì <b>lấy số ra</b> để thử số khác.", "Choose an <b>unused</b> number for this position and let the same function fill the rest. Then <b>take it back out</b> and try another."], { lines: [0, 1, 2] });
    const put = (i) => { at.push(i); nodes.push(at.join("-")); };
    let told = false;
    for (let k = 0; k < events.length;) {
      if (steps.length > 45) {
        while (k < events.length) { const [what, i] = events[k++]; if (what === "put") put(i); else if (what === "undo") at.pop(); else found++; }
        push(2, ["Tua nhanh", "Fast forward"], ["Phần còn lại lặp lại đúng ba việc: đặt vào, ghi lại, lấy ra.", "The rest repeats the same three moves: put in, keep, take out."], { lines: [6, 7, 8, 9, 10] });
        break;
      }
      const [what, i] = events[k];
      if (what === "put") {
        const pos = at.length + 1, fresh = [i];
        put(i); k++;
        // Once the idea is clear, the last number (there is no choice left) goes in together with the one before it.
        if (pos === n - 1 && at[0] !== 0 && events[k][0] === "put") { fresh.push(events[k][1]); put(events[k][1]); k++; }
        const names = fresh.map((x) => show(nums[x]));
        if (events[k][0] === "keep") {
          k++; found++;
          push(2, [`Được ${list(at.map((x) => nums[x]))}`, `Found ${list(at.map((x) => nums[x]))}`], fresh.length > 1 ? [`Đặt ${names[0]}, rồi vị trí cuối chỉ còn ${names[1]}. path đã đủ ${n} số: <b>chép lại</b> vào result.`, `Put in ${names[0]}, and only ${names[1]} is left for the last spot. path is full: <b>keep a copy</b> in result.`]
            : [`${n === 1 ? "Đặt" : "Vị trí cuối chỉ còn"} ${names[0]}. path đã đủ ${n} số nên <b>chép lại</b> vào result.${found === 1 && n > 1 ? " Phải chép, vì path sẽ còn thay đổi." : ""}`, `${n === 1 ? `Put in ${names[0]}` : `Only ${names[0]} is left for the last spot`}. path is full, so <b>keep a copy</b> in result.${found === 1 && n > 1 ? " A copy, because path will change." : ""}`], { fresh, lines: [3, 4, 5, 8] });
        } else {
          const skipped = at.slice(0, -1).filter((x) => x < i);
          push(2, [`Vị trí ${pos}: đặt ${names[0]}`, `Position ${pos}: put in ${names[0]}`], skipped.length ? [`${skipped.map((x) => show(nums[x])).join(", ")} đã dùng nên bỏ qua. <b>${names[0]}</b> còn trống, đặt vào và đi xuống một tầng.`, `${skipped.map((x) => show(nums[x])).join(", ")} ${skipped.length > 1 ? "are" : "is"} used, so skip. <b>${names[0]}</b> is free: put it in and go one level down.`]
            : [`<b>${names[0]}</b> chưa dùng. Đánh dấu đã dùng, đặt vào path, rồi đi xuống một tầng của cây.`, `<b>${names[0]}</b> is free. Mark it used, put it in path and go one level down the tree.`], { fresh, lines: [6, 7, 8, 9] });
        }
      } else {
        const out = [];
        while (k < events.length && events[k][0] === "undo") { out.push(events[k][1]); at.pop(); k++; }
        const names = out.map((x) => show(nums[x])).join(", "), end = k === events.length;
        push(2, end ? ["Không còn gì để thử", "Nothing left to try"] : [`Quay lui: lấy ra ${names}`, `Step back: take out ${names}`], end ? [`Lấy hết các số ra. Ở vị trí 1, ${n === 1 ? "số duy nhất đã được thử" : "mọi số đều đã được thử"}, nên hàm kết thúc.`, `Take everything out. ${n === 1 ? "The only number has" : "Every number has"} been tried in position 1, so the function ends.`]
          : told ? [`Lùi tới chỗ còn số chưa thử: vị trí ${at.length + 1}.`, `Go back up to where a number is still untried: position ${at.length + 1}.`]
          : [`Nhánh này đã xong. Lùi lên tới <b>vị trí ${at.length + 1}</b>, nơi còn số khác chưa thử. Các số lấy ra lại dùng được.`, `This branch is finished. Go up to <b>position ${at.length + 1}</b>, where another number is still untried. The numbers taken out are free again.`], { gone: true, lines: [10] });
        told = true;
      }
    }
    push(3, [`Xong: ${num(total, 0)} hoán vị`, `Done: ${num(total, 1)} permutation${s(total)}`], ["Mỗi <b>lá</b> của cây là một hoán vị. Hai nhánh khác nhau ở ít nhất một lần chọn nên không bao giờ trùng.", "Each <b>leaf</b> of the tree is one permutation. Two branches differ in at least one choice, so nothing repeats."], { done: true });
    push(3, ["Chi phí", "Cost"], ["Có n! hoán vị, chép mỗi cái mất O(n): thời gian <b>O(n · n!)</b>. path, used và đệ quy tốn O(n) bộ nhớ, chưa kể kết quả.", "There are n! permutations and copying each takes O(n): <b>O(n · n!)</b> time. path, used and the recursion take O(n) memory, besides the output."], { done: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Khuôn mẫu quay lui: <b>chọn, đi sâu, bỏ chọn</b>. Bỏ chọn phải trả lại đúng trạng thái cũ: cả path lẫn used.", "The backtracking pattern: <b>choose, explore, undo</b>. Undo must restore the old state exactly: both path and used."], { done: true });
    return { nums, answer: result, steps };
  },

  draw(st, g, { nums, answer }) {
    const { W } = g, n = nums.length, phone = W < 500, side = W >= 900, show = (v) => String(v).replace("-", "−");
    const tw = side ? 660 : W - 4, tx = side ? W - tw - 20 : 2, c = phone ? 40 : 52, gap = c + (phone ? 6 : 16), leaves = [1, 1, 2, 6][n] || answer.length;
    const poolX = side ? 200 : W * .25, pathX = side ? 200 : W * .75, py = phone ? 54 : 62, qy = side ? 214 : py, hx = (k) => poolX + (k - (n - 1) / 2) * gap, sx = (k) => pathX + (k - (n - 1) / 2) * gap;
    g.text("pn", poolX, 14, "nums", { size: 16, bold: true, c: "ink" });
    g.text("qn", pathX, qy - py + 14, "path", { size: 16, bold: true, c: "ink" });
    for (let k = 0; k < n; k++) {
      const used = st.path.includes(k);
      g.box("home" + k, hx(k), py, c, c, { dash: true, fill: "none", layer: 0 });
      g.box("slot" + k, sx(k), qy, c, c, { dash: true, fill: "none", layer: 0, c: "g0" });
      if (st.tree) g.text("use" + k, hx(k), py + c / 2 + 13, used ? ["đã lấy", "used"] : ["còn", "free"], { size: phone ? 13 : 15, c: used ? "g0" : "soft", bold: used });
      g.text("num" + k, sx(k), qy + c / 2 + 13, `${k + 1}`, { size: 14 });
    }
    nums.forEach((v, i) => {
      const p = st.path.indexOf(i), hot = st.fresh?.includes(i);
      g.box("card" + i, p < 0 ? hx(i) : sx(p), p < 0 ? py : qy, c - 6, c - 6, { t: show(v), size: phone ? 19 : 23, bold: true, c: hot ? "red" : p < 0 ? "line" : "g0", fill: p < 0 ? "pane" : "tint", on: hot, layer: 2 });
    });
    const top = side ? 24 : py + c / 2 + 44, lift = phone ? 64 : side ? 92 : 70, r = phone ? 30 : 38, lw = Math.min(110, tw / leaves - 5), lh = phone ? 28 : 34, mid = tx + tw / 2;
    const leaf = (key, x, y, vals, o) => g.box(key, x, y, lw, lh, { t: vals.map(show).join(" "), size: phone ? 15 : 18, ...o });
    if (st.all) {
      g.text("allt", mid, top + 6, "result", { size: 16, bold: true, c: "ink" });
      answer.forEach((a, k) => { const cols = Math.min(3, leaves), row = Math.floor(k / cols), many = Math.min(cols, leaves); g.box("r" + k, mid + (k % cols - (many - 1) / 2) * (phone ? 100 : 140), top + 44 + row * 52, phone ? 86 : 118, 40, { t: a.map(show).join(" "), size: 20, c: "g2", fill: "tint" }); });
    }
    if (st.loops) for (let k = 0; k < 4; k++) {
      const x = mid - (phone ? 120 : 160) + k * 22, y = top + 14 + k * 36;
      g.text("lp" + k, x, y, k < 3 ? [`for ở vị trí ${k + 1}:`, `for position ${k + 1}:`] : ["… bao nhiêu vòng nữa?", "… how many more?"], { a: "start", size: phone ? 16 : 19, c: k < 3 ? "ink" : "red", bold: k === 3 });
      if (k) g.line("ll" + k, x - 12, y - 24, x - 12, y + 6, { c: "line" });
    }
    if (st.tuples && n <= 3) {
      const cols = n === 3 ? 9 : n === 2 ? 2 : 1, tpitch = Math.min(n === 3 ? 70 : 100, tw / cols);
      for (let q = 0; q < n ** n; q++) {
        const ix = Array.from({ length: n }, (_, k) => Math.floor(q / n ** (n - 1 - k)) % n), ok = new Set(ix).size === n;
        g.box("tp" + q, mid + (q % cols - (cols - 1) / 2) * tpitch, top + 12 + Math.floor(q / cols) * 38, tpitch - 4, 30, { t: ix.map((i) => show(nums[i])).join(n === 3 && phone ? "" : " "), size: phone && n === 3 ? 14 : 17, c: ok ? "g2" : "line", fill: ok ? "tint" : "none", on: ok, bold: ok, ink: ok ? "ink" : "soft" });
      }
      g.text("tpt", mid, top + 12 + Math.ceil(n ** n / cols) * 38, ["Khung xanh dày: dùng được. Còn lại: số bị lặp", "Thick green: usable. The others repeat a number"], { size: phone ? 14 : 16 });
    }
    if (st.tree) {
      // A node's share of the width is split evenly among the numbers still unused below it.
      const spot = (ids) => { let a = 0, w = 1; const left = nums.map((_, k) => k); for (const i of ids) { w /= left.length; a += w * left.indexOf(i); left.splice(left.indexOf(i), 1); } return [tx + tw * (a + w / 2), top + 8 + ids.length * lift]; };
      const now = st.path.join("-");
      for (const key of st.nodes) {
        const ids = key ? key.split("-").map(Number) : [], [x, y] = spot(ids), on = key === now && st.part === 2, along = st.part === 2 && (!key || now === key || now.startsWith(key + "-")), last = ids.length === n;
        if (key) {
          const [a, b] = spot(ids.slice(0, -1));
          g.line("e" + key, a, b, x, y, { c: along ? "g0" : "line", w: along ? 4 : 2 });
        }
        if (last) leaf("n" + key, x, y, ids.map((i) => nums[i]), { c: on ? "red" : "g2", fill: "tint", on, bold: on });
        else g.box("n" + key, x, y, key ? r : phone ? 60 : 76, r, { t: key ? show(nums[ids.at(-1)]) : ["bắt đầu", "start"], size: key ? phone ? 16 : 19 : 14, r: r / 2, c: on ? "red" : along ? "g0" : "line", fill: along || on ? "tint" : "pane", on: on || along });
      }
      if (st.done) g.text("dn", mid, top + 8 + n * lift + lh / 2 + 16, [`${answer.length} lá = ${answer.length} hoán vị`, answer.length === 1 ? "1 leaf = 1 permutation" : `${answer.length} leaves = ${answer.length} permutations`], { size: 16, c: "g2", bold: true });
    }
    g.text("floor", 0, top + 8 + n * lift + lh / 2 + 16, "");
  },
};
