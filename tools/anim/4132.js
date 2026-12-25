const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4132, Valid Prefix Sum Rearrangement. Blocks laid end to end must never have a joint exactly at the mark k. Sort them, and since the running sum only rises there is at most one bad joint to repair with a single swap or shift. Viewers play, pause, step or scrub, switch language, change speed and try random blocks.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 2, 5, 1, 3], 6] },
    ex1: { name: ["Đuôi bằng nhau", "Equal tail"], input: [[3, 1, 3, 3], 7] },
    ex2: { name: ["Không thể", "Impossible"], input: [[2, 2, 2], 4] },
  },
  expected: () => undefined,
  raw: (x) => x,
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const a = arr(r(2, 6), () => r(1, 5)), t = a.reduce((x, y) => x + y, 0); return [a, r(1, t + 1)];
  },
  code: [
    ["a = sắp nums tăng dần", "a = nums sorted ascending"],
    ["tìm i mà a[0] + … + a[i] = k; không có thì return a", "find i with a[0] + … + a[i] = k; if none, return a"],
    ["nếu i là ô cuối: return []        # tổng luôn là k", "if i is the last cell: return []   # the total is always k"],
    ["nếu a[cuối] > a[i]: đổi chỗ hai số, return a", "if a[last] > a[i]: swap the two, return a"],
    ["nếu a[0] = a[i]: return []         # mọi số bằng nhau", "if a[0] = a[i]: return []          # all numbers are equal"],
    ["đưa a[0] xuống cuối, return a", "move a[0] to the end, return a"],
  ],

  record([N, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = N.length, a = [...N].sort((x, y) => x - y), pre = (b) => { let s = 0; return b.map((v) => (s += v)); }, i = pre(a).indexOf(k), kind = i < 0 ? 0 : i === n - 1 ? 1 : a[n - 1] !== a[i] ? 2 : a[0] === a[i] ? 3 : 4;
    let answer = [...a]; if (kind === 1 || kind === 3) answer = []; else if (kind === 2) { answer[i] = a[n - 1]; answer[n - 1] = a[i]; } else if (kind === 4) answer = [...a.slice(1), a[0]];
    if (answer.length && pre(answer).includes(k)) throw new Error("a prefix sum still equals k");
    const bad = pre(N).indexOf(k), W1 = answer.length ? [`Được, ví dụ: <b>${n > 12 ? "…" : answer.join(", ")}</b>.`, `Yes, for example <b>${n > 12 ? "…" : answer.join(", ")}</b>.`] : ["<b>Không có cách nào</b>, trả về mảng rỗng.", "<b>There is no way</b>, so return an empty array."];
    push(0, ["Đừng để tổng dừng đúng ở k", "Never land exactly on k"], [`Xếp các số thành một hàng khối. Mỗi mối nối là một tổng cộng dồn. Không mối nối nào được nằm <b>đúng ở vạch ${num(k)}</b>.`, `Lay the numbers out as a row of blocks. Each joint is a running sum. No joint may sit <b>exactly at the mark ${numE(k)}</b>.`], { b: N });
    push(0, ["Có xếp được không?", "Can it be done?"], W1, { b: answer.length ? answer : a });
    push(1, ["Giữ nguyên thứ tự ban đầu?", "Keep the given order?"], bad >= 0 ? [`${N.slice(0, 12).join(", ")}: có mối nối đúng ở ${num(k)}. <b>Hỏng</b>.`, `${N.slice(0, 12).join(", ")}: a joint falls exactly on ${numE(k)}. <b>Bad</b>.`] : ["Lần này may mắn không chạm vạch, nhưng <b>không phải lúc nào cũng vậy</b>.", "Lucky this time, no joint hits the mark, but <b>that is not always so</b>."], { b: N });
    push(1, ["Thử mọi thứ tự?", "Try every order?"], ["Chỉ 20 số đã có hơn <b>2 tỉ tỉ</b> thứ tự.", "Just 20 numbers have more than <b>2 quintillion</b> orders."], { b: N });
    push(2, ["Tổng chỉ tăng, nên chạm nhiều nhất một lần", "The sum only rises: at most one hit"], ["Mọi số đều dương, nên vạch k bị chạm <b>nhiều nhất một lần</b>. Cứ xếp một thứ tự dễ nhìn rồi <b>vá đúng một chỗ</b>.", "All numbers are positive, so the mark k is hit <b>at most once</b>. Lay out an easy order and <b>repair one spot</b>."], { b: N });
    push(2, ["Sắp tăng dần", "Sort ascending"], i < 0 ? [`Các tổng: ${n > 12 ? "…" : pre(a).join(", ")}. Không tổng nào bằng ${num(k)}, xong luôn!`, `The sums: ${n > 12 ? "…" : pre(a).join(", ")}. None equals ${numE(k)}, so we are done!`] : [`Các tổng: ${n > 12 ? "…" : pre(a).join(", ")}. Tổng thứ ${i + 1} đúng bằng ${num(k)}: <b>phải vá</b>.`, `The sums: ${n > 12 ? "…" : pre(a).join(", ")}. Sum number ${i + 1} equals ${numE(k)}: <b>repair it</b>.`], { b: a, lines: [0, 1] });
    if (kind === 1) push(2, ["Chạm ở mối cuối cùng", "The hit is at the very end"], [`Cả dãy cộng lại đúng bằng ${num(k)}. Xếp kiểu gì cũng <b>kết thúc ở đó</b>.`, `The whole array adds up to ${numE(k)}. Every order <b>ends there</b>.`], { b: a, lines: [2] });
    if (kind === 2) push(2, [`Đổi khối ${a[i]} với khối lớn nhất ${a[n - 1]}`, `Swap block ${a[i]} with the largest, ${a[n - 1]}`], [`Khối lớn hơn làm tổng <b>nhảy qua</b> vạch ${num(k)}. Từ đó tổng chỉ tăng, không bao giờ quay lại.`, `The larger block makes the sum <b>jump over</b> the mark ${numE(k)}. From there it only rises and never comes back.`], { b: answer, hot: [i, n - 1], lines: [3] });
    if (kind === 3) push(2, ["Mọi khối bằng nhau", "All blocks are equal"], [`Đổi chỗ các khối giống hệt nhau chẳng thay đổi gì. Vạch ${num(k)} <b>luôn bị chạm</b>.`, `Reordering identical blocks changes nothing. The mark ${numE(k)} is <b>always hit</b>.`], { b: a, lines: [4] });
    if (kind === 4) push(2, [`Đuôi toàn khối ${a[i]}: đưa ${a[0]} xuống cuối`, `The tail is all ${a[i]}s: move ${a[0]} to the end`], [`Không có khối nào lớn hơn để đổi. Bỏ khối nhỏ nhất ${a[0]} ra khỏi đầu thì mọi mối nối quanh vạch <b>lệch đi ${a[0]}</b>, không chạm nữa.`, `No larger block is left to swap in. Taking the smallest block ${a[0]} off the front <b>shifts every joint near the mark by ${a[0]}</b>, so none hits it.`], { b: answer, hot: [n - 1], lines: [5] });
    end(W1, ["Sắp xếp là phần tốn nhất: <b>O(n log n)</b>. Phần tìm và vá chỉ một lượt đi qua.", "Sorting costs the most: <b>O(n log n)</b>. Finding and repairing is a single pass."], ["Cần xây một đáp án? Hãy bắt đầu từ thứ tự <b>gần đúng</b> và chứng minh rằng chỉ có <b>một chỗ phải vá</b>.", "Asked to build an answer? Start from an <b>almost right</b> order and show there is only <b>one spot to repair</b>."], { b: answer.length ? answer : a, lines: kind ? [[], [2], [3], [4], [5]][kind] : [1] });
    return { answer, steps, k, tot: pre(a)[n - 1] };
  },

  draw(st, g, { answer, k, tot }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const u = (W - 24) / Math.max(tot, k), wide = Math.min(u, 46), x0 = (W - Math.max(tot, k) * wide) / 2, X = (v) => x0 + v * wide; let s = 0; const seen = {}, top = 62, h = 52, sums = [];
    st.b.forEach((v, j) => { seen[v] = (seen[v] || 0) + 1; g.box("b" + v + "_" + seen[v], X(s + v / 2), top + h / 2, v * wide - 3, h, { t: v, size: 18, bold: true, r: 6, ...look("g" + v % 5 + (st.hot && st.hot.includes(j) ? "!" : "")) }); s += v; sums.push(s); });
    const hit = sums.includes(k); g.line("k", X(k), top - 14, X(k), top + h + 14, { c: hit ? "red" : "g2", w: 4, layer: 2 }); g.text("kt", Math.max(50, Math.min(W - 50, X(k))), top - 26, [`vạch k = ${k}`, `mark k = ${k}`], { size: 15, bold: true, c: hit ? "red" : "g2" });
    if (wide * Math.min(...st.b) > 12) sums.forEach((v, j) => g.text("s" + j, X(v), top + h + 25, v, { size: 14, bold: v === k, c: v === k ? "red" : "soft" }));
    y = top + h + 40; note("sc", ["số bên dưới: tổng cộng dồn ở mỗi mối nối", "numbers below: the running sum at each joint"]);
    chips("v", [hit ? ["có mối nối chạm vạch", "a joint hits the mark"] : ["không mối nối nào chạm vạch", "no joint hits the mark"]], () => (hit ? "red" : "g2"));
    if (st.done) ans(answer.length ? answer.join(", ") : ["mảng rỗng", "empty array"]);
    g.text("floor", 0, y, "");
  },
};
