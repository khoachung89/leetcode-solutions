const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3136, Valid Word. One pass sorts every character into vowel, consonant, digit or forbidden. The word is valid when it is long enough, has nothing forbidden, and has at least one vowel and one consonant. Viewers play, pause, step or scrub, switch language, change speed and try random words of 2 to 8 characters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["A3ie7"] },
    ex1: { name: ["Từ hợp lệ", "A valid word"], input: ["Ya1"] },
    ex2: { name: ["Có ký tự cấm", "A forbidden character"], input: ["b4a$n"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const pick = (s) => s[r(0, s.length - 1)]; return [arr(r(2, 8), () => pick(r(0, 14) ? pick(["aeiouAEIOU", "bcdghklmnprstvxBKNT", "0123456789"]) : "@#$")).join("")];
  },
  code: [
    "def isValid(self, word):",
    "    if len(word) < 3: return False",
    "    vowel = consonant = False",
    "    for ch in word:",
    "        if ch.isalpha():",
    "            if ch.lower() in \"aeiou\": vowel = True",
    "            else: consonant = True",
    "        elif not ch.isdigit():",
    "            return False",
    "    return vowel and consonant",
  ],

  record([w]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = w.length, kind = (c) => ("aeiouAEIOU".includes(c) ? "v" : /[a-z]/i.test(c) ? "c" : /[0-9]/.test(c) ? "d" : "x"), K = [...w].map(kind);
    const short = n < 3, bx = K.indexOf("x"), stop = short ? 0 : bx < 0 ? n : bx + 1, V = K.slice(0, stop).includes("v"), C = K.slice(0, stop).includes("c");
    const answer = !short && bx < 0 && V && C;
    if (answer !== (/^[a-z0-9]{3,}$/i.test(w) && /[aeiou]/i.test(w) && /[b-df-hj-np-tv-z]/i.test(w))) throw new Error("recorded run differs from the patterns");
    const nm = { v: ["nguyên âm", "a vowel"], c: ["phụ âm", "a consonant"], d: ["chữ số", "a digit"], x: ["ký tự cấm", "forbidden"] };
    const why = short ? [`chỉ có ${n} ký tự`, `only ${n} character${es(n)}`] : bx >= 0 ? [`có ký tự cấm ${w[bx]}`, `it contains the forbidden ${w[bx]}`] : !V ? ["không có nguyên âm nào", "it has no vowel"] : ["không có phụ âm nào", "it has no consonant"];
    const full = { len: short ? 0 : 1, bad: short ? -1 : bx < 0 ? 1 : 0, v: short || bx >= 0 && !V ? -1 : +V, c: short || bx >= 0 && !C ? -1 : +C };
    const digs = K.filter((k) => k === "d").length;
    push(0, ["Thế nào là một từ hợp lệ?", "What makes a word valid?"], ["Dài từ <b>3</b> ký tự, chỉ gồm chữ cái và chữ số, có ít nhất <b>một nguyên âm</b> và <b>một phụ âm</b>.", "At least <b>3</b> characters, only letters and digits, with at least <b>one vowel</b> and <b>one consonant</b>."], { k: 0 });
    push(0, answer ? ["Đáp án: hợp lệ", "The answer: valid"] : [`Đáp án: không hợp lệ`, `The answer: not valid`], answer ? ["Cả bốn điều kiện đều đạt.", "All four conditions hold."] : [`Lý do: ${why[0]}.`, `The reason: ${why[1]}.`], { k: stop, f: full });
    push(1, ["Không phải nguyên âm thì là phụ âm?", "Not a vowel, so a consonant?"], digs ? [`Từ này có <b>${digs}</b> chữ số. Hiểu như vậy thì ${w[K.indexOf("d")]} thành phụ âm, ${!short && bx < 0 && V && !C ? "và từ được chấm <b>hợp lệ</b>: sai" : "dễ chấm sai"}.`, `This word has <b>${digs}</b> digit${es(digs)}. Read that way, ${w[K.indexOf("d")]} becomes a consonant ${!short && bx < 0 && V && !C ? "and the word passes as <b>valid</b>: wrong" : "and mistakes creep in"}.`] : ["Từ này không có chữ số nên chưa lộ. Với <b>ae1</b>, số 1 sẽ bị tính là phụ âm: sai.", "No digits here, so it does not show. In <b>ae1</b> the 1 would count as a consonant: wrong."], { k: 0, dig: true });
    push(1, ["Xếp mỗi ký tự vào một trong bốn nhóm", "Sort each character into one of four groups"], ["<b>Nguyên âm</b>, <b>phụ âm</b>, <b>chữ số</b> hoặc <b>bị cấm</b>. Chữ hoa như A, E cũng là nguyên âm. Một lượt là biết hết.", "<b>Vowel</b>, <b>consonant</b>, <b>digit</b> or <b>forbidden</b>. Capitals such as A and E are vowels too. One pass tells it all."], { k: 0 });
    const f = { len: +!short, bad: -1, v: -1, c: -1 };
    push(2, short ? [`Dài ${n}, ngắn hơn 3: dừng`, `Length ${n}, below 3: stop`] : [`Dài ${n}, từ 3 trở lên: ổn`, `Length ${n}, at least 3: fine`], short ? ["Không cần xem ký tự nào nữa.", "No need to look at any character."] : ["Giờ đi qua từng ký tự.", "Now go through the characters."], { k: 0, f: { ...f }, lines: short ? [1] : [1, 2] });
    for (let i = 0; i < stop; i++) {
      const k = K[i], first = (k === "v" || k === "c") && f[k] < 0;
      if (k === "x") f.bad = 0; else if (k !== "d") f[k] = 1;
      push(2, [`${w[i]} là ${nm[k][0]}`, `${w[i]} is ${nm[k][1]}`], k === "x" ? ["Gặp ký tự cấm là <b>dừng ngay</b>.", "A forbidden character: <b>stop at once</b>."] : k === "d" ? ["Được phép có, nhưng <b>không tính</b> là nguyên âm hay phụ âm.", "Allowed, but it counts as <b>neither</b> vowel nor consonant."] : first ? [`Đánh dấu: <b>đã có ${nm[k][0]}</b>.`, `Mark it: <b>we have ${nm[k][1]}</b>.`] : [`Đã có ${nm[k][0]} từ trước, không đổi gì.`, `We already had ${nm[k][1]}, nothing changes.`], { k: i + 1, now: i, f: { ...f }, lines: k === "v" ? [3, 4, 5] : k === "c" ? [3, 4, 6] : k === "d" ? [3, 7] : [7, 8] });
    }
    if (!short && bx < 0) push(2, answer ? ["Hết từ: có cả hai loại", "End of the word: both kinds seen"] : [`Hết từ: thiếu ${V ? "phụ âm" : "nguyên âm"}`, `End of the word: no ${V ? "consonant" : "vowel"}`], answer ? ["Có nguyên âm, có phụ âm, không có ký tự cấm.", "A vowel, a consonant, and nothing forbidden."] : ["Phải có <b>cả hai</b> mới hợp lệ.", "It takes <b>both</b> to be valid."], { k: stop, f: full, lines: [9] });
    end(answer ? ["Đạt cả bốn điều kiện: <b>true</b>.", "All four conditions hold: <b>true</b>."] : [`Không hợp lệ vì ${why[0]}: <b>false</b>.`, `Not valid, ${short ? "" : "because "}${why[1]}: <b>false</b>.`], ["Mỗi ký tự xem một lần: <b>O(n)</b>, bộ nhớ <b>O(1)</b>.", "Each character is looked at once: <b>O(n)</b> time, <b>O(1)</b> memory."], ["Nhiều điều kiện về từng ký tự? <b>Phân nhóm</b> trong một lượt và bật cờ. Cẩn thận nhóm \"còn lại\": nó hay lẫn thứ không mong muốn.", "Many conditions on single characters? <b>Classify</b> in one pass and set flags. Beware of \"everything else\": it often hides unwanted items."], { k: stop, f: full, lines: short ? [1] : bx >= 0 ? [8] : [9] });
    return { answer, steps, w, K };
  },

  draw(st, g, { w, K, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const col = { v: "g0", c: "g3", d: "g4", x: "red" };
    cells("w", [...w], (v, i) => (i === st.now ? col[K[i]] + "#!" : i < st.k || (st.dig && K[i] === "d") ? col[K[i]] : "line"), { max: 52, h: 42, size: 20 });
    chips("lg", [["nguyên âm", "vowel"], ["phụ âm", "consonant"], ["chữ số", "digit"], ["bị cấm", "forbidden"]], (v, i) => ["g0", "g3", "g4", "red"][i], { h: 22, size: 12.5 });
    y += 6;
    const F = st.f || { len: -1, bad: -1, v: -1, c: -1 };
    [["len", ["dài từ 3 ký tự", "3 characters or more"]], ["bad", ["không có ký tự cấm", "nothing forbidden"]], ["v", ["có nguyên âm", "has a vowel"]], ["c", ["có phụ âm", "has a consonant"]]].forEach(([k, t]) => {
      const bw = Math.min(W - 12, 300), v = F[k];
      g.box("f" + k, W / 2, y + 15, bw, 27, { t: "", r: 6, ...look(v < 0 ? "line" : v ? "g2" : "red") });
      g.text("ft" + k, W / 2 - bw / 2 + 12, y + 15, t, { size: 14, a: "start", c: "ink" });
      g.text("fv" + k, W / 2 + bw / 2 - 12, y + 15, v < 0 ? (st.done ? g.t(["không xét", "not checked"]) : "?") : v ? g.t(["đạt", "yes"]) : g.t(["hỏng", "no"]), { size: 14, bold: true, a: "end", c: v < 0 ? "soft" : v ? "g2" : "red" });
      y += 32;
    });
    y += 4;
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
