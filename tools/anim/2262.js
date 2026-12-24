const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2262, Total Appeal of A String. Each letter is credited only to the substrings where it appears for the first time, and those form a rectangle of choices. Viewers play, pause, step or scrub, switch language, change speed and try random strings. It reads like a contribution counting visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["abbca"] },
    code: { name: ["Bốn chữ khác nhau", "Four different letters"], input: ["code"] },
    same: { name: ["Toàn chữ a", "All a"], input: ["aaaa"] },
  },
  random() { const n = 5 + Math.floor(Math.random() * 4); return [Array.from({ length: n }, () => "abcd"[Math.floor(Math.random() * 4)]).join("")]; },
  code: [
    ["trước[mọi chữ] = −1", "last[every letter] = −1"],
    ["với mỗi vị trí i, chữ c:", "for each position i, letter c:"],
    ["    chỗ bắt đầu: i − trước[c]", "    places to start: i − last[c]"],
    ["    chỗ kết thúc: n − i", "    places to end: n − i"],
    ["    tổng += (i − trước[c]) · (n − i)", "    total += (i − last[c]) · (n − i)"],
    ["    trước[c] = i", "    last[c] = i"],
  ],

  record([s]) {
    const n = s.length, la = {}, small = n <= 8, log = []; let tot = 0; for (let i = 0; i < n; i++) { const p = s[i] in la ? la[s[i]] : -1, o = tot, v = (i - p) * (n - i); tot += v; la[s[i]] = i; if (small) log.push({ i, p, v, o, tot }); }
    if (n <= 120) { let z = 0; for (let a = 0; a < n; a++) { const S = new Set(); for (let b = a; b < n; b++) { S.add(s[b]); z += S.size; } } if (z !== tot) throw new Error("listing every substring disagrees"); }
    const steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), f = (x) => String(x).replace(/\B(?=(\d{3})+$)/g, "\u00a0"), e = (x) => String(x).replace(/\B(?=(\d{3})+$)/g, ","), sub = (n * (n + 1)) / 2, ch = (k) => (k === 1 ? "1 place" : `${k} places`);
    push(0, ["Độ hấp dẫn của mọi đoạn con", "The appeal of every substring"], ["Độ hấp dẫn của một đoạn là <b>số chữ cái khác nhau</b> trong nó. Cộng độ hấp dẫn của <b>tất cả đoạn con</b>.", "The appeal of a piece is its <b>number of different letters</b>. Add up the appeal of <b>all substrings</b>."], {});
    push(1, ["Liệt kê mọi đoạn?", "List every substring?"], [`Chuỗi này đã có <b>${f(sub)} đoạn</b>. Với 100\u00a0000 chữ thì có <b>5 tỉ đoạn</b>.`, `This string already has <b>${e(sub)} ${sub === 1 ? "substring" : "substrings"}</b>. With 100,000 letters there are <b>5 billion</b>.`], {});
    push(2, ["Hỏi ngược: mỗi chữ được tính mấy lần?", "Turn it round: how often does a letter count?"], ["Trong một đoạn, mỗi loại chữ chỉ tính một lần: gán cho <b>lần xuất hiện đầu tiên</b> trong đoạn. Vậy đoạn phải bắt đầu <b>sau chữ giống nó đứng trước</b>.", "Within a substring each letter counts once: credit <b>its first occurrence</b> there. So the substring must start <b>after the previous equal letter</b>."], {});
    if (small) log.forEach((l) => push(2, [`Vị trí ${l.i}: chữ ${s[l.i]}`, `Position ${l.i}: letter ${s[l.i]}`], [(l.p < 0 ? "Trước đó chưa có chữ này. " : `Chữ giống nó gần nhất ở vị trí ${l.p}. `) + `Có <b>${l.i - l.p} chỗ bắt đầu</b> và <b>${n - l.i} chỗ kết thúc</b>.`, (l.p < 0 ? "No such letter before. " : `The previous one is at position ${l.p}. `) + `<b>${ch(l.i - l.p)} to start</b> and <b>${ch(n - l.i)} to end</b>.`], { ...l, on: true, calc: [{ t: `${l.i - l.p} × ${n - l.i} = ${l.v}`, c: "g2" }], lines: [1, 2, 3, 4, 5] }));
    else push(2, ["Nhân hai số lựa chọn", "Multiply the two choices"], ["Chỗ bắt đầu và chỗ kết thúc <b>chọn độc lập</b> nên nhân với nhau.", "Start and end are <b>chosen independently</b>, so multiply."], { lines: [1, 2, 3, 4, 5] });
    const F = small ? { tot, i: n, end: true } : {}; push(3, [`Kết quả: ${f(tot)}`, `Result: ${e(tot)}`], small ? [`Cộng lại: <b>${log.map((l) => l.v).join(" + ")}</b>.`, `Added up: <b>${log.map((l) => l.v).join(" + ")}</b>.`] : ["Cộng phần đóng góp của <b>mọi vị trí</b>.", "The contributions of <b>all positions</b> added up."], F);
    push(3, ["Chi phí", "Cost"], ["<b>Một lượt</b> qua chuỗi, nhớ vị trí gần nhất của từng chữ.", "<b>One pass</b>, remembering the last position of each letter."], F);
    push(3, ["Điều nên nhớ", "What to remember"], ["Cộng qua mọi đoạn thì <b>đổi góc nhìn</b>: mỗi phần tử góp vào bao nhiêu đoạn? Nhớ gán cho <b>đúng một</b> lần xuất hiện.", "For a sum over all substrings, <b>switch the view</b>: how many does each element add to? Credit <b>exactly one</b> occurrence."], F);
    return { answer: tot, steps, s, n, vals: log.map((l) => l.v), small };
  },

  draw(st, g, { s, n, vals, small }) {
    const { W } = g; if (!small) { g.text("big", W / 2, 60, [`chuỗi ${n} chữ`, `${n} ${n === 1 ? "letter" : "letters"}`], { size: 16 }); g.text("floor", 0, 200, ""); return; }
    const u = Math.min(76, (W - 8) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * u, y = 92, H = u - 9; if (st.on) { const a = X(st.p + 1) - u / 2 + 3, b = X(st.i) + u / 2 - 3, c = X(st.i) - u / 2 + 3, d = X(n - 1) + u / 2 - 3; g.box("sa", (a + b) / 2, y - 40, b - a, 10, { c: "g0", fill: "solid", r: 5 }); g.text("sl", Math.min(W - 66, Math.max(66, (a + b) / 2)), y - 62, [`bắt đầu: ${st.i - st.p}`, `start: ${st.i - st.p}`], { size: 15, bold: true, c: "g0" }); g.box("ea", (c + d) / 2, y + 40, d - c, 10, { c: "g1", fill: "solid", r: 5 }); g.text("el", Math.max(66, Math.min(W - 66, (c + d) / 2)), y + 62, [`kết thúc: ${n - st.i}`, `end: ${n - st.i}`], { size: 15, bold: true, c: "g1" }); } [...s].forEach((x, i) => { const me = st.on && i === st.i, pr = st.on && i === st.p; g.box("c" + i, X(i), y, H, 46, { t: x, size: 21, bold: true, c: me ? "g2" : pr ? "red" : "g3", fill: me || pr || !st.on ? "tint" : "pane", on: me, r: 6 }); });
    const y2 = y + 112; g.text("cl", W / 2, y2 - 10, ["đóng góp của từng chữ", "what each letter adds"], { size: 14 }); vals.forEach((v, i) => { const on = st.i !== undefined && i <= st.i; g.box("v" + i, X(i), y2 + 20, H, 34, { t: on ? String(v) : "", size: 17, bold: true, c: on ? "g2" : "line", fill: on ? "tint" : "pane", on: st.on && i === st.i, r: 5 }); }); g.text("tot", W / 2, y2 + 60, st.tot !== undefined ? [`tổng: ${st.tot}`, `total: ${st.tot}`] : "", { size: 18, bold: true, c: "g2" }); g.text("floor", 0, y2 + 78, "");
  },
};
