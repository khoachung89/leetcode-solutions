const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2178, Maximum Split of Positive Even Integers. To get as many parts as possible take the smallest ones, 2, 4, 6 and so on. The remainder is too small to be a new part, so it joins the largest one and everything stays different. Viewers play, pause, step or scrub, switch language, change speed and try random random sums.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [26] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [12] },
    ex1: { name: ["Số lẻ thì không thể", "An odd sum is impossible"], input: [7] },
  },
  raw: (x) => x,
  expected: () => undefined,
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(1, 60)];
  },
  code: [
    ["số lẻ:   trả về danh sách rỗng", "odd:   return an empty list"],
    ["kế = 2;     khi còn lại ≥ kế:", "next = 2;     while the rest ≥ next:"],
    ["    lấy kế,     còn lại −= kế,     kế += 2", "    take next,     rest −= next,     next += 2"],
    ["cộng phần còn lại vào số lớn nhất", "add the rest to the largest part"],
    ["trả về danh sách", "return the list"],
  ],

  record([S]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const answer = [], T = [], sm = S <= 60; let z = S, nx = 2; const odd = S % 2 === 1; if (!odd) { while (z >= nx) { answer.push(nx); z -= nx; if (sm) T.push({ v: nx, z }); nx += 2; } } const left = z, m = answer.length, B = [...answer]; if (!odd) answer[m - 1] += left; const bs = B.slice(0, 20), mn = (m + 1) * (m + 2);
    push(0, [`Tách ${num(S)} thành nhiều số chẵn nhất`, `Split ${numE(S)} into the most even parts`], ["Các số chẵn dương <b>đôi một khác nhau</b>, càng <b>nhiều số</b> càng tốt.", "Positive even numbers, <b>all different</b>, and <b>as many</b> as possible."], { k: 0 });
    push(0, odd ? ["Không thể", "Impossible"] : [`Được ${num(m)} số`, `${numE(m)} part${es(m)}`], odd ? ["Tổng các số chẵn luôn là số chẵn.", "Even numbers always add up to an even number."] : ["Có thể có nhiều cách tách khác.", "Other splits may exist too."], { k: m, fin: true });
    if (odd) push(1, ["Thử tìm cách tách?", "Try to find a split?"], [`Vô ích: ${num(S)} là số lẻ, mà chẵn cộng chẵn <b>luôn chẵn</b>.`, `Pointless: ${numE(S)} is odd, and even plus even is <b>always even</b>.`], { k: 0 }); else push(1, ["Phần dư thành một số riêng?", "Make the remainder a part of its own?"], left ? [`Lấy ${bs.slice(0, 5).join(", ")}${m > 5 ? ", …" : ""} xong còn dư ${num(left)}. Nhưng số ${num(left)} <b>đã có rồi</b>, bị trùng.`, `After ${bs.slice(0, 5).join(", ")}${m > 5 ? ", …" : ""} the remainder is ${numE(left)}. But ${numE(left)} is <b>already used</b>.`] : ["Lần này không dư. Khi có dư, nó <b>luôn trùng</b> với một số đã lấy.", "Nothing remains here. When something does, it is <b>always a repeat</b>."], { k: m, dup: left || null });
    if (odd) push(2, ["Kiểm tra chẵn lẻ trước", "Check the parity first"], ["Số lẻ thì trả về danh sách rỗng ngay.", "An odd sum returns the empty list right away."], { k: 0, lines: [0] }); else {
    push(2, ["Muốn nhiều thì lấy số nhỏ", "More parts means smaller parts"], ["Lấy 2, 4, 6, … chừng nào phần còn lại còn đủ.", "Take 2, 4, 6, … while the rest allows it."], { k: 0, z: [num(S), numE(S)], lines: [1] });
    if (sm) T.forEach((t, i) => push(2, [`Lấy ${t.v}, còn ${t.z}`, `Take ${t.v}, ${t.z} left`], i === T.length - 1 ? [`Số kế tiếp là ${t.v + 2}, <b>không đủ</b>.`, `The next one is ${t.v + 2}, <b>too much</b>.`] : [`Vẫn đủ cho ${t.v + 2}.`, `Still enough for ${t.v + 2}.`], { k: i + 1, i, z: [num(t.z), numE(t.z)], lines: [1, 2] })); else push(2, [`Lấy được ${num(m)} số`, `${numE(m)} parts fit`], ["Từ 2 tới số lớn nhất còn đủ.", "From 2 up to the last one that fits."], { k: m, lines: [1, 2] });
    push(2, left ? [`Dồn ${num(left)} vào số lớn nhất`, `Add ${numE(left)} to the largest`] : ["Vừa khít, không dư", "A perfect fit"], left ? [`Số cuối thành <b>${num(answer[m - 1])}</b>, vẫn lớn nhất nên <b>không trùng ai</b>.`, `The last part becomes <b>${numE(answer[m - 1])}</b>, still the largest, so <b>nothing repeats</b>.`] : ["Nếu có dư thì cộng vào số lớn nhất, vẫn không trùng ai.", "A remainder would join the largest part, repeating nothing."], { k: m, fin: true, nw: left > 0, lines: [3] });
    push(2, [`Không thể có ${num(m + 1)} số`, `${numE(m + 1)} parts cannot work`], [`${num(m + 1)} số chẵn khác nhau có tổng ít nhất <b>${num(mn)}</b>, lớn hơn ${num(S)}.`, `${numE(m + 1)} different even numbers add up to at least <b>${numE(mn)}</b>, more than ${numE(S)}.`], { k: m, fin: true, lines: [4] }); }
    end(odd ? ["Không thể: <b>danh sách rỗng</b>.", "Impossible: <b>an empty list</b>."] : [`Nhiều nhất <b>${num(m)}</b> số.`, `At most <b>${numE(m)}</b> part${es(m)}.`], ["Lấy khoảng √S số: <b>O(√S)</b>.", "About √S parts: <b>O(√S)</b>."], ["Cần nhiều phần nhất? <b>Lấy nhỏ nhất trước</b>, dư dồn vào số lớn nhất.", "Need the most parts? <b>Smallest first</b>, the remainder joins the largest."], { k: m, fin: true, lines: [odd ? 0 : 4] });
    return { answer, steps, B: sm ? B : [], left, m, sm, odd, S0: [num(S), numE(S)], out: num(m), outE: numE(m), answer };
  },

  draw(st, g, { B, left, m, sm, odd, S0, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(số quá lớn để vẽ)", "(number too large to draw)"]); else if (odd) chips("o", [[S0[0] + " là số lẻ", S0[1] + " is odd"]], () => "red", { size: 16, h: 32 }); else { const mx = B[m - 1] + left, s = Math.min(22, (W - 60) / mx), rh = Math.min(30, 230 / m), x0 = W / 2 - (s * mx) / 2 - 8, d = Math.min(s, rh) - 4; B.forEach((v, i) => { const Y = y + 14 + i * rh, on = i < st.k, last = i === m - 1; for (let z = 0; z < v; z++) g.box(`d${i}_${z}`, x0 + (z + 0.5) * s, Y, d, d, { t: "", r: d / 2, c: !on ? "line" : st.dup === v ? "red" : st.i === i ? "g1" : "g0", fill: on ? "solid" : "none" }); if (last && left) for (let z = 0; z < left; z++) if ((on && st.fin) || st.dup) g.box("x" + z, x0 + ((st.dup ? 0 : v) + z + 0.5) * s, st.dup ? Y + rh : Y, d, d, { t: "", r: d / 2, c: st.dup ? "red" : "g1", fill: "solid" }); if (on) g.text("n" + i, x0 + ((last && st.fin ? v + left : v)) * s + 15, Y, String(last && st.fin ? v + left : v), { size: 14, bold: true, c: st.dup === v ? "red" : "ink" }); }); if (st.dup) g.text("dn", x0 + left * s + 15, y + 14 + m * rh, String(left), { size: 14, bold: true, c: "red" }); y += 14 + (m - 1) * rh + rh / 2 + 6 + (st.dup ? rh : 0); if (st.z) chips("z", [[`còn lại: ${st.z[0]}`, `left: ${st.z[1]}`]], () => "g1", { size: 14, h: 27 }); }
    if (st.done) ans(odd ? "[ ]" : sm ? `[${answer.join(", ")}]` : [`${out} số`, `${outE} parts`]);
    g.text("floor", 0, y, "");
  },
};
