const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2437, Number of Valid Clock Times. Hours and minutes do not affect each other. List the 24 hours and the 60 minutes, count how many fit the pattern in each, and multiply. Viewers play, pause, step or scrub, switch language, change speed and try random times with some digits hidden.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["?4:?0"] },
    ex1: { name: ["Che hết", "Everything hidden"], input: ["??:??"] },
    ex2: { name: ["Không che gì", "Nothing hidden"], input: ["23:59"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const t = String(r(0, 23)).padStart(2, "0") + ":" + String(r(0, 59)).padStart(2, "0"); return [[...t].map((c) => (c !== ":" && r(0, 1) ? "?" : c)).join("")];
  },
  code: [
    "def countTime(time):",
    "    def matches(pattern, value):",
    "        text = f\"{value:02d}\"",
    "        return all(p in (\"?\", c) for p, c in zip(pattern, text))",
    "    hours = sum(matches(time[:2], h) for h in range(24))",
    "    minutes = sum(matches(time[3:], m) for m in range(60))",
    "    return hours * minutes",
  ],

  record([T]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const two = (v) => String(v).padStart(2, "0"), fit = (p, v) => [...two(v)].every((c, i) => p[i] === "?" || p[i] === c), hp = T.slice(0, 2), mp = T.slice(3), H = Array.from({ length: 24 }, (_, v) => v).filter((v) => fit(hp, v)), M = Array.from({ length: 60 }, (_, v) => v).filter((v) => fit(mp, v)), answer = H.length * M.length;
    let plain = 0; for (let t = 0; t < 1440; t++) { const s = two(Math.floor(t / 60)) + ":" + two(t % 60); if ([...s].every((c, i) => T[i] === "?" || T[i] === c)) plain++; } if (plain !== answer) throw new Error("recorded run differs from trying all 1440 times");
    const hid = [...T].filter((c) => c === "?").length, raw = (hp[0] === "?" ? 3 : 1) * (hp[1] === "?" ? 10 : 1), wrong = raw * M.length, trap = wrong !== answer, h1 = H[0], m1 = M[0], ls = (l) => (l.length <= 6 ? l.map(two).join(", ") : l.slice(0, 3).map(two).join(", ") + ", …, " + two(l.at(-1)));
    push(0, ["Có bao nhiêu thời điểm khớp với mẫu?", "How many real times fit the pattern?"], hid ? ["Mỗi dấu <b>?</b> là một chữ số bị che. Đếm các thời điểm từ 00:00 đến 23:59 khớp với mẫu.", "Each <b>?</b> hides one digit. Count the times from 00:00 to 23:59 that could be there."] : ["Dấu ? sẽ che một chữ số, nhưng ở đây <b>không chữ số nào bị che</b>.", "A ? would hide a digit, but here <b>nothing is hidden</b>."], {});
    push(0, [`Đáp án: ${num(answer)}`, `The answer: ${numE(answer)}`], answer === 1 ? [`Chỉ có một: <b>${two(h1)}:${two(m1)}</b>.`, `There is only one: <b>${two(h1)}:${two(m1)}</b>.`] : [`Sớm nhất là <b>${two(h1)}:${two(m1)}</b>, muộn nhất là <b>${two(H.at(-1))}:${two(M.at(-1))}</b>.`, `The earliest is <b>${two(h1)}:${two(m1)}</b> and the latest is <b>${two(H.at(-1))}:${two(M.at(-1))}</b>.`], {});
    push(1, ["Tính riêng từng dấu ?", "Handle each ? on its own?"], trap ? [`${hp[0] !== "?" ? "Hàng đơn vị của giờ là 0 đến 9" : "Hàng chục của giờ là 0, 1 hoặc 2" + (hp[1] === "?" ? ", hàng đơn vị là 0 đến 9" : "")}, vậy có ${raw} giờ? <b>Sai</b>: ${hp[1] === "?" ? "24 đến 29 không phải là giờ" : `2${hp[1]} không phải là giờ`}. Cách này ra ${num(wrong)}, thừa ${num(wrong - answer)}.`, `The hour ${hp[0] !== "?" ? "ends in 0 to 9" : "starts with 0, 1 or 2" + (hp[1] === "?" ? " and ends in 0 to 9" : "")}, so ${raw} hours? <b>Wrong</b>: ${hp[1] === "?" ? "24 to 29 are not hours" : `2${hp[1]} is not an hour`}. This gives ${numE(wrong)}, which is ${numE(wrong - answer)} too many.`] : ["Mẫu này thì không sao. Nhưng với “?4”, hàng chục <b>không thể là 2</b> vì không có 24 giờ: hai chữ số của giờ ràng buộc nhau.", "This pattern is harmless. But in “?4” the first digit <b>cannot be 2</b>, as there is no hour 24: the two hour digits depend on each other."], { bad: trap });
    push(1, ["Ý chính: thử từng giờ, từng phút", "Key idea: try every hour, every minute"], ["Chỉ có <b>24</b> giờ và <b>60</b> phút. Giờ và phút không ảnh hưởng nhau, nên đếm riêng rồi <b>nhân</b>.", "There are only <b>24</b> hours and <b>60</b> minutes. They do not affect each other, so count both and <b>multiply</b>."], { hr: 0, mr: 0 });
    [[0, 9], [10, 19], [20, 23]].forEach(([p, q], k) => { const now = H.filter((v) => v >= p && v <= q), so = H.filter((v) => v <= q).length; push(2, [`Giờ ${two(p)}–${two(q)}: ${now.length} giờ khớp`, `Hours ${two(p)}–${two(q)}: ${now.length} fit${now.length === 1 ? "s" : ""}`], now.length ? [`${ls(now)}. Tới giờ có <b>${so}</b>.`, `${ls(now)}. That makes <b>${so}</b> so far.`] : [`Không giờ nào khớp với “${hp}”.`, `No hour here fits “${hp}”.`], { hr: k + 1, mr: 0, hn: so, row: k, lines: [4] }); });
    [[0, 2], [3, 5]].forEach(([p, q], k) => { const now = M.filter((v) => v >= p * 10 && v < q * 10 + 10), so = M.filter((v) => v < q * 10 + 10).length; push(2, [`Phút ${p}0–${q}9: ${now.length} phút khớp`, `Minutes ${p}0–${q}9: ${now.length} fit${now.length === 1 ? "s" : ""}`], now.length ? [`${ls(now)}. Tới giờ có <b>${so}</b>.`, `${ls(now)}. That makes <b>${so}</b> so far.`] : [`Không phút nào khớp với “${mp}”.`, `No minute here fits “${mp}”.`], { hr: 3, mr: q + 1, hn: H.length, mn: so, lines: [5] }); });
    push(2, [`${H.length} × ${M.length} = ${num(answer)}`, `${H.length} × ${M.length} = ${numE(answer)}`], ["Mỗi giờ khớp đi được với <b>mọi</b> phút khớp.", "Every fitting hour goes with <b>every</b> fitting minute."], { hr: 3, mr: 6, hn: H.length, mn: M.length, lines: [6] });
    end([`Có <b>${num(answer)}</b> thời điểm hợp lệ.`, `There ${answer === 1 ? "is" : "are"} <b>${numE(answer)}</b> valid time${es(answer)}.`], ["Luôn là 24 + 60 = <b>84</b> phép thử: O(1).", "Always 24 + 60 = <b>84</b> checks: O(1)."], ["Ít khả năng thì <b>liệt kê đáp án rồi kiểm tra</b>, khỏi chia trường hợp. Hai phần độc lập thì <b>nhân</b> số cách.", "With few candidates, <b>list them and test each</b> instead of splitting into cases. Independent parts <b>multiply</b>."], { hr: 3, mr: 6, hn: H.length, mn: M.length, lines: [6] });
    return { answer, steps, T, H, M, big: num(answer) };
  },

  draw(st, g, { T, H, M, big }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const two = (v) => String(v).padStart(2, "0"), u = 44; [...T].forEach((ch, i) => { const x = W / 2 + (i - 2) * u; if (ch === ":") g.text("p" + i, x, y + 26, ":", { size: 26, bold: true, c: "ink" }); else g.box("p" + i, x, y + 26, 38, 42, { t: ch, size: 23, bold: true, r: 8, c: ch === "?" ? "g1" : "g0", fill: "tint", ink: "ink" }); }); y += 54;
    if (st.bad) { const l = T[1] === "?" ? ["24", "…", "29"] : ["2" + T[1]]; note("bn", l.length > 1 ? ["không có những giờ này:", "no such hours:"] : ["không có giờ này:", "no such hour:"], { size: 14 }); chips("bd", l, () => "red#", { min: 40 }); }
    if (st.hr !== undefined) { const c = Math.min(38, (W - 8) / 10), h = 25, grid = (k, nmax, ok, upto, cur) => { for (let v = 0; v < nmax; v++) { const row = Math.floor(v / 10), seen = row < upto, f = seen && ok.includes(v), x = W / 2 + (v % 10 - 4.5) * c, yy = y + row * h + h / 2; g.box(k + v, x, yy, c - 3, h - 3, { t: two(v), size: 13.5, bold: f, r: 5, c: f ? "g2" : seen ? "line" : "g0", fill: f ? "solid" : seen ? "pane" : "tint", ink: f ? undefined : "ink", dim: seen && !f ? .5 : false }); } y += Math.ceil(nmax / 10) * h + 6; };
    note("ht", st.hn !== undefined ? [`giờ khớp: ${st.hn}`, `fitting hours: ${st.hn}`] : ["24 giờ", "24 hours"], { size: 14, bold: true, c: "ink" }); grid("h", 24, H, st.hr); note("mt", st.mn !== undefined ? [`phút khớp: ${st.mn}`, `fitting minutes: ${st.mn}`] : ["60 phút", "60 minutes"], { size: 14, bold: true, c: "ink" }); grid("m", 60, M, st.mr); }
    if (st.done) ans([big, big.replace(/\./g, ",")]);
    g.text("floor", 0, y, "");
  },
};
