const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2678, Number of Senior Citizens. Every record has the same fixed layout, so the age is always at positions 11 and 12. Read those two digits and count the ages strictly above 60. Viewers play, pause, step or scrub, switch language, change speed and try random passenger lists.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["7868190130M7522", "5303914400F9211", "9273338290F4010", "1313579440M6036"]] },
    ex1: { name: ["Đúng 60 tuổi", "Exactly 60 years old"], input: [["0000000000M6000"]] },
    ex2: { name: ["Đủ ba loại giới tính", "All three gender letters"], input: [["1234567890O9999", "1234567890M0100", "9876543210F6199"]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 6), () => arr(10, () => r(0, 9)).join("") + "MFO"[r(0, 2)] + String(r(0, 2) ? r(50, 75) : r(1, 99)).padStart(2, "0") + String(r(1, 60)).padStart(2, "0"))];
  },
  code: [
    "count = 0",
    "for d in details:",
    "    age = int(d[11:13])",
    "    if age > 60:",
    "        count += 1",
    "return count",
  ],

  record([D]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = D.length, A = D.map((d) => 10 * Number(d[11]) + Number(d[12])), ok = A.map((a) => a > 60), answer = ok.filter(Boolean).length, ge = A.filter((a) => a >= 60).length, all60 = ge - answer;
    if (answer !== D.filter((d) => parseInt(d.substring(11, 13), 10) >= 61).length) throw new Error("the count differs from substring");
    const pp = (k) => `${k} passenger${es(k)}`;
    push(0, ["Đếm hành khách trên 60 tuổi", "Count the passengers over 60"], ["Mỗi người là một mã <b>15 ký tự</b>: số điện thoại, giới tính, tuổi, số ghế.", "Each passenger is a code of <b>15 characters</b>: phone, gender, age and seat."], { col: 0 });
    push(0, [`Có ${answer} người trên 60 tuổi`, `${pp(answer)} over 60`], [`Các tuổi là ${A.slice(0, 8).join(", ")}${n > 8 ? "…" : ""}. Chỉ đếm tuổi <b>lớn hơn 60</b>.`, `The age${n === 1 ? " is" : "s are"} ${A.slice(0, 8).join(", ")}${n > 8 ? "…" : ""}. Only an age <b>above 60</b> counts.`], { k: n, cnt: answer });
    push(1, ["Bẫy: người đúng 60 tuổi", "The trap: someone aged exactly 60"], all60 ? [`Dùng <b>≥ 60</b> sẽ đếm được ${ge}: sai. Đề hỏi <b>lớn hơn</b> 60, tức là từ 61 trở lên.`, `Using <b>≥ 60</b> would count ${ge}: wrong. The task says <b>more than</b> 60, so 61 and up.`] : ["Ở đây không ai đúng 60 tuổi, nhưng nhớ rằng đề hỏi <b>lớn hơn</b> 60, tức là từ 61 trở lên.", "Nobody here is exactly 60, but the task says <b>more than</b> 60, so 61 and up."], { trap: 1 });
    push(1, ["Tuổi luôn ở cùng một chỗ", "The age is always in the same place"], ["10 ký tự điện thoại, 1 giới tính, rồi <b>2 ký tự tuổi</b> ở vị trí 11 và 12, cuối cùng là 2 ký tự ghế. Không cần tìm kiếm.", "10 characters of phone, 1 of gender, then <b>2 of age</b> at positions 11 and 12, and 2 of seat. No searching needed."], { col: 1 });
    push(2, ["Bắt đầu với bộ đếm bằng 0", "Start with a count of 0"], [n === 1 ? "Chỉ có một mã để đọc." : `Đọc lần lượt ${n} mã.`, n === 1 ? "There is a single code to read." : `Read the ${n} codes one by one.`], { k: 0, cnt: 0, lines: [0] });
    let c = 0; A.forEach((a, i) => { if (ok[i]) c++; push(2, ok[i] ? [`${a} > 60: đếm`, `${a} > 60: count it`] : [`${a} ${a === 60 ? "= 60" : "< 60"}: không đếm`, `${a} ${a === 60 ? "= 60" : "< 60"}: do not count it`], [`Vị trí 11 và 12 là "${D[i][11]}" và "${D[i][12]}": 10 × ${D[i][11]} + ${D[i][12]} = <b>${a}</b>.`, `Positions 11 and 12 hold "${D[i][11]}" and "${D[i][12]}": 10 × ${D[i][11]} + ${D[i][12]} = <b>${a}</b>.`], { k: i + 1, now: i, cnt: c, lines: ok[i] ? [1, 2, 3, 4] : [1, 2, 3] }); });
    push(2, ["Đã đọc hết", "All codes are read"], [`Trả về <b>${answer}</b>.`, `Return <b>${answer}</b>.`], { k: n, cnt: answer, lines: [5] });
    end([`Số người trên 60 tuổi: <b>${answer}</b>.`, `Passengers over 60: <b>${answer}</b>.`], ["Mỗi mã chỉ đọc hai ký tự: <b>O(n)</b> thời gian, <b>O(1)</b> bộ nhớ.", "Two characters are read per code: <b>O(n)</b> time, <b>O(1)</b> memory."], ["Chuỗi có <b>định dạng cố định</b>? Đọc thẳng theo vị trí. Và đọc kỹ đề: <b>lớn hơn</b> hay lớn hơn hoặc bằng.", "Is the format <b>fixed</b>? Read by position. And check the wording: <b>more than</b>, or at least."], { k: n, cnt: answer });
    return { answer, steps, D, A, ok };
  },

  draw(st, g, { D, A, ok, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 6;
    const fld = (j) => (j < 10 ? "g0" : j === 10 ? "g3" : j < 13 ? "g1" : "g4");
    const R = table("t", D.map((d) => [...d]), (v, i, j) => { const age = j === 11 || j === 12; if (st.col) return fld(j) + (age ? "#" : ""); if (st.trap) return age ? (A[i] === 60 ? "red#" : "g1") : "line"; if (st.k === undefined) return "g0"; if (!age) return i === st.now ? "g0" : "line"; return i < st.k ? (ok[i] ? "g2#" : "red") : "g1"; }, { top: Array.from({ length: 15 }, (_, j) => j), h: 32, max: 34, size: 16 });
    y += 6;
    if (st.col) { const w = Math.min(84, (W - 8) / 4), L = [[["điện thoại", "phone"], "g0"], [["giới tính", "gender"], "g3"], [["tuổi", "age"], "g1"], [["ghế", "seat"], "g4"]]; L.forEach(([t, c], i) => g.box("L" + i, W / 2 + (i - 1.5) * w, y + 14, w - 5, 26, { t, size: 13, bold: true, r: 6, c, fill: i === 2 ? "solid" : "tint", ink: i === 2 ? undefined : "ink" })); y += 34; }
    if (st.cnt !== undefined && !st.done) note("c", [`đã đếm: ${st.cnt}`, `counted: ${st.cnt}`], { size: 15, bold: true, c: "g2" });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
