const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1773, Count Items Matching a Rule. The rule key only picks a column. Turn it into a column number once, then compare that one column in every item. Viewers play, pause, step or scrub, switch language, change speed and try random lists of 3 to 6 items.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[["fruit", "orange", "kumquat"], ["phone", "orange", "pixel"], ["fruit", "yellow", "banana"], ["drink", "white", "orange"], ["pen", "orange", "bic"]], "color", "orange"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[["phone", "blue", "pixel"], ["computer", "silver", "phone"], ["phone", "gold", "iphone"]], "type", "phone"] },
    ex1: { name: ["Không món nào khớp", "No item matches"], input: [[["tv", "red", "sony"], ["tv", "red", "lg"], ["phone", "black", "sony"]], "type", "radio"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const P = [["fruit", "phone", "pen", "lamp"], ["orange", "red", "gold", "white"], ["orange", "pixel", "bic", "phone", "rose"]], items = arr(r(3, 6), () => P.map((l) => l[r(0, l.length - 1)])), k = r(0, 2); return [items, ["type", "color", "name"][k], P[k][r(0, P[k].length - 1)]];
  },
  code: [
    "col = {\"type\": 0, \"color\": 1, \"name\": 2}[ruleKey]",
    "count = 0",
    "for item in items:",
    "    if item[col] == ruleValue:",
    "        count += 1",
    "return count",
  ],

  record([items, key, val]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const col = key === "type" ? 0 : key === "color" ? 1 : 2, n = items.length, answer = items.filter((x) => x[col] === val).length, loose = items.filter((x) => x.includes(val)).length;
    let plain = 0; for (const [t, c, m] of items) { if (key === "type" && t === val) plain++; if (key === "color" && c === val) plain++; if (key === "name" && m === val) plain++; }
    if (plain !== answer) throw new Error("count differs");
    const V = { type: "loại", color: "màu", name: "tên" }[key], ks = ["type", "color", "name"][col];
    push(0, [`Bao nhiêu món có ${V} là "${val}"?`, `How many items have the ${ks} "${val}"?`], ["Mỗi hàng là một món đồ: <b>loại, màu, tên</b>. Quy tắc nêu một cột và một giá trị.", "Each row is an item: <b>type, color, name</b>. The rule gives one column and one value."]);
    push(0, [`Đáp án: ${num(answer)} món`, `The answer: ${numE(answer)} item${es(answer)}`], [answer ? `Các ô màu xanh ngọc là chỗ khớp ở cột ${V}.` : `Không ô nào ở cột ${V} ghi "${val}".`, answer ? `The teal cells are the matches in the ${ks} column.` : `No cell in the ${ks} column says "${val}".`], { col: 1, k: n });
    push(1, [`Thấy "${val}" ở đâu cũng đếm?`, `Count "${val}" wherever it shows up?`], loose > answer ? [`Được <b>${num(loose)}</b>, thừa ${num(loose - answer)}: chữ "${val}" màu đỏ nằm ở <b>cột khác</b>, không phải ${V}.`, `That gives <b>${numE(loose)}</b>, ${numE(loose - answer)} too many: a red "${val}" is in <b>another column</b>, not the ${ks}.`] : ["Ở ví dụ này không sai, nhưng một chữ có thể vừa là tên vừa là màu, như \"orange\". Phải nhìn <b>đúng cột</b>.", "It does no harm here, but one word can be both a name and a color, like \"orange\". Look at <b>the right column</b>."], { any: 1 });
    push(1, ["Khóa chỉ để chọn cột", "The key only picks a column"], ["Không cần ba nhánh <b>if</b> lặp lại cho từng món. Đổi khóa ra <b>số cột</b> một lần, trước vòng lặp.", "No need for three <b>if</b> branches repeated for every item. Turn the key into a <b>column number</b> once, before the loop."], { col: 1 });
    push(2, [`"${key}" là cột ${col}`, `"${key}" is column ${col}`], ["Từ giờ chỉ đọc cột này. Bộ đếm bắt đầu từ 0.", "From now on read only this column. The counter starts at 0."], { col: 1, k: 0, cnt: 0, lines: [0, 1] });
    let cnt = 0;
    items.forEach((x, i) => { const ok = x[col] === val; if (ok) cnt++; push(2, ok ? [`"${x[col]}" khớp: đếm ${cnt}`, `"${x[col]}" matches: count ${cnt}`] : [`"${x[col]}" không khớp`, `"${x[col]}" does not match`], ok ? [`Món thứ ${i + 1} thỏa quy tắc.`, `Item ${i + 1} fits the rule.`] : x.includes(val) ? [`Món này có chữ "${val}", nhưng ở cột khác nên <b>không tính</b>.`, `This item does say "${val}", but in another column, so it <b>does not count</b>.`] : [`Cần "${val}". Bộ đếm giữ ở ${cnt}.`, `We need "${val}". The counter stays at ${cnt}.`], { col: 1, k: i + 1, i, cnt, lines: ok ? [2, 3, 4] : [2, 3] }); });
    end([`<b>${num(answer)}</b> trong ${num(n)} món thỏa quy tắc.`, `<b>${numE(answer)}</b> of ${numE(n)} item${es(n)} fit${answer === 1 ? "s" : ""} the rule.`], ["Mỗi món một phép so sánh: <b>O(n)</b>.", "One comparison per item: <b>O(n)</b>."], ["Các nhánh <b>if</b> chỉ khác nhau ở dữ liệu? Thay chúng bằng một <b>bảng tra</b>, và tra một lần ngoài vòng lặp.", "Do the <b>if</b> branches differ only in data? Replace them with a <b>lookup table</b>, and look up once outside the loop."], { col: 1, k: n, cnt: answer, lines: [5] });
    return { answer, steps, items, key, val, col };
  },

  draw(st, g, { items, key, val, col, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    note("rule", [`cần: ${key} = "${val}"`, `wanted: ${key} = "${val}"`], { size: 15.5, bold: true, c: "g1" });
    y += 6;
    const T = table("t", items, (v, i, j) => { const hit = v === val; if (st.any) return hit ? (j === col ? "g2" : "red#") : "line"; if (!st.col) return "g0"; if (j !== col) return "line-"; if (i >= (st.k ?? 0)) return "g0"; const ok = hit ? "g2#" : "line"; return i === st.i ? (hit ? "g2#!" : "red!") : ok; }, { top: ["type", "color", "name"], max: 118, h: 36, size: 15 });
    y += 4;
    note("cnt", st.cnt === undefined ? [" ", " "] : [`đếm được: ${st.cnt}`, `count: ${st.cnt}`], { size: 15.5, bold: true, c: "g2" });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
