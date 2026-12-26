const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4116, Assign Umbrella on Rainy Days. Alice only ever needs the umbrella on a day when Bob needs it too, so each day is one of three cases and two counters settle the shared ones. Viewers play, pause, step or scrub, switch language, change speed and try random weather lists of 3 to 7 days.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 0, 1, 1, 1, 1]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 1, 0, 1, 1]] },
    ex1: { name: ["Trời nắng suốt", "Dry all along"], input: [[0, 0, 0]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 7), () => (r(0, 3) ? 1 : 0))];
  },
  code: [
    "alice = bob = 0",
    "for i in range(n):",
    "    need_bob = rain[i] == 1",
    "    need_alice = need_bob and i+1 < n and rain[i+1] == 1",
    "    if need_alice and alice <= bob:",
    "        res.append(\"Alice\"); alice += 1",
    "    elif need_bob:",
    "        res.append(\"Bob\"); bob += 1",
    "    else: res.append(\"None\")",
    "return res",
  ],

  record([rain]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = rain.length, sm = n <= 10, S = [], answer = []; let a = 0, b = 0;
    rain.forEach((v, i) => { const nb = v === 1, na = nb && rain[i + 1] === 1, a0 = a, b0 = b, who = na && a <= b ? "Alice" : nb ? "Bob" : "None"; if (who === "Alice") a++; if (who === "Bob") b++; answer.push(who); S.push({ i, nb, na, a0, b0, who, a, b }); });
    answer.forEach((w, i) => { const c = (x) => answer.slice(0, i).filter((q) => q === x).length, both = rain[i] && rain[i + 1]; if (w !== (!rain[i] ? "None" : !both || c("Alice") > c("Bob") ? "Bob" : "Alice")) throw new Error("recorded run breaks a rule on day " + i); });
    let turn = 0; const alt = rain.map((v, i) => (!v ? "None" : rain[i + 1] ? (turn++ % 2 ? "Bob" : "Alice") : "Bob")), k = alt.findIndex((x, i) => x !== answer[i]), wet = rain.filter((x) => x).length;
    push(0, ["Một chiếc ô, hai người", "One umbrella, two people"], ["<b>Bob</b> cần ô mọi ngày mưa. <b>Alice</b> chỉ cần khi hôm nay mưa <b>và mai cũng mưa</b>. Cả hai cùng cần thì ai <b>nhận ít lần hơn</b> được ô, bằng nhau thì Alice.", "<b>Bob</b> needs it on every rainy day. <b>Alice</b> needs it only if it rains today <b>and tomorrow</b>. If both do, whoever <b>has had it fewer times</b> gets it; Alice wins ties."], { f: 0, a: 0, b: 0 });
    push(0, wet ? [`Alice ${a} lần, Bob ${b} lần`, `Alice ${a} time${es(a)}, Bob ${b} time${es(b)}`] : ["Không ai cần ô", "Nobody needs it"], [wet ? "Hàng dưới cho biết mỗi ngày ai nhận ô. Dấu – là không ai cần." : "Không ngày nào mưa, nên ngày nào cũng là None.", wet ? "The lower row says who gets it each day. A dash means nobody needs it." : "It never rains, so every day is None."], { f: n, a, b });
    push(1, k >= 0 ? ["Cứ lần lượt Alice, Bob thì sai", "Simply taking turns goes wrong"] : ["Đừng chỉ chia lần lượt", "Do not simply take turns"], k >= 0 ? [`Ở ngày ${k}, luân phiên cho ${alt[k]}, đúng ra là <b>${answer[k]}</b>. Những ngày <b>Bob dùng một mình</b> cũng tính là đã nhận.`, `On day ${k} taking turns picks ${alt[k]}, but it should be <b>${answer[k]}</b>. Days when <b>Bob uses it alone</b> count as well.`] : ["Những ngày <b>Bob dùng một mình</b> cũng tính là đã nhận, nên phải <b>đếm</b> chứ không luân phiên.", "Days when <b>Bob uses it alone</b> count as well, so keep <b>counts</b> instead of alternating."], k >= 0 ? { f: n, alt: 1, k } : { f: 0, a: 0, b: 0 });
    push(1, ["Chỉ có ba tình huống", "There are only three cases"], ["Alice cần thì hôm nay chắc chắn mưa, nên Bob cũng cần. Vậy: <b>không ai</b>, <b>chỉ Bob</b>, hoặc <b>cả hai</b>. Giữ hai số đếm là đủ.", "If Alice needs it, it rains today, so Bob does too. That leaves <b>nobody</b>, <b>only Bob</b>, or <b>both</b>. Two counters are enough."], { f: 0, a: 0, b: 0, lines: [0] });
    S.forEach((s) => push(2, !s.nb ? [`Ngày ${s.i}: nắng, không ai cần`, `Day ${s.i}: dry, nobody needs it`] : !s.na ? [`Ngày ${s.i}: chỉ Bob cần`, `Day ${s.i}: only Bob needs it`] : [`Ngày ${s.i}: cả hai cần, ${s.who} được`, `Day ${s.i}: both need it, ${s.who} gets it`], !s.nb ? ["Hai số đếm giữ nguyên.", "Both counts stay as they are."] : !s.na ? [s.i === n - 1 ? "Ngày cuối, không có ngày mai để Alice lo." : "Hôm nay mưa nhưng mai nắng, Alice không cần.", s.i === n - 1 ? "It is the last day, so Alice has no tomorrow to plan for." : "Rain today but dry tomorrow, so Alice does not need it."] : [`Mai cũng mưa. Alice ${s.a0} lần, Bob ${s.b0} lần: ${s.a0 === s.b0 ? "<b>hòa thì Alice</b>" : `<b>${s.who} ít hơn</b>`}.`, `Rain tomorrow too. Alice ${s.a0}, Bob ${s.b0}: ${s.a0 === s.b0 ? "<b>a tie goes to Alice</b>" : `<b>${s.who} has fewer</b>`}.`], { i: s.i, f: s.i + 1, a: s.a, b: s.b, lines: s.who === "Alice" ? [2, 3, 4, 5] : s.nb ? [2, 3, 6, 7] : [2, 3, 8] }));
    end([wet ? `Alice nhận <b>${a}</b> lần, Bob nhận <b>${b}</b> lần.` : "Mọi ngày đều là <b>None</b>.", wet ? `Alice gets it <b>${a}</b> time${es(a)}, Bob <b>${b}</b>.` : "Every day is <b>None</b>."], ["Mỗi ngày nhìn hôm nay, ngày mai và hai số đếm: <b>O(n)</b>.", "Each day looks at today, tomorrow and two counters: <b>O(n)</b>."], ["Bài mô phỏng: <b>liệt kê hết các tình huống</b> trước, thường ít hơn mình tưởng.", "For a simulation, <b>list all the cases</b> first. There are often fewer than you expect."], { f: n, a, b, lines: [9] });
    return { answer, steps, rain, n, sm, alt };
  },

  draw(st, g, { rain, n, sm, alt, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(danh sách dài, không vẽ)", "(list too long to draw)"]); else {
    y += 4; const L = st.alt ? alt : answer, C = { Alice: "g3", Bob: "g0", None: "line" };
    note("n1", ["thời tiết từng ngày", "weather of each day"], { size: 13.5 }); const R = cells("w", rain.map((v) => (v ? ["mưa", "rain"] : ["nắng", "dry"])), (v, i) => (i === st.i ? "g1#" : st.i !== undefined && i === st.i + 1 ? "g1" : rain[i] ? "g4" : "line"), { max: 58, h: 36, size: 15 });
    note("n2", st.alt ? ["nếu chia lần lượt", "if they take turns"] : ["ai nhận ô", "who gets the umbrella"], { size: 13.5 }); cells("r", L.map((v, i) => (i < st.f ? (v === "None" ? "–" : v) : "")), (v, i) => (i >= st.f ? "line" : st.alt && v !== "–" && L[i] !== answer[i] ? "red#" : C[L[i]] + (i === st.i && v !== "–" ? "#" : "")), { max: 58, h: 36, size: 15, idx: false });
    if (st.a !== undefined) { y += 6; [["Alice", st.a, "g3"], ["Bob", st.b, "g0"]].forEach(([t, v, c], q) => { const yy = y + 14 + q * 30; g.text("cn" + q, 10, yy, t + ": " + v, { size: 15, bold: true, c, a: "start" }); for (let j = 0; j < v; j++) g.box("p" + q + "_" + j, 92 + j * 24, yy, 19, 19, { t: "", r: 5, c, fill: "solid" }); }); y += 62; } else y += 68; }
    if (st.done) ans(sm ? answer.map((x) => (x === "None" ? "–" : x)).join(", ") : ["xem danh sách", "see the list"]);
    g.text("floor", 0, y, "");
  },
};
