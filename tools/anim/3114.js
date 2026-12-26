const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3114, Latest Time You Can Obtain After Replacing Characters. There are only 720 valid times. Walk back from 11:59 and return the first one that fits the pattern, instead of filling digit by digit. Viewers play, pause, step or scrub, switch language, change speed and try random times with some digits hidden.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["?4:?8"] },
    ex1: { name: ["Mọi chữ số đều ẩn", "Every digit hidden"], input: ["??:??"] },
    ex2: { name: ["Chỉ ẩn hàng chục của phút", "Only the tens of the minutes hidden"], input: ["1?:?4"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const p = (v) => String(v).padStart(2, "0"), t = [...(p(r(0, 11)) + ":" + p(r(0, 59)))]; return [t.map((c, i) => (i !== 2 && r(0, 1) ? "?" : c)).join("")];
  },
  code: [
    "def findLatestTime(self, s):",
    "    for h in range(11, -1, -1):",
    "        for m in range(59, -1, -1):",
    "            t = f\"{h:02d}:{m:02d}\"",
    "            if all(p == \"?\" or p == c for p, c in zip(s, t)):",
    "                return t",
  ],

  record([s]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const pad = (v) => String(v).padStart(2, "0"), fit = (p, v) => [...p].every((c, i) => c === "?" || c === v[i]), hp = s.slice(0, 2), mp = s.slice(3);
    let H = 11; while (H > 0 && !fit(hp, pad(H))) H--;
    let M = 59; while (M > 0 && !fit(mp, pad(M))) M--;
    const answer = pad(H) + ":" + pad(M);
    let plain = ""; for (let v = 0; v < 720; v++) { const t = pad(Math.floor(v / 60)) + ":" + pad(v % 60); if (fit(s, t)) plain = t; }
    if (plain !== answer) throw new Error("recorded run differs from trying all 720 times");
    const big = [..."19:59"], naive = [...s].map((c, i) => (c === "?" ? big[i] : c)).join(""), badN = +naive.slice(0, 2) > 11, tried = (11 - H) * 60 + (59 - M) + 1;
    push(0, ["Điền dấu ? để được giờ muộn nhất", "Fill the ? to get the latest time"], ["Đồng hồ 12 giờ: giờ từ <b>00 đến 11</b>, phút từ <b>00 đến 59</b>. Mỗi dấu ? thay bằng một chữ số.", "A 12-hour clock: hours <b>00 to 11</b>, minutes <b>00 to 59</b>. Replace each ? with one digit."], {});
    push(0, [`Đáp án: ${answer}`, `The answer: ${answer}`], ["Đây là giờ hợp lệ <b>muộn nhất</b> khớp với các chữ số đã cho.", "It is the <b>latest</b> valid time that agrees with the given digits."], { t: answer });
    push(1, ["Mỗi dấu ? cứ lấy chữ số lớn nhất", "Take the largest digit for each ?"], badN ? [`Lấy số lớn nhất có thể đứng ở chỗ đó thì được <b>${naive}</b>, mà không có giờ ${naive.slice(0, 2)}. Hai chữ số của giờ <b>phụ thuộc nhau</b>.`, `The largest digit that can stand at each ? gives <b>${naive}</b>, but there is no hour ${naive.slice(0, 2)}. The two hour digits <b>depend on each other</b>.`] : [`Mỗi dấu ? lấy số lớn nhất thì được ${naive}, ở đây ổn. Nhưng với <b>?4</b> sẽ ra giờ 14: hai chữ số của giờ <b>phụ thuộc nhau</b>.`, `The largest digit at each ? gives ${naive}, fine here. But <b>?4</b> would become hour 14: the two hour digits <b>depend on each other</b>.`], { t: naive, wrong: badN });
    push(1, ["Cả thảy chỉ có 720 thời điểm", "There are only 720 times"], ["12 × 60 = <b>720</b>, quá ít. Cứ lùi từ 11:59 về 00:00, cái <b>đầu tiên</b> khớp mẫu chính là muộn nhất. Khỏi phải chia trường hợp.", "12 × 60 = <b>720</b>, very few. Walk back from 11:59 to 00:00, and the <b>first</b> fit is the latest time. No special cases."], {});
    push(2, ["Bắt đầu từ 11:59", "Start at 11:59"], ["So từng chữ số với mẫu, dấu ? thì khớp với mọi chữ số.", "Compare digit by digit with the pattern. A ? fits any digit."], { t: "11:59", h: 11, lines: [1, 2, 3] });
    if (H < 11) push(2, ["Giờ 11 không khớp mẫu", "Hour 11 does not fit"], [`Mẫu cần ${hp}, nên cả 60 phút của giờ 11 đều hỏng.`, `The pattern wants ${hp}, so all 60 minutes of hour 11 fail.`], { t: "11:59", h: 11, rej: true, cmp: true, lines: [2, 3, 4] });
    if (H < 10) push(2, H < 9 ? [`Giờ 10 xuống ${pad(H + 1)} cũng không khớp`, `Hours 10 down to ${pad(H + 1)} fail too`] : ["Giờ 10 cũng không khớp", "Hour 10 fails too"], ["Mỗi giờ lại qua đủ 60 phút, không phút nào cứu được phần giờ.", "Each hour runs through its 60 minutes, and none can repair the hour."], { t: pad(H + 1) + ":59", h: H + 1, rej: true, cmp: true, lines: [1, 2, 3, 4] });
    push(2, [`Giờ ${pad(H)} khớp với ${hp}`, `Hour ${pad(H)} fits ${hp}`], ["Giữ nguyên phần giờ, chỉ còn dò phút từ 59 lùi lại.", "Keep this hour and walk the minutes back from 59."], { t: pad(H) + ":59", h: H, hit: true, cmp: true, lines: [1, 2, 3, 4] });
    if (M < 59) push(2, M < 58 ? [`Phút 59 xuống ${pad(M + 1)} không khớp`, `Minutes 59 down to ${pad(M + 1)} fail`] : ["Phút 59 không khớp", "Minute 59 fails"], [`Phần phút của mẫu là ${mp}.`, `The minutes in the pattern are ${mp}.`], { t: pad(H) + ":" + pad(M + 1), h: H, hit: true, cmp: true, lines: [2, 3, 4] });
    push(2, [`${answer} khớp mọi chỗ: dừng`, `${answer} fits everywhere: stop`], [`Đây là thời điểm thứ <b>${tried}</b> được thử. Lùi dần nên cái khớp đầu tiên là <b>muộn nhất</b>.`, `This was time number <b>${tried}</b>. Going backwards, the first fit is the <b>latest</b>.`], { t: answer, h: H, hit: true, cmp: true, lines: [4, 5] });
    end([`Giờ muộn nhất: <b>${answer}</b>.`, `The latest time: <b>${answer}</b>.`], ["Nhiều nhất 720 thời điểm, mỗi cái 5 ký tự: <b>O(1)</b>.", "At most 720 times of 5 characters each: <b>O(1)</b>."], ["Số đáp án có thể có <b>nhỏ và cố định</b>? Liệt kê hết theo đúng thứ tự cần tìm, vừa đúng vừa khó sai.", "Is the number of possible answers <b>small and fixed</b>? List them in the order you want. It is correct and hard to get wrong."], { t: answer, h: H, hit: true, cmp: true, lines: [5] });
    return { answer, steps, s };
  },

  draw(st, g, { s, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const o = { idx: false, max: 48, h: 42, size: 22 };
    note("lp", ["mẫu", "pattern"], { size: 13.5 });
    cells("p", [...s], (v) => (v === "?" ? "g3~" : v === ":" ? "line" : "g0"), o);
    if (st.t) {
      note("lt", st.wrong !== undefined ? ["kết quả điền", "filled in"] : st.h === undefined || st.done ? ["đáp án", "answer"] : ["đang thử", "being tried"], { size: 13.5 });
      cells("t", [...st.t], (v, i) => (v === ":" ? "line" : st.wrong && i < 2 ? "red#" : st.cmp ? (s[i] === "?" || s[i] === v ? "g2" : "red#") : st.wrong === undefined && st.h === undefined ? "g2" : "g1"), o);
    }
    if (st.h !== undefined) {
      y += 2;
      note("lh", ["các giờ, thử từ trái sang", "hours, tried from the left"], { size: 13.5 });
      cells("h", Array.from({ length: 12 }, (_, i) => String(11 - i).padStart(2, "0")), (v, i) => (11 - i > st.h ? "red~" : 11 - i === st.h ? (st.hit ? "g2#" : st.rej ? "red#" : "g1") : "line"), { idx: false, max: 40, h: 30, size: 15 });
    }
    if (st.done) ans(answer);
    g.text("floor", 0, y, "");
  },
};
