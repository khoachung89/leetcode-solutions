const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 237, Delete Node in a Linked List. The node before cannot be reached, so this node cannot be cut out. Instead it takes over the value of the next node, and the next node is the one that is unlinked. Viewers play, pause, step or scrub, switch language, change speed and try random lists of 2 to 7 different numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 8, 5, 1, 9], 5] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[4, 5, 1, 9], 5] },
    ex1: { name: ["Nút đầu danh sách", "The very first node"], input: [[1, 2], 1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const S = new Set(), n = r(2, 7); while (S.size < n) S.add(r(1, 30)); const L = [...S]; return [L, L[r(0, n - 2)]];
  },
  code: [
    ["hàm chỉ nhận được nút x,     không có đầu danh sách", "the function gets node x only,     not the head"],
    ["x.giá_trị = x.sau.giá_trị          (đóng vai nút kế tiếp)", "x.value = x.next.value          (become the next node)"],
    ["x.sau = x.sau.sau          (bỏ nút kế tiếp ra khỏi chuỗi)", "x.next = x.next.next          (unlink the next node)"],
  ],

  record([L, v]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = L.length, k = L.indexOf(v), w = L[k + 1], answer = [...L.slice(0, k), ...L.slice(k + 1)], sm = n <= 8, ls = (l, f) => l.slice(0, 10).map(f).join(" → ") + (l.length > 10 ? " → …" : "");
    push(0, [`Xóa số ${num(v)} mà chỉ có nút của nó`, `Delete ${numE(v)}, given only its node`], ["Danh sách một chiều. Hàm <b>chỉ nhận đúng nút này</b>, không có đầu danh sách. Nút này không phải nút cuối.", "A one-way list. The function <b>gets just this node</b>, not the head. It is never the last node."], { z: 0 });
    push(0, [`Còn lại: ${ls(answer, num)}`, `What remains: ${ls(answer, numE)}`], [`Số ${num(v)} biến mất, các số khác giữ nguyên thứ tự.`, `${numE(v)} is gone, the others keep their order.`], { z: 4 });
    push(1, ["Cho nút đứng trước trỏ vượt qua?", "Let the node before skip over it?"], k ? [`Đó là cách xóa quen thuộc, nhưng mũi tên chỉ đi <b>một chiều</b>: từ nút ${num(v)} không quay lại nút ${num(L[k - 1])} được.`, `That is the usual way, but arrows go <b>one way</b> only: from ${numE(v)} we cannot get back to ${numE(L[k - 1])}.`] : ["Đó là cách xóa quen thuộc, nhưng mũi tên chỉ đi <b>một chiều</b> nên từ một nút không quay lại nút trước được. Ở đây còn không có nút trước.", "That is the usual way, but arrows go <b>one way</b> only, so we cannot get back to the node before. Here there is not even one."], { z: 0, bad: 1 });
    push(2, ["Giá trị phải biến mất, không phải cái nút", "The value must go, not the node itself"], ["Ta sửa được <b>nút này và mọi thứ phía sau</b>. Nút kế tiếp thì xóa dễ, vì ta đang đứng ngay trước nó. Vậy cho nút này <b>đóng vai nút kế tiếp</b>.", "We may change <b>this node and all that follows</b>. The next node is easy to remove, since we stand right before it. So let this node <b>play the part of the next one</b>."], { z: 1, lines: [0] });
    push(2, [`Chép ${num(w)} từ nút kế tiếp sang`, `Copy ${numE(w)} from the next node`], [`Tạm thời có <b>hai số ${num(w)}</b> đứng cạnh nhau, còn ${num(v)} đã mất.`, `For a moment there are <b>two ${numE(w)}s</b> side by side, and ${numE(v)} is gone.`], { z: 2, lines: [1] });
    push(2, ["Trỏ vượt qua nút kế tiếp", "Point past the next node"], k + 2 < n ? [`Mũi tên giờ đi thẳng tới ${num(L[k + 2])}. Nút thừa không còn ai trỏ tới.`, `The arrow now goes straight to ${numE(L[k + 2])}. Nothing points to the spare node any more.`] : ["Nút kế tiếp là nút cuối, nên nút này thành nút cuối.", "The next node was the last one, so this node becomes the last."], { z: 3, lines: [2] });
    end([`<b>${ls(answer, num)}</b>`, `<b>${ls(answer, numE)}</b>`], ["Hai phép gán: <b>O(1)</b>, dài ngắn thế nào cũng vậy.", "Two assignments: <b>O(1)</b>, however long the list."], ["Không với tới chỗ cần sửa? Xem có thể <b>dời việc sang chỗ với tới được</b> không.", "Can't reach the place that needs changing? See whether the job can <b>move to a place you can reach</b>."], { z: 4 });
    return { answer, steps, L, k, n, sm, answer };
  },

  draw(st, g, { L, k, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const mi = (v) => String(v).replace("-", "−"); if (!sm) note("b", ["(danh sách quá dài để vẽ)", "(list too long to draw)"]); else { const u = Math.min(62, (W - 8) / n), bw = u * 0.66, X = (i) => W / 2 + (i - (n - 1) / 2) * u, yy = y + 56, z = st.z, sk = z >= 3; L.forEach((v, i) => { if (z === 4 && i === k + 1) return; if (i + 1 < n && !(sk && i === k)) { const cut = st.bad && i === k - 1; g.line("a" + i, X(i) + bw / 2 + 1, yy, X(i + 1) - bw / 2 - 2, yy, { c: sk && i === k + 1 ? "line" : cut ? "red" : "ink", w: 2, arrow: true, dash: sk && i === k + 1 }); } }); if (sk && k + 2 < n) g.line("sk", X(k) + bw * 0.2, yy - 19, X(k + 2) - bw * 0.2, yy - 19, { c: "g2", w: 2.8, arrow: true, bend: 22 }); if (st.bad && k) g.line("bk", X(k) - bw * 0.2, yy + 19, X(k - 1) + bw * 0.2, yy + 19, { c: "red", w: 2.4, arrow: true, dash: true, bend: 18 }); if (z === 2) g.line("cp", X(k + 1) - bw * 0.1, yy - 19, X(k) + bw * 0.1, yy - 19, { c: "g1", w: 2.6, arrow: true, bend: -18 }); L.forEach((v, i) => { const me = i === k, nx = i === k + 1; if (z === 4 && nx) return; const val = me && z >= 2 ? L[k + 1] : v, s = mi(val), un = z === 1 && i < k; g.box("n" + i, X(i), yy, bw, 36, { t: s, size: Math.max(11, Math.min(17, (bw / s.length) * 1.4)), bold: true, r: 7, c: z === 4 ? "g2" : me ? (z >= 2 ? "g2" : "g1") : nx && z === 3 ? "line" : nx && z >= 1 ? "g0" : "soft", fill: me && z !== 4 ? "solid" : nx && z === 3 ? "none" : "tint", dash: un || (nx && z === 3) }); }); if (z < 4) g.text("x", X(k), yy + (st.bad ? 48 : 32), g.t(["nút được cho", "given node"]), { size: 13, bold: true, c: "g1", a: k === 0 && X(0) < 50 ? "start" : k === n - 1 && W - X(k) < 50 ? "end" : "middle" }); y = yy + 62; }
    if (st.done) ans(n <= 9 ? "[" + answer.map(mi).join(", ") + "]" : [`${n - 1} nút`, `${n - 1} nodes`]);
    g.text("floor", 0, y, "");
  },
};
