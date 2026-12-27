const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2446, Determine if Two Events Have Conflict. Two events miss each other only when one ends before the other starts. HH:MM strings compare in time order, so two string comparisons decide it. Viewers play, pause, step or scrub, switch language, change speed and try random pairs of events within one day.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["13:00", "14:30"], ["12:00", "16:00"]] },
    ex1: { name: ["Chạm nhau một phút", "Touching at one minute"], input: [["01:15", "02:00"], ["02:00", "03:00"]] },
    ex2: { name: ["Tách rời", "Apart"], input: [["14:00", "15:00"], ["10:00", "11:30"]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const t = (m) => String(Math.floor(m / 60)).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0"), ev = () => { const a = r(28, 72), b = a + r(2, 12); return [t(a * 15), t(b * 15)]; }; return [ev(), ev()];
  },
  code: [
    "def haveConflict(event1, event2):",
    "    if event1[1] < event2[0]:",
    "        return False",
    "    if event2[1] < event1[0]:",
    "        return False",
    "    return True",
  ],

  record([E1, E2]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const [a, b] = E1, [c, d] = E2, m = (t) => +t.slice(0, 2) * 60 + +t.slice(3), left = b < c, right = d < a, answer = !(left || right);
    let plain = false; for (let t = m(a); t <= m(b); t++) if (t >= m(c) && t <= m(d)) plain = true; if (plain !== answer) throw new Error("recorded run differs from the minute-by-minute check");
    const from = a > c ? a : c, to = b < d ? b : d, naive = a <= c && c <= b, one = from === to, lo = Math.floor(Math.min(m(a), m(c)) / 60), hi = Math.max(lo + 2, Math.min(24, Math.ceil(Math.max(m(b), m(d)) / 60)));
    push(0, ["Hai sự kiện có trùng giờ không?", "Do the two events overlap?"], ["Cả giờ bắt đầu và giờ kết thúc <b>đều được tính</b>. Chỉ cần chung một phút là đã trùng.", "Both the start and the end time <b>count</b>. Sharing a single minute is already a conflict."], {});
    push(0, answer ? ["Có trùng: true", "They do: true"] : ["Không trùng: false", "They do not: false"], answer ? (one ? [`Chung đúng một thời điểm: <b>${from}</b>.`, `They share exactly one moment: <b>${from}</b>.`] : [`Chung nhau từ <b>${from}</b> đến <b>${to}</b>.`, `They share the time from <b>${from}</b> to <b>${to}</b>.`]) : [`Giữa <b>${left ? b : d}</b> và <b>${left ? c : a}</b> không có sự kiện nào.`, `Nothing happens between <b>${left ? b : d}</b> and <b>${left ? c : a}</b>.`], { both: answer, gap: !answer });
    push(1, ["Chỉ xem sự kiện 2 có bắt đầu trong sự kiện 1?", "Only ask if event 2 starts inside event 1?"], naive === answer ? [`Ở đây ra đúng. Nhưng nếu sự kiện 2 bắt đầu <b>sớm hơn</b> và kéo dài qua sự kiện 1, cách này <b>bỏ sót</b>.`, `It is right here. But if event 2 starts <b>earlier</b> and runs into event 1, this test <b>misses</b> it.`] : [`${c} không nằm trong ${a}–${b} nên cách này nói “không trùng”: <b>sai</b>. Còn nhiều kiểu trùng khác, liệt kê dễ sót.`, `${c} is not within ${a}–${b}, so this test says “no conflict”: <b>wrong</b>. There are more ways to overlap, and a list easily misses one.`], { mark: c, bad: naive !== answer });
    push(1, ["Ý chính: hỏi khi nào không trùng", "Key idea: ask when they do not overlap"], ["Chỉ có <b>hai</b> cách: sự kiện 1 xong trước khi 2 bắt đầu, hoặc 2 xong trước khi 1 bắt đầu. Ngoài ra <b>đều là trùng</b>.", "There are only <b>two</b> ways: event 1 is over before 2 starts, or 2 is over before 1 starts. Anything else <b>is a conflict</b>."], {});
    push(2, ["So thẳng hai chuỗi giờ", "Compare the time strings directly"], [`Giờ luôn viết đủ hai chữ số, nên thứ tự chữ <b>trùng với</b> thứ tự thời gian: “09:59” < “10:00”. Khỏi đổi ra phút.`, `Times always use two digits, so text order <b>is</b> time order: “09:59” < “10:00”. No need for minutes.`], { lines: [0] });
    push(2, [`1 xong trước 2? ${b} < ${c}: ${left ? "đúng" : "sai"}`, `1 over before 2? ${b} < ${c}: ${left ? "yes" : "no"}`], left ? ["Sự kiện 1 đã kết thúc hẳn. Trả về <b>false</b> ngay.", "Event 1 is completely over. Return <b>false</b> at once."] : b === c ? ["Hai giờ <b>bằng nhau</b> thì vẫn chung phút đó, nên dùng dấu < chứ không phải ≤.", "<b>Equal</b> times still share that minute, so use < and not ≤."] : ["Chưa loại được. Hỏi tiếp chiều ngược lại.", "Not ruled out. Ask the other way round."], { x: b, z: c, yes: left, lines: left ? [1, 2] : [1] });
    if (!left) push(2, [`2 xong trước 1? ${d} < ${a}: ${right ? "đúng" : "sai"}`, `2 over before 1? ${d} < ${a}: ${right ? "yes" : "no"}`], right ? ["Sự kiện 2 đã kết thúc trước. Trả về <b>false</b>.", "Event 2 was already over. Return <b>false</b>."] : ["Chiều này cũng không tách rời được.", "They are not separate this way either."], { x: d, z: a, yes: right, lines: right ? [3, 4] : [3] });
    if (answer) push(2, ["Không rơi vào trường hợp nào: trùng", "Neither case holds: a conflict"], [`Phần chung là ${one ? `đúng lúc <b>${from}</b>` : `<b>${from}–${to}</b>`}.`, `The shared part is ${one ? `the moment <b>${from}</b>` : `<b>${from}–${to}</b>`}.`], { both: 1, lines: [5] });
    end(answer ? ["Hai sự kiện trùng giờ: <b>true</b>.", "The events conflict: <b>true</b>."] : ["Hai sự kiện tách rời: <b>false</b>.", "The events are apart: <b>false</b>."], ["Nhiều nhất hai phép so chuỗi ngắn: <b>O(1)</b>.", "At most two short string comparisons: <b>O(1)</b>."], ["Hai đoạn có giao nhau không? <b>Hỏi ngược</b>: khi nào chúng tách rời. Hai đầu được tính thì dùng dấu <.", "Do two intervals meet? <b>Ask the opposite</b>: when are they apart? If the ends count, use <."], { both: answer, gap: !answer, lines: answer ? [5] : left ? [1, 2] : [3, 4] });
    return { answer, steps, a, b, c, d, lo, hi, ma: m(a), mb: m(b), mc: m(c), md: m(d) };
  },

  draw(st, g, { a, b, c, d, lo, hi, ma, mb, mc, md, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const ww = Math.min(W - 48, 560), x0 = (W - ww) / 2, X = (t) => x0 + (t - lo * 60) / ((hi - lo) * 60) * ww, M = { [a]: ma, [b]: mb, [c]: mc, [d]: md }, Y1 = y + 48, Y2 = y + 98, end1 = y + 166, lab = (k, s, e, ts, te, Yy, cc, nm) => { const xs = X(s), xe = X(e), ww2 = Math.max(6, xe - xs), mid = (xs + xe) / 2, t = ts + "–" + te; g.box("e" + k, mid, Yy, ww2, 26, { t: "", r: 5, c: cc, fill: "tint", on: true }); g.text("t" + k, Math.max(92, Math.min(W - 92, mid)), nm === 1 ? Yy - 25 : Yy + 25, [`sự kiện ${nm}: ${t}`, `event ${nm}: ${t}`], { size: 14, bold: true, c: cc }); };
    if (st.both) { const p = X(Math.max(ma, mc)), q = X(Math.min(mb, md)); [Y1, Y2].forEach((v, i) => g.box("bo" + i, (p + q) / 2, v, Math.max(6, q - p), 26, { t: "", r: 5, c: "g2", fill: "solid", layer: 2 })); [p, q].forEach((v, i) => g.line("bl" + i, v, Y1 + 14, v, Y2 - 14, { c: "g2", w: 1.8, dash: true })); }
    if (st.gap) { const p = X(Math.min(mb, md)), q = X(Math.max(ma, mc)); g.box("gp", (p + q) / 2, (Y1 + Y2) / 2, Math.max(6, q - p), Y2 - Y1 + 26, { t: "", r: 5, c: "soft", dash: true, fill: "none", layer: 0 }); }
    lab("a", ma, mb, a, b, Y1, "g0", 1); lab("b", mc, md, c, d, Y2, "g3", 2);
    if (st.mark) { const v = X(M[st.mark]); g.line("mk", v, Y1 - 13, v, Y2 - 14, { c: st.bad ? "red" : "g1", w: 2.6, dash: true, layer: 0 }); g.box("mp", v, Y2, 10, 26, { t: "", r: 4, c: st.bad ? "red" : "g1", fill: "solid" }); }
    if (st.x) [["x", st.x, st.x === b && st.z === c ? Y1 : Y2], ["z", st.z, st.x === b && st.z === c ? Y2 : Y1]].forEach(([k, t, v]) => g.box("c" + k, X(M[t]), v, 10, 28, { t: "", r: 4, c: "g1", fill: "solid", layer: 2 }));
    g.line("ax", x0, end1 - 18, x0 + ww, end1 - 18, { c: "line" }); const hop = Math.ceil((hi - lo) / 6); for (let h = lo; h <= hi; h += hop) { g.line("tk" + h, X(h * 60), end1 - 21, X(h * 60), end1 - 15, { c: "line" }); g.text("th" + h, X(h * 60), end1 - 3, String(h).padStart(2, "0") + ":00", { size: 12.5 }); }
    y = end1 + 12;
    if (st.x) note("q", [`${st.x} < ${st.z}?  ${st.yes ? "Đúng" : "Sai"}`, `${st.x} < ${st.z}?  ${st.yes ? "Yes" : "No"}`], { size: 16, bold: true, c: "g1" });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
