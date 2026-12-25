const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 401, Binary Watch. Every time of the half day is tried and kept when its lights add up to the given number. Viewers play, pause, step or scrub, switch language, change speed and try random counts. It reads like a binary clock visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [1] },
    two: { name: ["Hai đèn", "Two lights"], input: [2] },
    many: { name: ["Quá nhiều đèn", "Too many lights"], input: [9] },
  },
  random() { return [Math.floor(Math.random() * 11)]; },
  code: [
    "result = []",
    "for h in range(12):",
    "    for m in range(60):",
    "        if bin(h).count(\"1\") + bin(m).count(\"1\") == turnedOn:",
    "            result.append(f\"{h}:{m:02d}\")",
    "return result",
  ],

  record([k]) {
    const ones = (v) => v.toString(2).replace(/0/g, "").length, time = (h, m) => `${h}:${String(m).padStart(2, "0")}`, steps = [], found = Array(12), answer = [];
    // Reference answer: choose lights among the ten directly and drop impossible times.
    const plain = [];
    for (let mask = 0; mask < 1024; mask++) if (ones(mask) === k) { const h = mask >> 6, m = mask & 63; if (h < 12 && m < 60) plain.push(time(h, m)); }
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, found: [...found], ...extra }), first = plain[0]?.split(":").map(Number), lights = [`${k} đèn`, `${k} light${k === 1 ? "" : "s"}`];

    push(0, [`Đồng hồ có ${lights[0]} đang sáng`, `A watch with ${lights[1]} on`], ["4 đèn trên cho giờ (0..11), 6 đèn dưới cho phút (0..59). Mỗi đèn đáng giá số ghi trên nó. Có thể là <b>những giờ nào</b>?", "4 lights on top give the hour (0..11), 6 below the minute (0..59). Each light is worth its number. <b>Which times</b> can it be?"]);
    push(0, plain.length ? [`Ở đây có ${plain.length} giờ`, `Here there ${plain.length === 1 ? "is 1 time" : `are ${plain.length} times`}`] : ["Ở đây không có giờ nào", "Here there is none"], plain.length ? [`Ví dụ <b>${time(...first)}</b>: giờ ${first[0]}, phút ${first[1]}.`, `For example <b>${time(...first)}</b>: hour ${first[0]}, minute ${first[1]}.`] : ["Giờ hợp lệ sáng nhiều nhất <b>3 đèn trên</b> và <b>5 đèn dưới</b>.", "A valid time lights at most <b>3 on top</b> and <b>5 below</b>."], plain.length ? { h: first[0], m: first[1] } : {});
    push(1, ["Chọn đèn nào sáng?", "Choose which lights are on?"], ["Phải sinh mọi cách chọn đèn, rồi loại các giờ vô lý như <b>12 giờ</b> hay <b>60 phút</b>. Rườm rà.", "That means generating every choice of lights and dropping nonsense like <b>hour 12</b> or <b>minute 60</b>. Clumsy."], { h: 12, bad: true });
    push(1, ["Đi ngược lại: thử mọi giờ", "Go the other way: try every time"], ["Chỉ có 12 × 60 = <b>720</b> giờ. Với mỗi giờ, đếm số đèn sáng, tức là <b>số bit 1</b>. Khớp thì giữ.", "There are only 12 × 60 = <b>720</b> times. For each, count the lights, that is <b>the 1 bits</b>. Keep it if it matches."]);

    push(2, ["Kết quả còn trống", "The result is empty"], ["Đi qua từng giờ. Mỗi ô dưới đây sẽ ghi <b>số kết quả</b> của giờ đó.", "Go through the hours. Each cell below will show <b>how many times</b> that hour gave."], { grid: true, lines: [0] });
    for (let h = 0; h < 12; h++) {
      const need = k - ones(h), ms = Array.from({ length: 60 }, (_, m) => m).filter((m) => ones(m) === need);
      ms.forEach((m) => answer.push(time(h, m)));
      found[h] = ms.length;
      const list = ms.slice(0, 6).map((m) => time(h, m)).join(", ") + (ms.length > 6 ? "…" : "");
      push(2, [`Giờ ${h}: ${ones(h)} đèn`, `Hour ${h}: ${ones(h)} light${ones(h) === 1 ? "" : "s"}`], ms.length ? [`Phút phải sáng <b>${need}</b> đèn. Có ${ms.length}: <b>${list}</b>`, `The minutes must light <b>${need}</b>. ${ms.length} found: <b>${list}</b>`] : need < 0 ? ["Riêng giờ đã <b>quá nhiều đèn</b>.", "The hour alone has <b>too many lights</b>."] : [`Phút phải sáng <b>${need}</b> đèn, nhưng 0..59 nhiều nhất chỉ 5.`, `The minutes would need <b>${need}</b>, but 0..59 has at most 5.`], { grid: true, h, m: ms[0], now: h, lines: ms.length ? [1, 2, 3, 4] : [1, 2, 3] });
    }
    if ([...answer].sort().join() !== [...plain].sort().join()) throw new Error("recorded run differs from choosing lights");

    const end = { grid: true };
    push(3, ["Xong", "Done"], answer.length ? [`Trả về <b>${answer.length}</b> giờ.`, `Return <b>${answer.length}</b> time${answer.length === 1 ? "" : "s"}.`] : ["Trả về <b>danh sách rỗng</b>.", "Return <b>an empty list</b>."], { ...end, lines: [5] });
    push(3, ["Chi phí", "Cost"], ["Luôn đúng 720 lần thử: thời gian <b>O(1)</b>, bộ nhớ thêm <b>O(1)</b>.", "Always exactly 720 tries: <b>O(1)</b> time, <b>O(1)</b> extra memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi <b>tập đáp án nhỏ</b>, hãy thử mọi đáp án rồi kiểm tra, thay vì dựng đáp án từ đầu vào.", "When <b>the set of answers is small</b>, try every answer and check it instead of building answers from the input."], end);
    return { k, answer, steps };
  },

  draw(st, g, {}) {
    const { W } = g, p = Math.min(58, (W - 40) / 6), d = p - 10, lit = (key, x, y, v, on) => g.box(key, x, y, d, d, { t: String(v), size: d * .4, r: d / 2, c: on ? st.bad ? "red" : "g1" : "line", fill: on ? "solid" : "pane", on, dim: !on && st.h !== undefined && .7 });
    const x0 = W / 2, y1 = 54, y2 = 54 + p + 12;
    g.box("face", x0, (y1 + y2) / 2, p * 6 + 26, p * 2 + 48, { layer: 0, fill: "none", c: "soft", r: 26 });
    [8, 4, 2, 1].forEach((v, k) => lit("h" + v, x0 + (k - 1.5) * p, y1, v, st.h !== undefined && Boolean(st.h & v)));
    [32, 16, 8, 4, 2, 1].forEach((v, k) => lit("m" + v, x0 + (k - 2.5) * p, y2, v, st.m !== undefined && Boolean(st.m & v)));
    const low = y2 + d / 2 + 52;
    g.text("time", x0, low, st.h === undefined ? "" : st.bad ? ["12 giờ?", "hour 12?"] : st.m === undefined ? `${st.h}:??` : `${st.h}:${String(st.m).padStart(2, "0")}`, { size: 24, bold: true, c: st.bad ? "red" : "g1" });
    const cols = W < 500 ? 6 : 12, w = Math.min(66, (W - 6) / cols), top = low + 52;
    if (st.grid) for (let h = 0; h < 12; h++) {
      const x = x0 + (h % cols - (cols - 1) / 2) * w, y = top + Math.floor(h / cols) * 70, v = st.found[h];
      g.text("t" + h, x, y - 14, String(h), { size: 14, c: st.now === h ? "ink" : "soft", bold: st.now === h });
      g.box("f" + h, x, y + 14, w - 6, 36, { t: v === undefined || v === null ? "" : String(v), size: 18, c: v ? "g2" : st.now === h ? "red" : "line", fill: v ? "tint" : "pane", on: st.now === h });
    }
    g.text("floor", 0, top + (12 / cols - 1) * 70 + 42, "");
  },
};
