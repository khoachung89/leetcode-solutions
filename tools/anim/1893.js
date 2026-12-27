const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1893, Check if All the Integers in a Range Are Covered. Write only where the coverage changes: plus one at each start, minus one just past each end. A running sum then gives how many ranges cover each number. Viewers play, pause, step or scrub, switch language, change speed and try random lists of 2 to 4 ranges within 1 to 8.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 3], [5, 7]], 2, 6] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 2], [3, 4], [5, 6]], 2, 5] },
    ex1: { name: ["Các đoạn chồng nhau", "Overlapping ranges"], input: [[[1, 4], [3, 6], [2, 3]], 1, 6] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const R0 = arr(r(2, 4), () => { const a = r(1, 7); return [a, Math.min(8, a + r(0, 3))]; }), a = r(1, 5); return [R0, a, r(a, 7)];
  },
  code: [
    "diff = [0] * 52",
    "for start, end in ranges:",
    "    diff[start] += 1",
    "    diff[end + 1] -= 1",
    "cover = 0",
    "for x in range(1, right + 1):",
    "    cover += diff[x]",
    "    if x >= left and cover == 0:",
    "        return False",
    "return True",
  ],

  record([Q, lo, hi]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const top = Math.max(hi, ...Q.map((q) => q[1])), N = top + 1, inQ = (x) => Q.some(([a, b]) => a <= x && x <= b); let hole = -1; for (let x = hi; x >= lo; x--) if (!inQ(x)) hole = x; const answer = hole < 0;
    const D = Array(N + 1).fill(0), o = { x: 0 }, sg = (v) => (v > 0 ? "+" + v : v < 0 ? "−" + -v : "0"), list = Q.length <= 6 ? Q.map(([a, b]) => `[${a}, ${b}]`).join(", ") : `${Q.length}`;
    push(0, [`Mọi số từ ${lo} tới ${hi} có được phủ không?`, `Is every number from ${lo} to ${hi} covered?`], ["Mỗi số nguyên trong khoảng hỏi phải nằm trong <b>ít nhất một đoạn</b>. Hai đầu đoạn cũng tính.", "Each integer asked about must lie in <b>at least one range</b>. Both ends of a range count."], o);
    push(0, answer ? ["Có, phủ kín", "Yes, all covered"] : [`Không, số ${hole} bị hở`, `No, ${hole} is left out`], answer ? ["Số nào trong khoảng hỏi cũng có đoạn chứa nó.", "Every number asked about has a range that contains it."] : [`Không đoạn nào chứa <b>${hole}</b>.`, `No range contains <b>${hole}</b>.`], { ...o, res: 1 });
    const both = inQ(lo) && inQ(hi);
    push(1, ["Chỉ xem hai đầu?", "Check only the two ends?"], both && !answer ? [`${lo} và ${hi} đều được phủ, tưởng là xong. Nhưng ở giữa vẫn <b>hở số ${hole}</b>.`, `${lo} and ${hi} are both covered, so it looks fine. Yet <b>${hole} in between is not</b>.`] : both ? ["Hai đầu đều được phủ, nhưng ở giữa vẫn <b>có thể hở</b>. Phải xem từng số.", "Both ends are covered, but there <b>could be a gap</b> in between. Every number must be checked."] : ["Ở đây ít nhất một đầu đã hở. Nhưng kể cả khi hai đầu ổn, ở giữa vẫn <b>có thể hở</b>.", "Here at least one end is already uncovered. But even with both ends fine, there <b>could be a gap</b> in between."], { ...o, ends: 1 });
    push(1, ["Chỉ ghi chỗ thay đổi", "Record only the changes"], ["Đánh dấu từng số trong từng đoạn thì đoạn dài tốn nhiều. Thật ra độ phủ chỉ <b>tăng 1 ở đầu đoạn</b> và <b>giảm 1 ngay sau cuối đoạn</b>.", "Marking every number of every range is slow for long ranges. The coverage only <b>goes up at a start</b> and <b>down just past an end</b>."], o);
    push(2, ["Hàng thay đổi toàn số 0", "The changes start at 0"], ["Mỗi đoạn sẽ chỉ sửa <b>hai ô</b>, dù dài bao nhiêu.", "Each range will touch only <b>two cells</b>, however long it is."], { ...o, d: [...D], lines: [0] });
    Q.forEach(([a, b], i) => { D[a]++; D[b + 1]--; push(2, [`Đoạn [${a}, ${b}]: +1 ở ${a}, −1 ở ${b + 1}`, `Range [${a}, ${b}]: +1 at ${a}, −1 at ${b + 1}`], [`Từ ${a} có thêm một đoạn phủ. Tới <b>${b + 1}</b> thì đoạn này đã hết.`, `From ${a} on, one more range covers. At <b>${b + 1}</b> this range is over.`], { ...o, d: [...D], q: i, hot: [a, b + 1], lines: [1, 2, 3] }); });
    let c = 0; const C = Array(N + 1).fill(""); push(2, ["Cộng dồn từ trái sang phải", "Add up from left to right"], [`Cộng dồn các thay đổi sẽ ra <b>số đoạn đang phủ</b>. Chỉ cần đi tới ${hi}.`, `The running sum of the changes is <b>how many ranges cover</b> a number. Going up to ${hi} is enough.`], { ...o, d: [...D], c: [...C], lines: [4] });
    for (let x = 1; x <= hi; x++) { c += D[x]; C[x] = String(c); if (c !== Q.filter(([a, b]) => a <= x && x <= b).length) throw new Error("wrong coverage"); const miss = x >= lo && c === 0; push(2, [`Số ${x}: ${c} đoạn phủ`, `Number ${x}: ${c} range${es(c)} cover${c === 1 ? "s" : ""} it`], miss ? [`${x} nằm trong khoảng hỏi mà không đoạn nào phủ. Dừng: <b>không</b>.`, `${x} is asked about, and nothing covers it. Stop: <b>no</b>.`] : x < lo ? [`${x} nhỏ hơn ${lo} nên không bị hỏi, nhưng vẫn phải cộng.`, `${x} is below ${lo}, so it is not asked about, but it must still be added.`] : [D[x] ? `Thay đổi ${sg(D[x])} tại đây. Có đoạn phủ, <b>ổn</b>.` : "Không có thay đổi, vẫn có đoạn phủ, <b>ổn</b>.", D[x] ? `The change here is ${sg(D[x])}. It is covered, <b>fine</b>.` : "No change here and still covered, <b>fine</b>."], { x, d: [...D], c: [...C], bad: miss, lines: miss ? [5, 6, 7, 8] : [5, 6, 7] }); if (miss) { if (x !== hole) throw new Error("wrong gap"); break; } }
    end(answer ? [`<b>true</b>: mọi số từ ${lo} tới ${hi} đều được phủ.`, `<b>true</b>: every number from ${lo} to ${hi} is covered.`] : [`<b>false</b>: số ${hole} không được phủ.`, `<b>false</b>: ${hole} is not covered.`], ["Mỗi đoạn sửa hai ô, rồi cộng dồn một lượt: <b>O(số đoạn + 50)</b>.", "Two cells per range, then one running sum: <b>O(ranges + 50)</b>."], ["Nhiều đoạn cùng cộng vào một dãy? Ghi <b>+1 ở đầu, −1 ngay sau cuối</b>, rồi cộng dồn. Đó là <b>mảng hiệu</b>, dùng lại ở bài 1094, 1109.", "Many ranges adding onto one line? Write <b>+1 at the start, −1 just past the end</b>, then sum. This <b>difference array</b> returns in 1094 and 1109."], { ...o, d: [...D], c: [...C], res: 1, lines: answer ? [9] : [8] });
    return { answer, steps, Q, lo, hi, N, hole };
  },

  draw(st, g, { Q, lo, hi, N, hole, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const xs = Array.from({ length: N }, (_, i) => i + 1), sg = (v) => (v > 0 ? "+" + v : v < 0 ? "−" + -v : "0"), y1 = y + 4; y = y1 + Q.length * 28 + 6;
    const rows = [xs.map(String)]; if (st.d) rows.push(xs.map((x) => sg(st.d[x]))); if (st.c) rows.push(xs.map((x) => st.c[x]));
    const asked = (x) => x >= lo && x <= hi, R = table("t", rows, (v, i, j) => { const x = j + 1; if (i === 0) return st.res && asked(x) ? (hole > 0 && x > hole && st.c ? "g1" : Q.some(([a, b]) => a <= x && x <= b) ? "g2#" : "red#") : st.ends && (x === lo || x === hi) ? "g1#" : st.ends && x === hole ? "red!" : asked(x) ? "g1" : "line"; if (i === 1) return st.hot && st.hot.includes(x) ? "g1#" : st.d[x] > 0 ? "g2" : st.d[x] < 0 ? "red" : "line"; return v === "" ? "line~" : x === st.x ? (st.bad ? "red#" : asked(x) ? "g2#" : "line!") : asked(x) ? (v === "0" ? "red" : "g2") : "line"; }, { side: [["số", "number"], ["đổi", "change"], ["phủ", "cover"]], sw: 56, h: 36, max: 46 });
    Q.forEach(([a, b], i) => g.box("r" + i, (R.X(a - 1) + R.X(b - 1)) / 2, y1 + i * 28 + 13, (b - a + 1) * R.c - 4, 23, { t: `${a}–${b}`, size: Math.min(14, R.c * 0.5), bold: true, r: 6, c: "g0", ink: st.q === i ? undefined : "ink", fill: st.q === i ? "solid" : "tint", on: st.x > 0 && a <= st.x && st.x <= b }));
    note("k", [`các số cần phủ: ${lo} tới ${hi}`, `numbers to cover: ${lo} to ${hi}`], { size: 13.5 });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
