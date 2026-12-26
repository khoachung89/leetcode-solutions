const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 201, Bitwise AND of Numbers Range. A bit survives an AND over a whole range only if it is 1 in every number. Below the highest bit where the two ends differ, counting up always passes a 0, so only the common front of the two ends is left. Viewers play, pause, step or scrub, switch language, change speed and try random short ranges below 70.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [26, 30] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [5, 7] },
    ex1: { name: ["Vượt qua một lũy thừa của 2", "Past a power of two"], input: [12, 17] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const a = r(0, 60); return [a, a + r(0, 9)];
  },
  code: [
    ["dịch = 0", "shift = 0"],
    ["khi left ≠ right:", "while left ≠ right:"],
    ["    left >>= 1,     right >>= 1", "    left >>= 1,     right >>= 1"],
    ["    dịch += 1", "    shift += 1"],
    ["trả về left << dịch", "return left << shift"],
  ],

  record([a, b]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    let l = a, h = b, s = 0; const S = [[l, h]]; while (l !== h) { l = Math.floor(l / 2); h = Math.floor(h / 2); s++; S.push([l, h]); } const answer = l * 2 ** s, B = Math.max(1, b.toString(2).length), sm = B <= 10, cnt = b - a + 1, bits = (v) => v.toString(2).padStart(B, "0"), rows = cnt <= 7 && sm ? Array.from({ length: cnt }, (_, i) => a + i) : null;
    if (cnt <= 1e5) { let x = a; for (let v = a + 1; v <= b; v++) x &= v; if (x !== answer) throw new Error("and"); }
    const bin = (v, k) => v.toString(2).padStart(B - k, "0"), all = s === B;
    push(0, [`AND của mọi số từ ${num(a)} đến ${num(b)}`, `AND of every number from ${numE(a)} to ${numE(b)}`], ["Một cột chỉ còn 1 khi <b>mọi số</b> đều có 1 ở cột đó.", "A column stays 1 only if <b>every number</b> has a 1 there."], { k: 0 });
    push(0, [`Kết quả là ${num(answer)}`, `The result is ${numE(answer)}`], [sm ? `Ở dạng nhị phân: <b>${bits(answer)}</b>.` : `Đó là <b>${num(answer)}</b>.`, sm ? `In binary: <b>${bits(answer)}</b>.` : `That is <b>${numE(answer)}</b>.`], { k: s, res: 1 });
    push(1, ["AND lần lượt từng số?", "AND them one by one?"], [`Ở đây là ${num(cnt)} số, nhưng khoảng có thể dài tới <b>hai tỷ</b> số. Quá chậm.`, `Here that is ${numE(cnt)} number${es(cnt)}, but a range can hold up to <b>two billion</b>. Far too slow.`], { k: 0, full: rows ? 1 : 0 });
    push(2, ["Chỉ cần nhìn hai đầu", "Only the two ends matter"], ["Ở bit cao nhất mà hai đầu khác nhau, khi đếm lên thế nào cũng qua <b>…0111 rồi …1000</b>. Từ bit đó trở xuống, cột nào cũng có lúc bằng 0.", "At the highest bit where the ends differ, counting up must pass <b>…0111 and then …1000</b>. From that bit down, every column is 0 at some point."], { k: 0, lines: [0] });
    if (sm) S.slice(0, -1).forEach(([x, z], i) => push(2, [`${bin(x, i)} ≠ ${bin(z, i)}: bỏ bit cuối`, `${bin(x, i)} ≠ ${bin(z, i)}: drop the last bit`], [`Hai phần đầu còn khác nhau. Đã bỏ <b>${i + 1}</b> bit.`, `The fronts still differ. <b>${i + 1}</b> bit${es(i + 1)} dropped.`], { k: i + 1, lines: [1, 2, 3] })); else push(2, [`Bỏ dần ${num(s)} bit cuối`, `Drop the last ${numE(s)} bits`], [`Sau ${num(s)} lần dịch thì hai đầu bằng nhau.`, `After ${numE(s)} shifts the two ends are equal.`], { k: s, lines: [1, 2, 3] });
    push(2, all ? ["Không còn phần chung nào", "No common front is left"] : [sm ? `Hai đầu đều là ${bin(l, s)}: dừng` : "Hai đầu bằng nhau: dừng", sm ? `Both ends are ${bin(l, s)}: stop` : "Both ends are equal: stop"], s ? [`Điền lại <b>${num(s)}</b> số 0: được <b>${num(answer)}</b>.`, `Put back <b>${numE(s)}</b> zero${es(s)}: that makes <b>${numE(answer)}</b>.`] : ["Hai đầu bằng nhau ngay từ đầu, không bỏ bit nào.", "The ends are equal from the start, nothing is dropped."], { k: s, res: 1, lines: [4] });
    end([`Kết quả: <b>${num(answer)}</b>.`, `The result: <b>${numE(answer)}</b>.`], ["Tối đa 31 lần dịch: <b>O(số bit)</b>, dù khoảng dài bao nhiêu.", "At most 31 shifts: <b>O(number of bits)</b>, however long the range."], ["AND cả một khoảng liên tiếp chính là <b>phần đầu nhị phân chung</b> của hai đầu.", "AND over a range of consecutive numbers is the <b>common binary front</b> of its two ends."], { k: s, res: 1 });
    return { answer, steps, a, b, B, sm, rows, as: num(answer), answer };
  },

  draw(st, g, { a, b, B, sm, rows, as, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) { note("t", [`left = ${a}`, `left = ${a}`], { size: 15 }); note("t2", [`right = ${b}`, `right = ${b}`], { size: 15 }); } else { const bt = (v) => v.toString(2).padStart(B, "0").split(""), R = st.full ? rows : [a, b], cut = B - st.k, list = R.map(bt), dead = (j) => st.full && list.some((q) => q[j] === "0"); if (st.res) list.push(bt(answer)); const h = st.full ? 30 : 38, T = table("b", list, (v, i, j) => (st.res && i === R.length ? "g2#" : st.full ? (dead(j) ? "red" : "g2") : j >= cut ? "line~" : st.res ? "g2" : "g0"), { side: [...R.map(String), ...(st.res ? [g.t(["kết quả", "result"])] : [])], sw: 54, max: 40, h }); if (st.k > 0 && !st.full) { const x = (T.X(cut) + T.X(Math.max(0, cut - 1))) / 2 - (cut === 0 ? T.c / 2 : 0); g.line("ct", x, T.Y(0) - h / 2, x, T.Y(1) + h / 2, { c: "red", w: 2.5, layer: 2 }); } y += 6; note("lg", st.full ? ["đỏ: cột có ít nhất một số 0", "red: a column with at least one 0"] : st.k ? ["bên phải vạch đỏ: bit đã bỏ", "right of the red line: dropped bits"] : [" ", " "], { size: 13 }); }
    if (st.done) ans([as, as.replace(/\./g, ",")]);
    g.text("floor", 0, y, "");
  },
};
