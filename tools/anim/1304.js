const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1304, Find N Unique Integers Sum up to Zero. Every number comes with its opposite, and an odd count gets a zero. Viewers play, pause, step or scrub, switch language, change speed and try random n. It reads like a number line symmetry visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [5] },
    even: { name: ["n chẵn", "An even n"], input: [4] },
    one: { name: ["n = 1", "n = 1"], input: [1] },
  },
  expected: (c) => (c.output.$check ? undefined : c.output),
  raw: (x) => x,
  random() { return [1 + Math.floor(Math.random() * 11)]; },
  code: [
    "res = []",
    "for k in range(1, n // 2 + 1):",
    "    res.append(k)",
    "    res.append(-k)",
    "if n % 2 == 1:",
    "    res.append(0)",
    "return res",
  ],

  record([n]) {
    const steps = [], res = [], h = Math.floor(n / 2), show = (v) => String(v).replace("-", "−"), list = () => res.length > 12 ? res.slice(0, 8).map(show).join(", ") + ", …" : res.map(show).join(", ");
    const calc = () => [{ c: "g2", t: [`tổng <strong>${res.reduce((a, b) => a + b, 0)}</strong>`, `sum <strong>${res.reduce((a, b) => a + b, 0)}</strong>`] }];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, res: [...res], ...extra }), final = [...Array.from({ length: h }, (_, i) => [i + 1, -i - 1]).flat(), ...(n % 2 ? [0] : [])];

    push(0, [`${n} số khác nhau, tổng bằng 0`, `${n} different number${n === 1 ? "" : "s"} adding up to 0`], ["Đáp án nào đúng cũng được nhận.", "Any correct answer is accepted."]);
    push(0, ["Một đáp án", "One answer"], [final.length > 12 ? "Mỗi số đi cùng số đối của nó." : `<b>[${final.map(show).join(", ")}]</b>`, final.length > 12 ? "Each number with its opposite." : `<b>[${final.map(show).join(", ")}]</b>`], { res: final });
    push(1, ["Chọn bừa rồi sửa số cuối?", "Pick anything, then fix the last one?"], ["Số cuối phải bù cho đủ, và có thể <b>trùng</b> với số đã chọn.", "The last number must balance the rest, and it may <b>repeat</b> one already chosen."]);
    push(1, ["Ghép từng số với số đối", "Pair each number with its opposite"], ["<b>k và −k</b> luôn cộng lại bằng 0 và không trùng ai. Nếu n lẻ thì thêm <b>số 0</b> ở giữa.", "<b>k and −k</b> always add to 0 and never repeat. If n is odd, add <b>a 0</b> in the middle."]);

    push(2, ["Chưa có số nào", "Nothing chosen yet"], [`Cần ${h} cặp${n % 2 ? " và một số 0" : ""}.`, `We need ${h} pair${h === 1 ? "" : "s"}${n % 2 ? " and one zero" : ""}.`], { calc: calc(), lines: [0] });
    for (let k = 1; k <= h; k++) { res.push(k, -k); if (h <= 12 || k === h) push(2, [`Thêm ${k} và −${k}`, `Add ${k} and −${k}`], ["Tổng vẫn bằng 0.", "The sum is still 0."], { k, calc: calc(), lines: [1, 2, 3] }); }
    if (n % 2) { res.push(0); push(2, ["n lẻ: thêm số 0", "n is odd: add a 0"], ["Số 0 không làm đổi tổng, và chưa ai dùng nó.", "Zero does not change the sum, and nobody has used it."], { k: 0, calc: calc(), lines: [4, 5] }); }
    else push(2, ["n chẵn: đủ rồi", "n is even: complete"], ["Không cần số 0.", "No zero is needed."], { calc: calc(), lines: [4] });
    // Independent test of the answer: right length, no repeats, sum zero.
    if (res.length !== n || new Set(res).size !== n || res.reduce((a, b) => a + b, 0) !== 0) throw new Error("the answer breaks the rules");

    push(3, ["Xong", "Done"], [`Trả về <b>[${list()}]</b>.`, `Return <b>[${list()}]</b>.`], { lines: [6] });
    push(3, ["Chi phí", "Cost"], ["Viết ra n số: thời gian <b>O(n)</b>, ngoài kết quả chỉ cần <b>O(1)</b>.", "Writing n numbers: <b>O(n)</b> time, <b>O(1)</b> memory beyond the answer."]);
    push(3, ["Điều nên nhớ", "What to remember"], ["Bài “dựng một đáp án bất kỳ”: tìm một <b>mẫu đối xứng</b> luôn đúng, thay vì thử và sửa.", "For “build any valid answer”, look for <b>a symmetric pattern</b> that always works instead of trial and repair."]);
    return { n, h, show, answer: [...res], steps };
  },

  draw(st, g, { h, show }) {
    const { W } = g, m = Math.max(2 * h + 1, 3), p = Math.min(64, (W - 12) / m), s = p - Math.min(8, p * .18), y = 76, X = (v) => W / 2 + v * p, M = (m - 1) / 2;
    g.line("ax", X(-M) - s / 2, y, X(M) + s / 2, y, { c: "line", w: 2, layer: 0 });
    for (let v = -M; v <= M; v++) { const on = st.res.includes(v), now = st.k !== undefined && Math.abs(v) === st.k, t = show(v); g.box("v" + v, X(v), y, s, s, { t, size: Math.min(24, s * .48, (s - 4) / t.length * 1.7), r: s / 2, c: !on ? "line" : v > 0 ? "g0" : v < 0 ? "g1" : "g3", fill: on ? "tint" : "pane", on: now, dash: !on }); }
    if (st.k) { g.line("pair", X(-st.k), y - s / 2 - 8, X(st.k), y - s / 2 - 8, { bend: Math.min(26, 10 + st.k * 4), c: "g2", w: 3 }); g.text("z", W / 2, y + s / 2 + 24, `${st.k} + (−${st.k}) = 0`, { size: 18, bold: true, c: "g2" }); }
    g.text("floor", 0, y + s / 2 + 42, "");
  },
};
