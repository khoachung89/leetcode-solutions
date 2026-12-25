const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1344, Angle Between Hands of a Clock. Measure both hands from 12 o'clock. The hour hand does not stand still during the hour, it creeps half a degree every minute. Then take the smaller of the two arcs. Viewers play, pause, step or scrub, switch language, change speed and try random times of day.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [1, 50] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [3, 30] },
    ex1: { name: ["Tưởng là trùng nhau", "Looks like overlapping"], input: [3, 15] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(1, 12), r(0, 59)];
  },
  code: [
    ["kimPhút = 6 · phút          (360° trong 60 phút)", "minuteHand = 6 · minutes          (360° in 60 minutes)"],
    ["kimGiờ = 30 · (giờ mod 12) + 0.5 · phút          (trôi dần trong giờ)", "hourHand = 30 · (hour mod 12) + 0.5 · minutes          (it creeps on during the hour)"],
    ["lệch = |kimGiờ − kimPhút|", "diff = |hourHand − minuteHand|"],
    ["trả về min(lệch, 360 − lệch)", "return min(diff, 360 − diff)"],
  ],

  record([h, m]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const f = (x) => { const s = String(x); return [s.replace(".", ","), s]; }, M = 6 * m, h0 = 30 * (h % 12), H = h0 + 0.5 * m, d = Math.abs(H - M), answer = Math.min(d, 360 - d), wd = Math.abs(h0 - M), w = Math.min(wd, 360 - wd), tm = `${h}:${String(m).padStart(2, "0")}`, A = f(answer), D = f(d), D2 = f(360 - d), HH = f(H), Wv = f(w), M5 = f(0.5 * m);
    push(0, [`Góc giữa hai kim lúc ${tm}`, `The angle between the hands at ${tm}`], ["Hai kim chia mặt đồng hồ thành hai góc. Cần <b>góc nhỏ hơn</b>, tính bằng độ.", "The two hands split the dial into two angles. We want the <b>smaller one</b>, in degrees."], { s: 0 });
    push(0, [`${A[0]} độ`, `${A[1]} degrees`], ["Phần màu xanh lá.", "The green part."], { s: 0, ar: 1 });
    push(1, [`Kim giờ chỉ đúng số ${h}?`, `The hour hand points exactly at ${h}?`], m ? [`Tính vậy ra ${Wv[0]} độ, <b>sai</b>. Lúc ${tm} kim giờ đã <b>trôi qua số ${h}</b> một đoạn rồi.`, `That gives ${Wv[1]} degrees, <b>wrong</b>. At ${tm} the hour hand has already <b>moved past ${h}</b>.`] : ["Đúng lúc này thì phải, vì vừa tròn giờ. Còn phút khác 0 thì kim giờ <b>đã trôi đi</b>.", "Right now yes, since it is a full hour. With any other minutes the hour hand <b>has moved on</b>."], { s: 0, gh: m ? 1 : 0 });
    push(2, [`Kim phút: ${num(M)}°`, `Minute hand: ${numE(M)}°`], [`Đo từ số 12, theo chiều kim đồng hồ. Mỗi phút 6 độ: 6 · ${m} = <b>${num(M)}</b>.`, `Measured from 12, clockwise. 6 degrees a minute: 6 · ${m} = <b>${numE(M)}</b>.`], { s: 1, lines: [0] });
    push(2, [`Kim giờ: ${HH[0]}°`, `Hour hand: ${HH[1]}°`], [`Mỗi giờ 30 độ, cộng <b>nửa độ mỗi phút</b>: 30 · ${h % 12} + ${M5[0]} = <b>${HH[0]}</b>.${h === 12 ? " Giờ 12 coi như 0." : ""}`, `30 degrees an hour, plus <b>half a degree a minute</b>: 30 · ${h % 12} + ${M5[1]} = <b>${HH[1]}</b>.${h === 12 ? " Hour 12 counts as 0." : ""}`], { s: 2, lines: [1] });
    push(2, [`Lệch nhau ${D[0]}°`, `They differ by ${D[1]}°`], [`Phía bên kia là 360 − ${D[0]} = ${D2[0]}. Lấy góc nhỏ hơn: <b>${A[0]}</b>.`, `The other way round is 360 − ${D[1]} = ${D2[1]}. Take the smaller: <b>${A[1]}</b>.`], { s: 3, ar: 1, lines: [2, 3] });
    end([`<b>${A[0]}</b> độ.`, `<b>${A[1]}</b> degrees.`], ["Vài phép tính: <b>O(1)</b>.", "A few operations: <b>O(1)</b>."], ["Phần khó là <b>mô tả đúng chuyển động</b>: kim giờ không nhảy từng nấc.", "The hard part is <b>modeling the motion</b>: the hour hand does not jump from hour to hour."], { s: 3, ar: 1, lines: [3] });
    return { answer, steps, h, m, M, H, h0, A, HH, D, D2, answer };
  },

  draw(st, g, { h, m, M, H, h0, A, HH, D, D2 }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const R = 92, cx = W / 2, cy = y + R + 4, P = (a, q) => [cx + q * Math.sin((a * Math.PI) / 180), cy - q * Math.cos((a * Math.PI) / 180)]; g.box("dial", cx, cy, 2 * R, 2 * R, { t: "", r: R, c: "soft", fill: "pane", layer: 0 }); for (let i = 1; i <= 12; i++) { const [x, z] = P(30 * i, R - 14); g.text("n" + i, x, z, String(i), { size: 13.5, c: "soft" }); } const arc = (key, a, b, q, c, w) => { const n = 16; for (let i = 0; i < n; i++) { const [x1, y1] = P(a + ((b - a) * i) / n, q), [x2, y2] = P(a + ((b - a) * (i + 1)) / n, q); g.line(key + i, x1, y1, x2, y2, { c, w }); } }; if (st.ar) { let a = Math.min(H, M), b = Math.max(H, M); if (b - a > 180) { a += 360; [a, b] = [b, a]; } arc("a", a, b, 34, "g2", 7); } if (st.s === 1 && M) arc("m", 0, M, 26, "g0", 4); if (st.s === 2 && H) arc("h", 0, H, 26, "g1", 4); const [mx, my] = P(M, R - 26), [hx, hy] = P(H, R - 46); if (st.gh) { const [gx, gy] = P(h0, R - 46); g.line("gh", cx, cy, gx, gy, { c: "red", w: 4, dash: true, layer: 2 }); } g.line("mh", cx, cy, mx, my, { c: "g0", w: 4, layer: 2 }); g.line("hh", cx, cy, hx, hy, { c: "g1", w: 6, layer: 2 }); g.box("o", cx, cy, 10, 10, { t: "", r: 5, c: "ink", fill: "solid", layer: 2 }); y = cy + R + 10; const L = []; if (st.s >= 1) L.push([g.t(["kim phút ", "minute "]) + M + "°", "g0"]); if (st.s >= 2) L.push([g.t(["kim giờ ", "hour "]) + g.t(HH) + "°", "g1"]); if (L.length) chips("v", L.map((x) => x[0]), (v, i) => L[i][1], { size: 14, h: 27 }); if (st.s >= 3) chips("w", [g.t(D) + "°", g.t(D2) + "°"], (v, i) => ((i === 0) === (g.t(D) === g.t(A)) ? "g2!" : "soft"), { size: 14.5, h: 27 });
    if (st.done) ans([`${A[0]} độ`, `${A[1]}°`]);
    g.text("floor", 0, y, "");
  },
};
