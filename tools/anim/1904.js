const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1904, The Number of Full Rounds You Have Played. Turn both times into minutes on one straight line. Round the login up and the logout down to a multiple of 15, and the full rounds are the quarters in between. Viewers play, pause, step or scrub, switch language, change speed and try random login and logout times.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["09:32", "10:50"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["09:31", "10:14"] },
    ex1: { name: ["Qua nửa đêm", "Past midnight"], input: ["23:40", "00:20"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const f = (v) => String(Math.floor(v / 60)).padStart(2, "0") + ":" + String(v % 60).padStart(2, "0"), a = r(0, 1439); let b = r(0, 1) ? (a + r(1, 120)) % 1440 : r(0, 1439); if (a === b) b = (b + 7) % 1440; return [f(a), f(b)];
  },
  code: [
    ["vào, ra = giờ đổi thành số phút từ nửa đêm", "start, finish = the times in minutes after midnight"],
    ["ra < vào:     ra + 1.440          (chơi qua nửa đêm)", "finish < start:     finish + 1,440          (played past midnight)"],
    ["đầu = vào / 15, làm tròn lên", "first = start / 15, rounded up"],
    ["cuối = ra / 15, làm tròn xuống", "last = finish / 15, rounded down"],
    ["trả về cuối − đầu,     không nhỏ hơn 0", "return last − first,     but at least 0"],
  ],

  record([L, O]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const mn = (t) => +t.slice(0, 2) * 60 + +t.slice(3), hh = (v) => String(Math.floor((v % 1440) / 60)).padStart(2, "0") + ":" + String(v % 60).padStart(2, "0"), a = mn(L), b0 = mn(O), over = b0 < a, b = over ? b0 + 1440 : b0, f = Math.ceil(a / 15), l = Math.floor(b / 15), answer = Math.max(0, l - f), na = Math.floor((b - a) / 15);
    const k0 = Math.floor(a / 15), k1 = Math.max(k0 + 1, Math.ceil(b / 15)), all = Array.from({ length: k1 - k0 + 1 }, (_, i) => k0 + i), tk = all.length <= 9 ? all : [...all.slice(0, 4), ...all.slice(-4)];
    push(0, ["Mỗi 15 phút mở một ván", "A new round every 15 minutes"], [`Ván mở ở phút :00, :15, :30, :45. Vào lúc <b>${L}</b>, ra lúc <b>${O}</b>. Chơi được mấy ván <b>trọn vẹn</b>?`, `Rounds start at :00, :15, :30, :45. In at <b>${L}</b>, out at <b>${O}</b>. How many <b>full</b> rounds?`], {});
    push(0, [`${num(answer)} ván trọn vẹn`, `${numE(answer)} full round${es(answer)}`], ["Tính từ mốc đầu tiên sau khi vào tới mốc cuối cùng trước khi ra.", "From the first mark after login to the last mark before logout."], { rd: true });
    push(1, ["Lấy số phút chơi chia 15?", "Divide the minutes played by 15?"], na !== answer ? [`${num(b - a)} phút, chia 15 được <b>${num(na)}</b>, nhưng thật ra chỉ có ${num(answer)}: hai đầu là <b>ván dở dang</b>.`, `${numE(b - a)} minute${es(b - a)} over 15 gives <b>${numE(na)}</b>, but the truth is ${numE(answer)}: the ends are <b>unfinished rounds</b>.`] : ["Ở đây ra đúng, nhưng hai đầu là <b>ván dở dang</b> nên cách này có thể thừa một ván.", "Right here, but the ends are <b>unfinished rounds</b>, so this may count one too many."], { ends: true, bad: na !== answer });
    push(2, over ? ["Ra trước giờ vào: qua nửa đêm", "Out before in: past midnight"] : ["Đổi ra số phút", "Convert to minutes"], [over ? `${L} là ${num(a)}, ${O} là ${num(b0)}. Cộng 1.440 phút cho giờ ra: <b>${num(b)}</b>.` : `${L} là phút <b>${num(a)}</b>, ${O} là phút <b>${num(b)}</b>. Từ đây chỉ còn là hai số trên một trục thẳng.`, over ? `${L} is ${numE(a)}, ${O} is ${numE(b0)}. Add 1,440 minutes to the logout: <b>${numE(b)}</b>.` : `${L} is minute <b>${numE(a)}</b>, ${O} is minute <b>${numE(b)}</b>. Now they are just two numbers on a line.`], { lines: [0, 1] });
    push(2, [`Vào: làm tròn lên ${hh(f * 15)}`, `Login: round up to ${hh(f * 15)}`], [f * 15 === a ? "Vào đúng mốc nên kịp luôn ván đó." : "Ván đang chạy đã lỡ, phải <b>chờ mốc kế tiếp</b>.", f * 15 === a ? "Exactly on a mark, so that round counts." : "The running round is missed, so <b>wait for the next mark</b>."], { f: true, lines: [2] });
    push(2, [`Ra: làm tròn xuống ${hh(l * 15)}`, `Logout: round down to ${hh(l * 15)}`], [l * 15 === b ? "Ra đúng mốc nên ván cuối vẫn trọn vẹn." : "Ván cuối chưa xong thì <b>không tính</b>.", l * 15 === b ? "Exactly on a mark, so the last round is complete." : "The last unfinished round <b>doesn’t count</b>."], { f: true, l: true, lines: [3] });
    push(2, [l < f ? "Hai mốc vượt qua nhau: 0 ván" : `${num(l)} − ${num(f)} = ${num(answer)}`, l < f ? "The marks cross: 0 rounds" : `${numE(l)} − ${numE(f)} = ${numE(answer)}`], [l < f ? `${num(l)} − ${num(f)} là số âm: cả buổi nằm gọn trong một ván, nên trả về <b>0</b>.` : "Đếm số khoảng 15 phút giữa hai mốc.", l < f ? `${numE(l)} − ${numE(f)} is negative: the session fits inside one round, so return <b>0</b>.` : "Count the quarters between the two marks."], { f: true, l: true, rd: true, lines: [4] });
    end([`Chơi được <b>${num(answer)}</b> ván trọn vẹn.`, `<b>${numE(answer)}</b> full round${es(answer)} played.`], ["Vài phép tính: <b>O(1)</b>.", "A few operations: <b>O(1)</b>."], ["Đếm khối trọn vẹn trong một đoạn? <b>Đầu làm tròn lên, cuối làm tròn xuống</b>.", "Counting whole blocks in a range? <b>Round the start up and the end down</b>."], { rd: true, lines: [4] });
    return { answer, steps, L, O, a, b, tk, tl: tk.map((k) => hh(k * 15)), brk: all.length > 9, f: f, l: l, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { L, O, a, b, tk, tl, brk, f, l, out, outE }) {
    const { W } = g;
    let y = 0;
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const c = tk.length, x0 = 28, x1 = W - 28, gp = brk ? 5 : 0, u = (x1 - x0 - gp * 6) / (c - 1), xs = tk.map((_, i) => x0 + i * u + (brk && i >= 4 ? gp * 6 : 0)), at = (t) => { const v = t / 15; for (let i = 0; i + 1 < c; i++) if (tk[i + 1] === tk[i] + 1 && v >= tk[i] && v <= tk[i + 1]) return xs[i] + (v - tk[i]) * (xs[i + 1] - xs[i]); return x1; }, ya = y + 96, XA = at(a), XB = at(b); for (let i = 0; i + 1 < c; i++) { const con = tk[i + 1] === tk[i] + 1, full = tk[i] >= f && tk[i + 1] <= l, part = !full && tk[i + 1] * 15 > a && tk[i] * 15 < b; if (!con) { g.text("gap", (xs[i] + xs[i + 1]) / 2, ya - 19, "…", { size: 18, bold: true, c: "soft" }); continue; } g.box("q" + i, (xs[i] + xs[i + 1]) / 2, ya - 19, xs[i + 1] - xs[i] - 2, 30, { t: st.rd && full ? "✓" : st.ends && part ? "✗" : "", size: 15, bold: true, r: 4, c: st.rd && full ? "g2" : st.ends && part ? "red" : "line", fill: (st.rd && full) || (st.ends && part) ? "tint" : "pane", layer: 0 }); }
    g.line("ax", x0 - 8, ya, x1 + 8, ya, { c: "soft", w: 1.8 }); tk.forEach((k, i) => { const F = st.f && k === f, E = st.l && k === l; g.line("t" + i, xs[i], ya - 5, xs[i], ya + 5, { c: F ? "g2" : E ? "g3" : "ink", w: F || E ? 4 : 1.6 }); const nar = u < 42; g.text("n" + i, xs[i], ya + 17 + (nar && i % 2 ? 16 : 0), tl[i], { size: 13, bold: F || E, c: F ? "g2" : E ? "g3" : "soft" }); });
    g.line("s", XA, ya - 44, XB, ya - 44, { c: "g1", w: 5 }); g.line("sa", XA, ya - 52, XA, ya - 2, { c: "g1", w: 2.4 }); g.line("sb", XB, ya - 52, XB, ya - 2, { c: "g1", w: 2.4 }); const lx = Math.max(38, Math.min(XA, W - 96)), rx = Math.min(W - 38, Math.max(XB, lx + 62)); g.text("la", lx, ya - 78, ["vào", "in"], { size: 13, c: "g1" }); g.text("lb", rx, ya - 78, ["ra", "out"], { size: 13, c: "g1" }); g.text("va", lx, ya - 62, L, { size: 15, bold: true, c: "g1" }); g.text("vb", rx, ya - 62, O, { size: 15, bold: true, c: "g1" }); y = ya + 46;
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
