const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4080, Design Bus Seat Booking System. A bus seat costs 1 second to book, but a window seat costs 3 if the middle seat beside it is taken. Each seat keeps the price it was booked at, so both totals are always ready. Viewers play, pause, step or scrub, switch language, change speed and try random bookings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["BusBooking", "toggle", "toggle", "getTotalTime", "getMinTime", "toggle", "toggle", "toggle", "getTotalTime", "getMinTime"], [[3], ["B1"], ["A1"], [], [], ["D2"], ["C2"], ["B1"], [], []]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["BusBooking", "toggle", "toggle", "getTotalTime", "getMinTime", "toggle", "toggle", "getTotalTime", "getMinTime"], [[3], ["B3"], ["A3"], [], [], ["C3"], ["D3"], [], []]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(2, 3), o = ["BusBooking"], a = [[n]]; for (let q = r(4, 8); q--;) { o.push("toggle"); a.push(["ABCD"[r(0, 3)] + r(1, n)]); } o.push("getTotalTime", "getMinTime"); a.push([], []); return [o, a];
  },
  code: [
    ["phí = {}, tổng = 0", "cost = {}, total = 0"],
    ["toggle(ghế):", "toggle(seat):"],
    ["    ghế đang đặt: tổng −= phí[ghế], xóa ghế", "    seat is booked: total −= cost[seat], remove it"],
    ["    còn trống: phí[ghế] = 3 nếu là ghế cửa sổ và ghế giữa bên cạnh đã đặt, không thì 1", "    free: cost[seat] = 3 if a window seat whose middle neighbour is booked, else 1"],
    ["               tổng += phí[ghế]", "           total += cost[seat]"],
    ["getTotalTime(): return tổng", "getTotalTime(): return total"],
    ["getMinTime(): return số ghế đang đặt", "getMinTime(): return number of booked seats"],
  ],

  record([ops, args]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const N = args[0][0], cost = {}, answer = [], log = []; let tot = 0; const near = { A: "B", D: "C" }, mid = [];
    ops.forEach((op, q) => { let out = null; const s = args[q][0], e = { q, op, s }; if (op === "toggle") { if (cost[s]) { tot -= cost[s]; e.off = cost[s]; delete cost[s]; } else { const w = near[s[0]], hit = w && cost[w + s.slice(1)]; cost[s] = hit ? 3 : 1; tot += cost[s]; e.on = cost[s]; e.w = hit ? w + s.slice(1) : ""; e.win = !!w; } } else if (op === "getTotalTime") out = tot; else if (op === "getMinTime") out = Object.keys(cost).length; else e.first = true; answer.push(out); if (q < 40) log.push({ ...e, out, tot, C: { ...cost } }); });
    const z = log.at(-1), pay = log.find((l) => l.on === 3);
    push(0, ["Mỗi hàng bốn ghế", "Four seats per row"], ["A và D sát cửa sổ, B và C ở giữa. Đặt một ghế mất <b>1 giây</b>. Riêng ghế cửa sổ mất <b>3 giây</b> nếu ghế giữa bên cạnh đã có người.", "A and D are by the window, B and C in the middle. Booking takes <b>1 second</b>, but a window seat takes <b>3</b> if the middle seat beside it is taken."], { C: {}, tot: 0 });
    push(0, ["Hai câu hỏi", "Two questions"], ["<b>getTotalTime</b>: các ghế đang đặt đã tốn bao nhiêu giây. <b>getMinTime</b>: nếu được chọn thứ tự đặt thì ít nhất bao nhiêu giây.", "<b>getTotalTime</b>: seconds spent on the seats now booked. <b>getMinTime</b>: the least possible if we could choose the order."], { C: {}, tot: 0 });
    push(1, ["Mỗi lần hỏi thì tính lại từ đầu?", "Replay everything at each question?"], ["Với 100.000 lệnh là tới <b>10 tỉ</b> bước. Hãy giữ sẵn kết quả.", "For 100,000 calls that is up to <b>10 billion</b> steps. Keep the result ready instead."], { C: {}, tot: 0 });
    push(2, ["Phí được chốt lúc đặt", "The price is fixed at booking"], ["Ghế khác thay đổi về sau <b>không làm đổi</b> phí đã trả. Nên chỉ cần ghi phí của từng ghế và một tổng.", "Later changes to other seats <b>do not alter</b> a price already paid. So store each seat's price and one total."], { C: {}, tot: 0, lines: [0] });
    push(2, ["Ít nhất luôn là 1 giây mỗi ghế", "The minimum is always 1 per seat"], ["Đặt hết ghế cửa sổ trước rồi mới tới ghế giữa thì <b>không ai bị phạt</b>. Vậy số giây ít nhất = <b>số ghế đang đặt</b>.", "Book every window seat before the middle ones and <b>nobody pays extra</b>. So the minimum = <b>the number of booked seats</b>."], { C: {}, tot: 0, lines: [6] });
    log.slice(1).forEach((l) => { const n = Object.keys(l.C).length; push(2, l.on ? [`Đặt ghế ${l.s}: ${l.on} giây`, `Book ${l.s}: ${l.on} second${es(l.on)}`] : l.off ? [`Hủy ghế ${l.s}: trả lại ${l.off} giây`, `Cancel ${l.s}: give back ${l.off} second${es(l.off)}`] : [`${l.op}() → ${l.out}`, `${l.op}() → ${l.out}`], l.on ? [`${l.w ? `Ghế giữa ${l.w} đã có người, nên tốn <b>3</b>.` : l.win ? "Ghế cửa sổ, ghế giữa bên cạnh còn trống: <b>1</b>." : "Ghế giữa luôn tốn <b>1</b>."} Tổng ${l.tot}.`, `${l.w ? `The middle seat ${l.w} is taken, so it costs <b>3</b>.` : l.win ? "A window seat with a free middle neighbour: <b>1</b>." : "A middle seat always costs <b>1</b>."} Total ${l.tot}.`] : l.off ? [`Trừ đúng phí đã ghi của ghế này. Tổng ${l.tot}.`, `Subtract exactly the price stored for it. Total ${l.tot}.`] : l.op === "getTotalTime" ? [`Đọc tổng đang giữ: <b>${l.out}</b>.`, `Read the stored total: <b>${l.out}</b>.`] : [`Đang có ${n} ghế được đặt: <b>${l.out}</b>.`, `${n} seat${n === 1 ? " is" : "s are"} booked: <b>${l.out}</b>.`], { ...l, lines: l.on ? [1, 3, 4] : l.off ? [1, 2] : l.op === "getTotalTime" ? [5] : [6] }); });
    end(["Mỗi lệnh đã có câu trả lời ngay.", "Every call was answered at once."], ["Mỗi lệnh <b>O(1)</b>.", "Each call is <b>O(1)</b>."], ["Trước khi viết cấu trúc phức tạp, hãy hỏi <b>điều gì đã chốt và không đổi nữa</b>. Phần đó chỉ cần cộng dồn.", "Before building something complex, ask <b>what is fixed for good</b>. That part only needs a running sum."], { C: z.C, tot: z.tot, q: 99 });
    return { answer, steps, ops, args, N };
  },

  draw(st, g, { ops, args, N, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const R = Math.min(N, 4), seats = Array.from({ length: R }, (_, i) => ["A", "B", null, "C", "D"].map((c) => (c ? c + (i + 1) : null)));
    note("cap", ["số trong ghế: phí đã trả", "number in a seat: the price paid"]); table("s", seats.map((r) => r.map((s) => (s ? (st.C[s] ? `${s}: ${st.C[s]}` : s) : null))), (v, i, j) => { const s = seats[i][j]; return s === st.s && !st.done ? (st.on === 3 ? "red!" : st.on ? "g2!" : "g1!") : st.C[s] === 3 ? "red" : st.C[s] ? "g2" : s === st.w && s ? "g1" : ""; }, { max: 62, h: 40, size: 16, top: [["cửa sổ", "window"], ["giữa", "middle"], "", ["giữa", "middle"], ["cửa sổ", "window"]], side: seats.map((_, i) => i + 1), sw: 18 });
    const cnt = Object.keys(st.C).length; chips("t", [[`tổng ${st.tot} giây`, `total ${st.tot} s`], [`ít nhất ${cnt} giây`, `minimum ${cnt} s`]], (v, i) => (i ? "g0" : "g2")); note("cn", ["các lệnh", "the calls"]);
    chips("c", ops.slice(1).map((o, i) => (o === "toggle" ? args[i + 1][0] : `${o === "getTotalTime" ? "total" : "min"}${st.q > i ? " → " + answer[i + 1] : ""}`)), (v, i) => (i + 1 === st.q ? "g0!" : st.q > i + 1 ? (ops[i + 1] === "toggle" ? "" : "g2") : "-"), { size: 13.5, h: 26 });
    g.text("floor", 0, y, "");
  },
};
