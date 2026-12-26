const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1603, Design Parking System. Cars never leave and only fit their own size, so three counters hold everything the park must remember. Viewers play, pause, step or scrub, switch language, change speed and try random parks with 0 to 3 slots per size and 5 to 7 cars.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["ParkingSystem", "addCar", "addCar", "addCar", "addCar", "addCar", "addCar"], [[2, 1, 0], [1], [2], [2], [1], [3], [1]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["ParkingSystem", "addCar", "addCar", "addCar", "addCar"], [[1, 1, 0], [1], [2], [3], [1]]] },
    ex1: { name: ["Bãi không có chỗ nào", "No slots at all"], input: [["ParkingSystem", "addCar", "addCar", "addCar"], [[0, 0, 0], [1], [2], [3]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const k = r(5, 7); return [["ParkingSystem", ...arr(k, () => "addCar")], [[r(0, 3), r(0, 2), r(0, 2)], ...arr(k, () => [r(1, 3)])]];
  },
  code: [
    "def __init__(big, medium, small):",
    "    free = [0, big, medium, small]    # by car type",
    "def addCar(carType):",
    "    if free[carType] == 0:",
    "        return False",
    "    free[carType] -= 1",
    "    return True",
  ],

  record([ops, args]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const cap = args[0], F = [0, ...cap], answer = [null], S = []; for (let i = 1; i < ops.length; i++) { const t = args[i][0], ok = F[t] > 0; if (ok) F[t]--; answer.push(ok); S.push({ i: i - 1, t, ok, F: [...F] }); }
    const U = [0, 0, 0, 0]; answer.slice(1).forEach((v, k) => { const t = args[k + 1][0]; if (v) U[t]++; if (v !== (args.slice(1, k + 2).filter((a) => a[0] === t).length <= cap[t - 1])) throw new Error("differs from counting arrivals"); });
    const toy = ops.length <= 11 && Math.max(...cap) <= 6, nm = [["", ""], ["lớn", "big"], ["vừa", "medium"], ["nhỏ", "small"]], F0 = [0, ...cap], yes = answer.filter((v) => v).length; let tot = cap[0] + cap[1] + cap[2]; const w = S.find((e) => { const wr = tot > 0 && !e.ok; if (e.ok) tot--; return wr; });
    push(0, ["Xe tới có đỗ được không?", "Can the next car park?"], [`Bãi có ${num(cap[0])} chỗ lớn, ${num(cap[1])} chỗ vừa, ${num(cap[2])} chỗ nhỏ. Xe chỉ đỗ vào chỗ <b>đúng cỡ</b> và <b>không rời đi</b>.`, `The park has ${numE(cap[0])} big, ${numE(cap[1])} medium and ${numE(cap[2])} small slot${es(cap[2])}. A car fits only its <b>own size</b> and <b>never leaves</b>.`], { F: F0 });
    push(0, [`${num(yes)} trong ${num(S.length)} xe đỗ được`, `${numE(yes)} of ${numE(S.length)} cars can park`], ["Mỗi lệnh addCar trả lời ngay: được hay không.", "Each addCar answers at once: yes or no."], { F: F, got: S.length });
    push(1, ["Chỉ đếm tổng số chỗ trống?", "Just count all free slots?"], w ? [`Xe thứ ${num(w.i + 1)} (cỡ ${nm[w.t][0]}) tới khi <b>vẫn còn chỗ trống</b>, nhưng là chỗ <b>cỡ khác</b>. Trả lời “được” là sai.`, `Car ${numE(w.i + 1)} (${nm[w.t][1]}) arrives while there is <b>still a free slot</b>, but of <b>another size</b>. Answering “yes” is wrong.`] : ["Ở đây không sao, nhưng chỗ trống có thể là <b>cỡ khác</b>, xe không đỗ được.", "It does no harm here, but the free slot may be of <b>another size</b>, where the car cannot go."], w ? { F: w.F, now: w.i, bad: w.t } : { F: F0 });
    push(1, ["Mỗi cỡ một con đếm", "One counter per size"], ["Không cần biết xe nào đỗ ở đâu, chỉ cần <b>mỗi cỡ còn mấy chỗ</b>. Cỡ xe là 1, 2, 3 nên dùng luôn làm <b>chỉ số</b>.", "Which car stands where is irrelevant; only <b>how many slots each size has left</b>. Sizes are 1, 2, 3, so use them as the <b>index</b>."], { F: F0 });
    if (toy) { push(2, ["Khởi tạo ba con đếm", "Set up the three counters"], [`free = [0, ${cap.join(", ")}]. Ô 0 bỏ trống.`, `free = [0, ${cap.join(", ")}]. Slot 0 is unused.`], { F: F0, got: 0, lines: [0, 1] });
      S.forEach((e) => push(2, e.ok ? [`Xe cỡ ${nm[e.t][0]}: đỗ được`, `A ${nm[e.t][1]} car: it parks`] : [`Xe cỡ ${nm[e.t][0]}: hết chỗ`, `A ${nm[e.t][1]} car: no slot`], e.ok ? [`Cỡ này còn <b>${num(e.F[e.t])}</b> chỗ.`, `<b>${numE(e.F[e.t])}</b> ${nm[e.t][1]} slot${es(e.F[e.t])} left.`] : [`free[${e.t}] là 0 nên trả về sai.`, `free[${e.t}] is 0, so return false.`], { F: e.F, now: e.i, got: e.i + 1, t: e.t, ok: e.ok, lines: e.ok ? [2, 3, 5, 6] : [2, 3, 4] })); }
    else push(2, ["Trả lời từng xe", "Answer each car"], [`${num(S.length)} xe.`, `${numE(S.length)} cars.`], { F: F0, lines: [2, 3, 4, 5, 6] });
    end([`<b>${num(yes)}</b> xe đỗ được.`, `<b>${numE(yes)}</b> car${es(yes)} parked.`], ["Mỗi lệnh: <b>O(1)</b>. Bộ nhớ: ba con số.", "Each call: <b>O(1)</b>. Memory: three numbers."], ["Bài thiết kế lớp: chỉ lưu những gì <b>các lệnh thật sự hỏi tới</b>.", "In a design problem, store only what the <b>calls really ask about</b>."], { F: F, got: S.length });
    return { answer, steps, cap, cars: S.map((e) => [e.t, e.ok]), toy, yes, nm };
  },

  draw(st, g, { cap, cars, toy, yes, nm }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!toy) note("b", ["(bãi lớn, không vẽ)", "(park too large to draw)"]); else {
      const cc = Math.min(50, (W - 10) / cars.length); note("h", ["xe tới, theo cỡ", "arriving cars, by size"], { size: 13 });
      cars.forEach(([t, ok], i) => { const X = W / 2 + (i - (cars.length - 1) / 2) * cc, sh = st.got !== undefined && i < st.got; g.box("c" + i, X, y + 17, cc - 7, 32, { t, size: 17, bold: true, r: 7, ...look(i === st.now ? (st.bad || !st.ok ? "red#" : "g2#") : sh ? (ok ? "g2" : "red") : "g0") }); }); y += 46;
      const mx = Math.max(1, ...cap), u = Math.min(40, (W - 150) / mx), x0 = W / 2 - (110 + mx * u) / 2 + 104;
      [1, 2, 3].forEach((t) => { const Y = y + 18 + (t - 1) * 42; g.text("n" + t, x0 - 12, Y, [t + " · " + nm[t][0], t + " · " + nm[t][1]], { size: 14.5, bold: true, a: "end", c: t === st.t || t === st.bad ? "g1" : "ink" }); const used = cap[t - 1] - st.F[t]; for (let k = 0; k < cap[t - 1]; k++) g.box("s" + t + "-" + k, x0 + (k + .5) * u, Y, u - 6, 32, { r: 6, t: k < used ? "P" : "", size: 15, bold: true, ...look(k < used ? (t === st.t && st.ok && k === used - 1 ? "g2#" : "g3") : "line~") }); if (!cap[t - 1]) g.text("z" + t, x0 + 4, Y, ["không có chỗ", "no slots"], { size: 13, a: "start" }); });
      y += 130; note("k", ["P: chỗ đã có xe", "P: a car stands here"], { size: 13 });
    }
    if (st.done) ans([`${yes} xe đỗ được`, `${yes} parked`]);
    g.text("floor", 0, y, "");
  },
};
