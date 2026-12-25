const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 678, Valid Parenthesis String. Count the open brackets. A star makes the count uncertain, but the possible counts always form one unbroken stretch from low to high. Move, widen and trim that stretch while reading. Viewers play, pause, step or scrub, switch language, change speed and try random strings of up to ten signs.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["(**))(*"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["(*))"] },
    ex1: { name: ["Quá nhiều ngoặc mở", "Too many open ones"], input: ["(((*)"] },
    ex2: { name: ["Quá nhiều ngoặc đóng", "Too many closing ones"], input: ["(*)))*("] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 10); return [arr(n, () => "()*"[r(0, 2)]).join("")];
  },
  code: [
    ["thấp = cao = 0 (số ngoặc đang mở có thể có)", "low = high = 0 (possible numbers of open brackets)"],
    ["với từng ký tự:", "for each sign:"],
    ["    “(”:     thấp += 1,     cao += 1", "    “(”:     low += 1,     high += 1"],
    ["    “)”:     thấp −= 1,     cao −= 1", "    “)”:     low −= 1,     high −= 1"],
    ["    “*”:     thấp −= 1,     cao += 1", "    “*”:     low −= 1,     high += 1"],
    ["    cao < 0:     trả về false", "    high < 0:     return false"],
    ["    thấp = max(thấp, 0)", "    low = max(low, 0)"],
    ["trả về thấp = 0", "return low = 0"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, L = [[0, 0]], S = []; let lo = 0, hi = 0, dead = -1; for (let i = 0; i < n; i++) { const ch = s[i]; if (ch === "(") { lo++; hi++; } else if (ch === ")") { lo--; hi--; } else { lo--; hi++; } const cut = lo < 0; if (hi < 0) { dead = i; S.push({ i, ch, lo, hi, x: 1 }); break; } lo = Math.max(lo, 0); L.push([lo, hi]); S.push({ i, ch, lo, hi, cut }); } const answer = dead < 0 && lo === 0; let pick = null, ph = null; if (answer) { pick = Array(n); ph = [0]; let v = 0; for (let i = n - 1; i >= 0; i--) { const [a, b] = L[i], ok = (z) => z >= a && z <= b; const o = s[i] === "(" ? [["(", -1]] : s[i] === ")" ? [[")", 1]] : [["", 0], [")", 1], ["(", -1]]; const f = o.find(([, d]) => ok(v + d)); pick[i] = f[0]; v += f[1]; ph.unshift(v); } } const st0 = [...s].filter((c) => c === "*").length, sm = n <= 14, plain = (() => { let c = 0; for (const ch of s) { if (ch === "(") c++; if (ch === ")") c--; if (c < 0) return false; } return c === 0; })(), Z = pick ? pick.join("") : "";
    push(0, ["Gán vai cho dấu sao để thành ngoặc đúng?", "Can the stars make the brackets match?"], ["Mỗi <b>*</b> được làm “(”, “)” hoặc bỏ trống. Có cách nào để cả chuỗi là <b>dãy ngoặc đúng</b> không?", "Each <b>*</b> may act as “(”, as “)” or as nothing. Is there a way to make the string a <b>valid row of brackets</b>?"], { k: -1 });
    push(0, answer ? ["Được", "Yes"] : ["Không được", "No"], answer ? [Z ? `Chẳng hạn: “${Z}”.` : "Bỏ hết dấu sao là được chuỗi rỗng.", Z ? `For example: “${Z}”.` : "Drop all stars to get the empty string."] : ["Không cách gán nào cứu được.", "No choice can save it."], { k: -1, pk: answer ? 1 : 0 });
    push(1, ["Thử mọi cách gán?", "Try every choice?"], [`${num(st0)} dấu sao cho <b>${num(3 ** Math.min(st0, 20))}</b> cách. Mỗi dấu thêm là nhân 3.${answer && !plain ? " Còn cứ bỏ trống mọi dấu sao thì ở đây lại hỏng." : ""}`, `${numE(st0)} star${es(st0)} give${st0 === 1 ? "s" : ""} <b>${numE(3 ** Math.min(st0, 20))}</b> choices. Every further star multiplies by 3.${answer && !plain ? " And leaving out all the stars fails here." : ""}`], { k: -1 });
    push(2, ["Đếm ngoặc đang mở, giữ cả khoảng", "Count the open ones, keep a whole range"], ["Dãy đúng khi số ngoặc đang mở <b>không âm và cuối cùng là 0</b>. Có dấu sao thì có nhiều số đếm có thể, nhưng chúng luôn là <b>một đoạn liền</b> từ thấp tới cao. Chỉ cần nhớ hai đầu.", "A row is valid when the number of open brackets is <b>never negative and ends at 0</b>. With stars several counts are possible, but they always form <b>one unbroken stretch</b> from low to high. Two ends are all we store."], { k: 0, lines: [0] });
    if (sm) S.forEach((t) => { const nm = t.ch === "(" ? [`“(”: cả đoạn lên 1`, `“(”: the stretch moves up`] : t.ch === ")" ? [`“)”: cả đoạn xuống 1`, `“)”: the stretch moves down`] : [`“*”: rộng ra hai phía`, `“*”: wider on both sides`]; push(2, nm, t.x ? ["Mọi khả năng đều <b>âm</b>: quá nhiều ngoặc đóng, dừng luôn.", "Every possibility is <b>negative</b>: too many closing brackets, stop."] : [`Số ngoặc đang mở: ${t.lo === t.hi ? `đúng <b>${t.lo}</b>` : `từ <b>${t.lo}</b> tới <b>${t.hi}</b>`}.${t.cut ? " Số −1 không hợp lệ, <b>cắt bỏ</b>." : ""}`, `Open brackets: ${t.lo === t.hi ? `exactly <b>${t.lo}</b>` : `<b>${t.lo}</b> to <b>${t.hi}</b>`}.${t.cut ? " The count −1 is not allowed, <b>cut it</b>." : ""}`], { k: t.x ? t.i : t.i + 1, cur: t.i, cut: t.cut || t.x ? t.i + 1 : 0, lines: [t.ch === "(" ? 2 : t.ch === ")" ? 3 : 4, ...(t.x ? [5] : t.cut ? [6] : [])] }); }); else push(2, ["Đọc hết chuỗi", "Read the whole string"], [`${num(n)} ký tự.`, `${numE(n)} signs.`], { k: 0, lines: [1, 2, 3, 4, 5, 6] });
    if (dead < 0) push(2, answer ? ["Đoạn cuối có số 0", "The last stretch contains 0"] : [`Thấp nhất vẫn là ${num(lo)}`, `The lowest is still ${numE(lo)}`], answer ? ["Thấp = 0 nghĩa là có cách để đóng hết.", "Low = 0 means there is a way to close them all."] : ["Dù chọn thế nào cũng còn ngoặc chưa đóng.", "Whatever we choose, some bracket stays open."], { k: n, z: 1, lines: [7] });
    end(answer ? ["Được: <b>true</b>.", "Yes: <b>true</b>."] : ["Không được: <b>false</b>.", "No: <b>false</b>."], ["Một lượt đọc, nhớ hai số: <b>O(n)</b>, bộ nhớ O(1).", "One pass with two numbers: <b>O(n)</b> time, O(1) memory."], ["Nhiều khả năng cùng lúc mà chúng là <b>một đoạn liền</b>: chỉ giữ hai đầu.", "Many possibilities at once that form <b>one unbroken stretch</b>: keep only its two ends."], { k: L.length - 1, pk: answer ? 1 : 0 });
    return { answer, steps, s: sm ? s : "", n, L: sm ? L : [], pick, ph, sm, mh: Math.max(...L.map((x) => x[1]), 1), answer };
  },

  draw(st, g, { s, n, L, pick, ph, sm, mh, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { const cw = Math.min(42, (W - 46) / (n + 0.6)), x0 = (W + 20 - n * cw) / 2, bx = Math.min(32, cw - 3), ty = y + 18; for (let i = 0; i < n; i++) { const p = st.pk && s[i] === "*"; g.box("s" + i, x0 + (i + 0.5) * cw, ty, bx, 32, { t: p ? pick[i] : s[i], size: 18, bold: true, r: 5, c: p ? "g2" : s[i] === "*" ? "g3" : "g0", fill: st.cur === i ? "solid" : "tint", on: st.cur === i, dash: p && pick[i] === "" }); } const u = Math.min(28, 150 / (mh + 1)), b0 = ty + 34 + mh * u + 12, X = (i) => x0 + i * cw, Y = (v) => b0 - v * u; for (let v = 0; v <= mh; v++) { g.line("h" + v, X(0) - 8, Y(v), X(n) + 8, Y(v), { c: "line", w: v ? 1 : 2 }); g.text("v" + v, X(0) - 14, Y(v), String(v), { size: 12, a: "end", c: "soft" }); } const d = Math.min(18, u - 4, cw - 8); L.forEach(([a, b], i) => { if (i > st.k) return; const now = i === st.k && !st.pk; if (b > a) g.line("j" + i, X(i), Y(a), X(i), Y(b), { c: now ? "g1" : "g0", w: 6 }); for (let v = a; v <= b; v++) g.box("d" + i + "_" + v, X(i), Y(v), d, d, { r: d / 2, c: now ? (st.z && v === 0 ? "g2" : "g1") : "g0", fill: now || (st.pk && ph[i] === v) ? "solid" : "tint", on: st.z && v === 0 && i === st.k, layer: 1 }); }); if (st.cut) { g.box("cx", X(st.cut), Y(-1), d, d, { t: "✗", size: Math.max(11, d * 0.7), bold: true, r: d / 2, c: "red", fill: "tint", dash: true, layer: 1 }); } if (st.pk && st.k >= 0) for (let i = 0; i < n; i++) g.line("q" + i, X(i), Y(ph[i]), X(i + 1), Y(ph[i + 1]), { c: "g2", w: 4, layer: 2 }); y = b0 + u + 16; note("lg", st.k < 0 ? [" ", " "] : st.pk && st.k >= 0 ? ["đường xanh: số ngoặc mở của một cách gán", "green line: the count for one good choice"] : ["mỗi cột: các số ngoặc đang mở có thể có", "each column: possible numbers of open brackets"], { size: 12, c: "soft" }); }
    if (st.done) ans([String(answer), String(answer)]);
    g.text("floor", 0, y, "");
  },
};
