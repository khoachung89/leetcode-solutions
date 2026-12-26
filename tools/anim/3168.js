const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3168, Minimum Number of Chairs in a Waiting Room. The chairs needed are the most people ever inside at once. Keep a running count, plus one for an arrival and minus one for a departure, and remember its peak. Viewers play, pause, step or scrub, switch language, change speed and try random sequences of 5 to 10 arrivals and departures.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["ELEELEELLL"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["EEEEEEE"] },
    ex1: { name: ["Vào rồi ra ngay", "In and straight out"], input: ["ELELELEL"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    let s = "", d = 0; const n = r(5, 10); for (let i = 0; i < n; i++) if (d && r(0, 9) < 5) { s += "L"; d--; } else { s += "E"; d++; } return [s];
  },
  code: [
    "inside = best = 0",
    "for ch in s:",
    "    inside += 1 if ch == \"E\" else -1",
    "    best = max(best, inside)",
    "return best",
  ],

  record([s]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, V = []; let c = 0, best = 0; for (const x of s) { c += x === "E" ? 1 : -1; V.push(c); }
    const pre = [...s].map((_, i) => { const t = s.slice(0, i + 1); return t.split("E").length - t.split("L").length; }), answer = Math.max(...V), E = s.split("E").length - 1, at = V.indexOf(answer); if (answer !== Math.max(...pre)) throw new Error("differs from counting each prefix");
    const P = (x) => [`${x} người`, x === 1 ? "1 person" : `${x} people`];
    push(0, ["Phòng chờ cần mấy cái ghế?", "How many chairs does the room need?"], ["Mỗi giây có một người <b>vào (E)</b> hoặc <b>ra (L)</b>. Lúc nào ai trong phòng cũng phải có ghế.", "Each second one person <b>enters (E)</b> or <b>leaves (L)</b>. Everyone inside must always have a chair."], { i: -1, t: 0, b: 0 });
    push(0, [`Cần ${answer} ghế`, `It needs ${answer} chair${es(answer)}`], [`Đông nhất là lúc có <b>${P(answer)[0]}</b> cùng trong phòng.`, `At the fullest moment there ${answer === 1 ? "is" : "are"} <b>${P(answer)[1]}</b> inside.`], { i: -1, t: n, b: answer, pk: at });
    push(1, [`Mỗi người vào một ghế: ${E}?`, `One chair per arrival: ${E}?`], E > answer ? [`Có ${E} lượt vào, nhưng người ra <b>trả lại ghế</b> cho người sau. Mua ${E} ghế là <b>thừa ${E - answer}</b>.`, `There are ${E} arrivals, but whoever leaves <b>frees a chair</b> for the next. Buying ${E} leaves <b>${E - answer} unused</b>.`] : ["Ở đây vẫn đúng vì không ghế nào được dùng lại. Nếu có người ra trước thì ghế được <b>dùng lại</b>.", "It is right here because no chair is reused. When someone leaves earlier, the chair can be <b>used again</b>."], { i: -1, t: 0, b: 0, e: 1 });
    push(1, ["Chỉ lúc đông nhất mới quan trọng", "Only the fullest moment matters"], ["Ít ghế hơn thì lúc đó có người phải đứng. Nhiều hơn thì thừa. Vậy <b>đếm số người</b> và nhớ mức cao nhất.", "With fewer chairs someone would stand then. With more, some stay unused. So <b>count the people</b> and remember the peak."], { i: -1, t: 0, b: 0, lines: [0] });
    V.forEach((v, i) => { const e = s[i] === "E", up = v > best; best = Math.max(best, v); push(2, e ? [`Một người vào: trong phòng có ${v}`, `One enters: ${v} inside`] : [`Một người ra: trong phòng còn ${v}`, `One leaves: ${v} inside`], e ? (up ? [`Hết ghế trống, <b>thêm một ghế</b>. Giờ có ${best} ghế.`, `No chair is free, so <b>add one</b>. That makes ${best}.`] : [`Còn ghế trống nên ngồi luôn. Vẫn ${best} ghế.`, `A chair is free, so take it. Still ${best} chair${es(best)}.`]) : [`Trả lại một ghế. Vẫn giữ ${best} ghế.`, `One chair becomes free. Still ${best} chair${es(best)}.`], { i, t: i + 1, b: best, up, lines: [1, 2, 3] }); });
    end([`Số ghế ít nhất: <b>${answer}</b>.`, `The fewest chairs: <b>${answer}</b>.`], ["Một lượt, hai biến đếm: <b>O(n)</b>, bộ nhớ O(1).", "One pass with two counters: <b>O(n)</b>, O(1) memory."], ["Hỏi nhiều nhất bao nhiêu thứ <b>cùng lúc</b>? Vào +1, ra −1, nhớ đỉnh. Phòng họp II (253) cũng vậy.", "How many things <b>at once</b> at most? Add 1 in, take 1 out, keep the peak. Meeting Rooms II (253) is the same."], { i: -1, t: n, b: answer, pk: at, lines: [4] });
    return { answer, steps, s, n, V };
  },

  draw(st, g, { s, n, V, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (n > 12) note("b", ["(chuỗi dài)", "(long string)"]); else {
    const H = 104, u = Math.min(30, H / answer), R = cells("a", [...s], (c, i) => (i === st.i ? "g1#" : st.e && c === "E" ? "red" : i < st.t || !st.t ? (c === "E" ? "g0" : "g3") : "line"), { idx: false, max: 48, h: 34 });
    const base = y + H + 22; for (let i = 0; i < st.t; i++) { const h = Math.max(3, V[i] * u), hot = st.pk !== undefined ? V[i] === answer : i === st.i; g.box("b" + i, R.X(i), base - h / 2, R.c - 7, h, { t: "", r: 4, ...look(hot ? (st.pk !== undefined ? "g2#" : "g1#") : "g0") }); g.text("v" + i, R.X(i), base + 13, V[i], { size: 15, bold: true, c: "ink" }); }
    if (st.t) g.line("bs", R.X(0) - R.c / 2, base + 1, R.X(n - 1) + R.c / 2, base + 1, { c: "line" });
    g.text("bl", W / 2, base + 32, st.t ? ["số người sau mỗi giây · nét đứt: số ghế", "people after each second · dashed: chairs"] : "", { size: 13 });
    if (st.b) { const my = base - st.b * u - 1; g.line("mx", R.X(0) - R.c / 2, my, R.X(n - 1) + R.c / 2, my, { c: "g2", w: 2, dash: true, layer: 2 }); }
    y = base + 46; const c = Math.min(40, (W - 10) / answer), now = st.i >= 0 ? V[st.i] : 0;
    if (st.i >= 0) { for (let j = 0; j < st.b; j++) g.box("c" + j, W / 2 + (j - (st.b - 1) / 2) * c, y + 17, c - 6, 32, { t: "", r: 6, ...look(j < now ? (st.up && j === now - 1 ? "g1#" : "g0#") : "g2~") }); y += 42; note("cl", [`${st.b} ghế, ${now} có người ngồi`, `${st.b} chair${st.b === 1 ? "" : "s"}, ${now} taken`], { size: 14, bold: true }); } }
    if (st.done) ans([`${answer} ghế`, `${answer} chair${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
