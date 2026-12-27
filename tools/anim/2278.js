const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2278, Percentage of Letter in String. Count how often the letter occurs, multiply by 100 first, and only then divide by the length, rounding down. Viewers play, pause, step or scrub, switch language, change speed and try random words of 4 to 9 letters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["success", "s"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["foobar", "o"] },
    ex1: { name: ["Không có lần nào", "It never occurs"], input: ["jjjj", "k"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 9), () => "abc"[r(0, 2)]).join(""), "abc"[r(0, 2)]];
  },
  code: [
    "hits = 0",
    "for c in s:",
    "    if c == letter:",
    "        hits += 1",
    "return hits * 100 // len(s)",
  ],

  record([s, L]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, tot = s.split(L).length - 1, ex = tot * 100 / n; let plain = 0; while ((plain + 1) * n <= tot * 100) plain++; const near = Math.round(ex), xv = String(Math.round(ex * 100) / 100), whole = tot * 100 % n === 0, ap = whole ? "=" : "≈";
    push(0, [`Chữ “${L}” chiếm bao nhiêu phần trăm?`, `What percentage of the letters are “${L}”?`], [`Chuỗi có ${n} chữ. Kết quả <b>làm tròn xuống</b> thành số nguyên.`, `The string has ${n} letters. The result is <b>rounded down</b> to a whole number.`], { i: -1 });
    push(0, [`Đáp án: ${plain}%`, `Answer: ${plain}%`], [`Có ${tot} chữ “${L}” trong ${n} chữ.`, `${tot} of the ${n} letters ${tot === 1 ? "is" : "are"} “${L}”.`], { i: -1, show: true });
    push(1, ["Chia trước rồi mới nhân 100?", "Divide first, then multiply by 100?"], tot === 0 || tot === n ? [`Ở đây ${tot} // ${n} = ${tot / n} nên vẫn đúng. Nhưng thường thì phép chia nguyên ra <b>0</b> và mất hết.`, `Here ${tot} // ${n} = ${tot / n}, so it still works. But usually whole-number division gives <b>0</b> and everything is lost.`] : [`Chia nguyên ${tot} // ${n} = <b>0</b>, nhân 100 vẫn là 0.` + (near !== plain ? ` Còn làm tròn tới số gần nhất thì ra ${near}, cũng sai.` : ""), `Whole-number division gives ${tot} // ${n} = <b>0</b>, and times 100 it is still 0.` + (near !== plain ? ` And rounding to the nearest gives ${near}, wrong too.` : "")], { i: -1 });
    push(1, ["Nhân 100 trước, chia sau", "Multiply by 100 first, divide after"], ["Nhân trước thì không mất gì. Phép chia nguyên ở cuối <b>tự làm tròn xuống</b>, khỏi dùng số lẻ.", "Multiplying first loses nothing. The whole-number division at the end <b>rounds down by itself</b>, with no decimals."], { i: -1 });
    push(2, ["Bắt đầu đếm từ 0", "Start counting from 0"], [`Đọc từng chữ và tìm “${L}”.`, `Read the letters one by one, looking for “${L}”.`], { i: -1, hits: 0, lines: [0] });
    let hits = 0; [...s].forEach((c, i) => { const y0 = c === L; if (y0) hits++; push(2, y0 ? [`“${c}”: trúng, giờ có ${hits}`, `“${c}”: a hit, now ${hits}`] : [`“${c}”: không phải`, `“${c}”: not this one`], y0 ? ["Cộng thêm 1.", "Add 1."] : [`Vẫn là ${hits}.`, `Still ${hits}.`], { i, hits, lines: y0 ? [1, 2, 3] : [1, 2] }); });
    push(2, [`Nhân trước: ${hits} × 100 = ${num(hits * 100)}`, `Multiply first: ${hits} × 100 = ${numE(hits * 100)}`], ["Vẫn là số nguyên, chưa mất gì.", "Still a whole number, nothing lost."], { i: n, hits, lines: [4] });
    const answer = Math.floor(hits * 100 / n); if (answer !== plain) throw new Error("recorded run differs from counting up");
    push(2, [`Chia sau: ${num(hits * 100)} // ${n} = ${answer}`, `Then divide: ${numE(hits * 100)} // ${n} = ${answer}`], whole ? ["Chia hết, không phải làm tròn.", "It divides evenly, so nothing is rounded."] : [`Chính xác hơn là ${xv.replace(".", ",")}. Làm tròn xuống còn <b>${answer}</b>.`, `More exactly it is ${xv}. Rounded down, that is <b>${answer}</b>.`], { i: n, hits, pc: true, lines: [4] });
    end([`Chữ “${L}” chiếm <b>${answer}%</b>.`, `“${L}” makes up <b>${answer}%</b> of the string.`], ["Đọc chuỗi một lượt: <b>O(n)</b>. Chỉ cần một số đếm.", "One pass over the string: <b>O(n)</b>. Only one counter."], ["Tính phần trăm bằng số nguyên: <b>nhân trước, chia sau</b>. Tránh số thực vì có thể ra 56,999… thay vì 57.", "Percentages with whole numbers: <b>multiply first, divide last</b>. Avoid decimals, which may give 56.999… instead of 57."], { i: n, hits, pc: true });
    return { answer, steps, s, L, n, ex, xs: [`${ap} ${xv.replace(".", ",")}%`, `${ap} ${xv}%`] };
  },

  draw(st, g, { s, L, n, ex, xs, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 4; cells("s", [...s], (v, i) => (st.show || i < st.i ? (v === L ? "g2#" : "soft") : i === st.i ? (v === L ? "g2#!" : "g1!") : "g0"), { max: 46, h: 40, size: 20, idx: false });
    if (st.hits !== undefined) { y += 2; const ww = Math.min(W - 40, 420), x0 = (W - ww) / 2, u = ww / n; note("h", [`đã đếm: ${st.hits} trên ${n} chữ`, `count: ${st.hits} of ${n} letters`], { size: 15, bold: true, c: "g2" }); y += 4; for (let i = 0; i < n; i++) g.box("u" + i, x0 + (i + .5) * u, y + 13, u - 2, 24, { t: "", r: 4, c: i < st.hits ? "g2" : "line", fill: i < st.hits ? "solid" : "pane" }); y += 30; g.text("p0", x0, y + 8, "0%", { size: 13, c: "ink" }); g.text("p1", x0 + ww, y + 8, "100%", { size: 13, c: "ink" }); if (st.pc) { const x = x0 + ex / 100 * ww; g.line("mk", x, y + 24, x, y + 1, { c: "g1", w: 3, arrow: true }); g.text("mt", Math.max(50, Math.min(W - 50, x)), y + 36, xs, { size: 15, bold: true, c: "g1" }); } y += 50; }
    if (st.done) ans(answer + "%");
    g.text("floor", 0, y, "");
  },
};
