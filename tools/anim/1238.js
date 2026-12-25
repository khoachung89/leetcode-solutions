const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1238, Circular Permutation in Binary Representation. Build a ring by mirroring: copy it backwards with one new bit switched on, and neighbours still differ in one bit. Then flip the same bits everywhere so that 0 becomes start. Viewers play, pause, step or scrub, switch language, change speed and try random small n and any start.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [3, 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [2, 3] },
    ex1: { name: ["Bắt đầu từ 0", "Starting at 0"], input: [4, 0] },
  },
  expected: () => undefined,
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(1, 6); return [n, r(0, 2 ** n - 1)];
  },
  code: [
    ["số thứ i của vòng Gray:     g(i) = i XOR (i >> 1)          (bắt đầu từ 0,     kề nhau khác 1 bit)", "number i of the Gray ring:     g(i) = i XOR (i >> 1)          (starts at 0,     neighbours differ in 1 bit)"],
    ["trả về start XOR g(i) với mọi i từ 0 đến 2ⁿ − 1", "return start XOR g(i) for every i from 0 to 2ⁿ − 1"],
  ],

  record([n, s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const N = 1 << n, G = Array.from({ length: N }, (_, i) => i ^ (i >> 1)), answer = G.map((v) => v ^ s), pc = (x) => { let c = 0; while (x) { x &= x - 1; c++; } return c; }; answer.forEach((v, i) => { if (pc(v ^ answer[(i + 1) % N]) !== 1) throw new Error("ring"); }); if (new Set(answer).size !== N || answer[0] !== s) throw new Error("perm"); const sm = n <= 4, B = (v, w = n) => v.toString(2).padStart(w, "0"), nat = Array.from({ length: N }, (_, i) => (s + i) % N), bd = nat.filter((v, i) => pc(v ^ nat[(i + 1) % N]) !== 1).length;
    push(0, [`Xếp các số 0 tới ${num(N - 1)} thành vòng`, `Put 0 to ${numE(N - 1)} in a ring`], [`Bắt đầu ở <b>${num(s)}</b>. Hai số kề nhau chỉ <b>khác đúng một bit</b>, kể cả số cuối với số đầu.`, `Start at <b>${numE(s)}</b>. Neighbours must <b>differ in exactly one bit</b>, the last and the first included.`], { V: [], w: n });
    push(0, sm ? [N <= 8 ? answer.join(", ") : `${answer.slice(0, 6).join(", ")}, …`, N <= 8 ? answer.join(", ") : `${answer.slice(0, 6).join(", ")}, …`] : [`Một vòng ${num(N)} số`, `A ring of ${numE(N)} numbers`], ["Đây là một cách xếp đúng. Có thể có nhiều cách.", "This is one valid ring. There may be others."], { V: sm ? answer : [], w: n });
    push(1, ["Cứ đếm lần lượt lên?", "Just count upwards?"], bd ? [`Hỏng ở <b>${num(bd)}</b> chỗ. Ví dụ từ 1 sang 2 là ${B(1)} thành ${B(2 % N)}: đổi hai bit.`, `It breaks in <b>${numE(bd)}</b> place${es(bd)}. For example 1 to 2 is ${B(1)} to ${B(2 % N)}: two bits change.`] : ["Với 1 bit thì được, nhưng nhiều bit hơn là hỏng: 01 sang 10 đổi cả hai bit.", "Fine for 1 bit, but it breaks with more: 01 to 10 changes both bits."], { V: sm ? nat : [], w: n });
    if (sm) { push(2, ["Bắt đầu với một bit: 0, 1", "Begin with one bit: 0, 1"], ["Vòng nhỏ nhất, chỉ có hai số.", "The smallest ring, just two numbers."], { V: G.slice(0, 2), w: 1, lines: [0] }); for (let b = 2; b <= n; b++) push(2, [`Soi gương, bật thêm bit thứ ${b}`, `Mirror it and switch on bit ${b}`], [`Chép vòng cũ theo <b>chiều ngược lại</b>, thêm số 1 vào trước. Ở hai chỗ nối, hai số chỉ khác nhau <b>đúng bit mới</b>.`, `Copy the old ring <b>backwards</b> with a 1 in front. At the two joints, numbers differ in <b>just the new bit</b>.`], { V: G.slice(0, 1 << b), w: b, h: 1, lines: [0] }); push(2, s ? [`Lật các bit của ${s} (${B(s)}) ở mọi số`, `Flip the bits of ${s} (${B(s)}) everywhere`] : ["Bắt đầu từ 0 thì không cần lật gì", "Starting at 0 needs no flipping"], s ? ["Cả hai số kề nhau cùng bị lật <b>những bit như nhau</b>, nên chúng vẫn khác đúng một bit. Số 0 đầu vòng thành start.", "Both neighbours have the <b>same bits</b> flipped, so they still differ in exactly one. The 0 at the front becomes start."] : ["XOR với 0 giữ nguyên mọi số.", "XOR with 0 keeps every number."], { V: answer, w: n, f: 1, lines: [1] }); } else push(2, ["Soi gương, rồi lật bit", "Mirror, then flip bits"], ["Công thức i XOR (i >> 1) cho đúng vòng Gray, XOR thêm start để đổi điểm bắt đầu.", "i XOR (i >> 1) gives the Gray ring; one more XOR with start moves the beginning."], { V: [], w: n, lines: [0, 1] });
    end([sm && N <= 8 ? `<b>${answer.join(", ")}</b>` : `Vòng ${num(N)} số, bắt đầu ở ${num(s)}.`, sm && N <= 8 ? `<b>${answer.join(", ")}</b>` : `A ring of ${numE(N)} numbers starting at ${numE(s)}.`], ["Mỗi số một phép tính: <b>O(2ⁿ)</b>.", "One small sum per number: <b>O(2ⁿ)</b>."], ["XOR mọi thứ với <b>cùng một số</b> không làm đổi khoảng cách giữa chúng.", "XORing everything with the <b>same number</b> never changes how far apart they are."], { V: sm ? answer : [], w: n, f: 1 });
    return { answer, steps, n, N, s, sm, answer };
  },

  draw(st, g, { n, N, s, sm }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(vòng quá lớn để vẽ)", "(the ring is too large to draw)"]); else { const V = st.V, k = V.length || N, bw = 12 + n * 9, R = Math.min(W / 2 - bw / 2 - 8, n === 4 ? 128 : n === 3 ? 100 : n === 2 ? 74 : 50), cy = y + R + 18, at = (i) => { const a = (-90 + (360 * i) / k) * Math.PI / 180; return [W / 2 + R * Math.cos(a), cy + R * Math.sin(a)]; }, pc = (x) => { let c = 0; while (x) { x &= x - 1; c++; } return c; }; for (let i = 0; i < k; i++) { if (k === 2 && i === 1) break; const [x1, q1] = at(i), [x2, q2] = at((i + 1) % k), ok = !V.length || pc(V[i] ^ V[(i + 1) % k]) === 1; g.line("e" + i, x1, q1, x2, q2, { c: !V.length ? "line" : ok ? "g2" : "red", w: ok ? 3 : 3.5, dash: !!V.length && !ok }); } for (let i = 0; i < k; i++) { const [x, q] = at(i), v = V[i]; g.box("n" + i, x, q, bw, 26, { t: v == null ? "" : v.toString(2).padStart(st.w, "0"), size: 14, bold: true, r: 8, c: v == null ? "line" : i === 0 && !st.h ? "g3" : st.h && i >= k / 2 ? "g1" : "g0", fill: v == null ? "pane" : "tint", on: v != null && i === 0 && !st.h, layer: 2 }); if (v != null) { const a = Math.atan2(q - cy, x - W / 2), q2 = 27; if (R > 70 && k > 2) g.text("v" + i, x - Math.cos(a) * (q2 + (n === 4 ? 12 : 6)), q - Math.sin(a) * q2, String(v), { size: 13, c: "soft", bold: true }); } } if (st.f && s) g.text("cx", W / 2, cy, "XOR " + s.toString(2).padStart(n, "0"), { size: 15, bold: true, c: "g3" }); else if (st.h) g.text("cx", W / 2, cy, ["soi gương", "mirrored"], { size: 14, bold: true, c: "g1" }); y = cy + R + 24; }
    if (st.done) ans(["vòng hoàn chỉnh", "a full ring"]);
    g.text("floor", 0, y, "");
  },
};
