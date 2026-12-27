const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1854, Maximum Population Year. The population changes only in a year of birth, plus one, or a year of death, minus one. Record those changes, add them up from left to right, and keep the first largest value. Viewers play, pause, step or scrub, switch language, change speed and try random lists of 2 to 4 people.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1950, 1954], [1952, 1957], [1954, 1958]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1950, 1961], [1960, 1971], [1970, 1981]]] },
    ex1: { name: ["Hai năm bằng nhau", "A tie"], input: [[[2000, 2010], [1993, 1999]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 4), () => { const a = r(1950, 1970); return [a, a + r(1, 15)]; })];
  },
  code: [
    "delta = [0] * 101",
    "for birth, death in logs:",
    "    delta[birth - 1950] += 1",
    "    delta[death - 1950] -= 1",
    "best = alive = 0",
    "for i in range(101):",
    "    alive += delta[i]",
    "    if alive > best: best, year = alive, 1950 + i",
    "return year",
  ],

  record([Q]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const live = (y0) => Q.filter(([a, b]) => a <= y0 && y0 < b).length, incl = (y0) => Q.filter(([a, b]) => a <= y0 && y0 <= b).length, pick = (f) => { let bb = 0, yy = 0; for (let v = 1950; v <= 2050; v++) if (f(v) > bb) { bb = f(v); yy = v; } return [yy, bb]; }, [plain, most] = pick(live), [ny, nm] = pick(incl);
    const M = [...new Set(Q.flat())].sort((a, b) => a - b), k = M.length, D = M.map(() => 0), C = M.map(() => ""), n = Q.length, small = n <= 6, o = {}, sg = (v) => (v > 0 ? "+" + v : v < 0 ? "−" + -v : "0"), ppl = (v) => `${v} ${v === 1 ? "person" : "people"}`;
    push(0, ["Năm nào đông người sống nhất?", "Which year had the most people alive?"], ["Mỗi người có năm sinh và năm mất, và được tính từ năm sinh đến <b>trước năm mất</b>. Nếu bằng nhau thì lấy <b>năm sớm nhất</b>.", "Each person has a birth and a death year, and counts from birth until <b>just before the death year</b>. On a tie, take the <b>earliest year</b>."], o);
    push(0, [`Năm ${plain}, có ${most} người`, `The year ${plain}, with ${ppl(most)}`], [`Hình chỉ ghi những năm có người sinh hoặc mất. Mỗi cột kéo dài tới năm ghi ở cột sau.`, "Only years with a birth or a death are drawn. Each column lasts until the year of the next one."], { hit: M.indexOf(plain) });
    push(1, ["Tính luôn cả năm mất?", "Count the death year too?"], ny !== plain ? [`Khi đó năm ${ny} có tới ${nm} người, và đáp án thành <b>${ny}</b>: sai. Người mất năm nào thì <b>không tính năm đó</b>.`, `Then ${ny} would have ${ppl(nm)} and the answer would be <b>${ny}</b>: wrong. A person <b>does not count in the year they die</b>.`] : [`Ở đây đáp án vẫn là ${plain}, nhưng nếu một người mất đúng năm người khác sinh thì sẽ <b>đếm thừa</b>.`, `Here the answer stays ${plain}, but if one person dies in the year another is born, this <b>counts one too many</b>.`], { wrong: M.indexOf(ny) >= 0 && ny !== plain ? M.indexOf(ny) : -1 });
    push(1, ["Chỉ ghi lúc số người thay đổi", "Record only the changes"], ["Cộng vào từng năm sống của từng người thì tốn công. Số người chỉ <b>tăng 1 ở năm sinh</b> và <b>giảm 1 ở năm mất</b>.", "Adding to every year of every life is slow. The number only <b>goes up in a birth year</b> and <b>down in a death year</b>."], o);
    push(2, ["Mọi thay đổi bắt đầu từ 0", "Every change starts at 0"], ["Mỗi người chỉ sửa <b>hai ô</b>, dù sống bao lâu.", "Each person touches only <b>two cells</b>, however long they live."], { d: [...D], lines: [0] });
    Q.forEach(([a, b], i) => { D[M.indexOf(a)]++; D[M.indexOf(b)]--; if (small) push(2, [`Người ${i + 1}: +1 năm ${a}, −1 năm ${b}`, `Person ${i + 1}: +1 in ${a}, −1 in ${b}`], [`Đặt −1 đúng tại <b>${b}</b>, vì năm mất không được tính.`, `The −1 goes exactly at <b>${b}</b>, because the death year does not count.`], { d: [...D], q: i, hot: [M.indexOf(a), M.indexOf(b)], lines: [1, 2, 3] }); });
    let alive = 0, best = 0, answer = 1950, bi = -1;
    M.forEach((yr, j) => { alive += D[j]; C[j] = String(alive); if (alive !== live(yr)) throw new Error("wrong count"); const up = alive > best, tie = alive === best && !up; if (up) { best = alive; answer = yr; bi = j; } if (k <= 12) push(2, [`Năm ${yr}: ${alive} người`, `Year ${yr}: ${ppl(alive)}`], up ? [`Nhiều hơn mọi năm trước. Kỷ lục mới: <b>${yr}</b>.`, `More than in any year before. The new record: <b>${yr}</b>.`] : tie ? [`Chỉ bằng kỷ lục, nên vẫn giữ năm sớm hơn, <b>${answer}</b>.`, `It only ties the record, so the earlier year, <b>${answer}</b>, stays.`] : [`Ít hơn kỷ lục ${best} người của năm ${answer}.`, `Below the record of ${best} in ${answer}.`], { d: [...D], c: [...C], x: j, bi, lines: up ? [5, 6, 7] : [5, 6] }); });
    if (answer !== plain) throw new Error("recorded run differs from checking each year");
    end([`Năm <b>${answer}</b>, có ${best} người đang sống.`, `The year <b>${answer}</b>, with ${ppl(best)} alive.`], ["Mỗi người sửa hai ô, rồi cộng dồn một lượt qua 101 năm: <b>O(số người + 101)</b>.", "Two cells per person, then one sum over 101 years: <b>O(people + 101)</b>."], ["Đếm xem có bao nhiêu khoảng đang mở? Ghi <b>+1 lúc mở, −1 lúc đóng</b> rồi cộng dồn. Nhớ xem <b>điểm cuối có được tính không</b>.", "Counting how many intervals are open? Write <b>+1 at the start, −1 at the end</b>, then sum. Check whether <b>the end point counts</b>."], { d: [...D], c: [...C], bi, hit: bi, lines: [8] });
    return { answer, steps, Q, M, k };
  },

  draw(st, g, { Q, M, k, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const sg = (v) => (v > 0 ? "+" + v : v < 0 ? "−" + -v : "0"), y1 = y + 4; y = y1 + Q.length * 28 + 6;
    const rows = [M.map(String)]; if (st.d) rows.push(st.d.map(sg)); if (st.c) rows.push(st.c);
    const R = table("t", rows, (v, i, j) => { if (i === 0) return j === st.hit ? "g2#" : j === st.wrong ? "red#" : "line"; if (i === 1) return st.hot && st.hot.includes(j) ? "g1#" : v[0] === "+" ? "g2" : v === "0" ? "line" : "red"; return v === "" ? "line~" : j === st.bi ? "g2#" : j === st.x ? "g1#" : "g0"; }, { side: [["năm", "year"], ["đổi", "change"], ["sống", "alive"]], sw: 54, h: 36, max: 62, size: 15 });
    Q.forEach(([a, b], i) => { const p = M.indexOf(a), q = M.indexOf(b), xa = R.X(p) - R.c / 2 + 1, xb = R.X(q) - R.c / 2 - 1; g.box("r" + i, (xa + xb) / 2, y1 + i * 28 + 13, xb - xa, 23, { t: q - p > 1 || R.c > 44 ? [`người ${i + 1}`, `person ${i + 1}`] : String(i + 1), size: Math.min(13, (xb - xa - 4) / 9 * 1.8), bold: true, r: 5, c: "g0", ink: st.q === i ? undefined : "ink", fill: st.q === i ? "solid" : "tint" }); });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
