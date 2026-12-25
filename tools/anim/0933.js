const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 933, Number of Recent Calls. A queue keeps the calls of the last 3000 milliseconds, and stale ones leave from the front. Viewers play, pause, step or scrub, switch language, change speed and try random calls. It reads like a queue visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["RecentCounter", "ping", "ping", "ping", "ping", "ping", "ping"], [[], [1], [100], [3001], [3002], [3150], [6100]]] },
    far: { name: ["Gọi cách xa nhau", "Calls far apart"], input: [["RecentCounter", "ping", "ping", "ping", "ping"], [[], [1], [10000], [10001], [20000]]] },
    burst: { name: ["Nhiều cuộc cùng lúc hết hạn", "Several expire at once"], input: [["RecentCounter", "ping", "ping", "ping", "ping", "ping"], [[], [1], [2], [3], [4], [3004]]] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n), m = 5 + f(3); let t = 0; return [["RecentCounter", ...Array(m).fill("ping")], [[], ...Array.from({ length: m }, () => [t += 1 + f(f(3) ? 1500 : 4000)])]]; },
  code: [
    "def __init__(self):",
    "    self.calls = deque()",
    "def ping(self, t):",
    "    self.calls.append(t)",
    "    while self.calls[0] < t - 3000:",
    "        self.calls.popleft()",
    "    return len(self.calls)",
  ],

  record([ops, args]) {
    const T = args.slice(1).map((a) => a[0]), n = T.length, steps = [], answer = [null];
    // Reference answer: count every earlier call again.
    const plain = [null, ...T.map((t, i) => T.slice(0, i + 1).filter((x) => x >= t - 3000).length)], want = plain.slice(1).join(", ");
    let head = 0, seen = 0;
    const out = () => [{ c: "g2", t: [`kết quả <strong>${answer.slice(1).join(", ") || "–"}</strong>`, `answers <strong>${answer.slice(1).join(", ") || "–"}</strong>`] }];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, head, seen, ...extra }), show = (v) => String(v).replace("-", "−");

    push(0, ["Có bao nhiêu cuộc gọi gần đây?", "How many recent calls?"], ["Mỗi lần <b>ping(t)</b>, trả về số cuộc gọi trong đoạn <b>từ t − 3000 đến t</b>, tính cả cuộc này. Thời điểm luôn tăng dần.", "Each <b>ping(t)</b> returns how many calls came <b>from t − 3000 to t</b>, this one included. Times always grow."], { all: true });
    push(0, ["Kết quả mong muốn", "What we want"], [`<b>${want}</b>`, `<b>${want}</b>`], { all: true });
    push(1, ["Lưu hết rồi đếm lại mỗi lần?", "Store everything and recount?"], ["Danh sách <b>dài mãi</b>, mỗi lần ping lại đếm từ đầu.", "The list <b>grows forever</b>, and every ping counts from the start."], { all: true });
    push(1, ["Cuộc nào đã cũ thì cũ mãi", "Once stale, always stale"], ["t chỉ tăng, nên cuộc gọi hết hạn <b>không bao giờ dùng lại</b>. Vì xếp theo thời gian, chúng luôn nằm <b>ở đầu hàng đợi</b>.", "t only grows, so an expired call is <b>never needed again</b>. In time order, such calls are always <b>at the front of the queue</b>."], { all: true });

    push(2, ["Hàng đợi trống", "The queue is empty"], ["Chưa có cuộc gọi nào.", "No calls yet."], { calc: out(), lines: [0, 1] });
    T.forEach((t, i) => {
      const old = head;
      seen = i + 1;
      while (T[head] < t - 3000) head++;
      const gone = head - old, size = seen - head;
      answer.push(size);
      push(2, [`ping(${t}) trả về ${size}`, `ping(${t}) returns ${size}`], [`Giữ từ ${show(t - 3000)} trở đi. ${gone ? `<b>Bỏ ${gone} cuộc cũ</b> ở đầu.` : "Không có cuộc nào hết hạn."}`, `Keep from ${show(t - 3000)} on. ${gone ? `<b>Drop ${gone} stale call${gone === 1 ? "" : "s"}</b> from the front.` : "None has expired."}`], { i, old, calc: out(), lines: gone ? [2, 3, 4, 5, 6] : [2, 3, 4, 6] });
    });
    if (JSON.stringify(answer) !== JSON.stringify(plain)) throw new Error("recorded run differs from recounting");

    push(3, ["Xong", "Done"], [`Các lần ping trả về <b>${want}</b>.`, `The pings return <b>${want}</b>.`], { lines: [6] });
    push(3, ["Chi phí", "Cost"], ["Mỗi cuộc gọi vào một lần, ra một lần: trung bình <b>O(1)</b> mỗi ping. Hàng đợi chứa nhiều nhất <b>3001</b> cuộc.", "Each call enters once and leaves once: <b>O(1)</b> per ping on average. The queue holds at most <b>3001</b> calls."]);
    push(3, ["Điều nên nhớ", "What to remember"], ["“Trong khoảng thời gian gần nhất” thì dùng <b>hàng đợi</b>: thêm ở cuối, bỏ ở đầu. Đó là <b>cửa sổ trượt</b> trên dòng dữ liệu.", "“Within the last while” calls for a <b>queue</b>: add at the back, drop at the front. It is a <b>sliding window</b> over a stream."]);
    return { T, n, answer, steps };
  },

  draw(st, g, { T, n }) {
    const { W } = g, p = Math.min(84, (W - 14) / Math.max(n, 4)), w = p - Math.min(9, p * .16), h = 46, y = 62, X = (i) => W / 2 + (i - (n - 1) / 2) * p, in2 = st.seen > st.head;
    if (in2) g.box("win", (X(st.head) + X(st.seen - 1)) / 2, y, (st.seen - st.head) * p + 1, h + 18, { t: "", c: "g2", fill: "none", r: 13, layer: 0 });
    T.forEach((t, i) => { const s = String(t), q = i >= st.head && i < st.seen, now = st.i === i, lost = st.i !== undefined && i >= st.old && i < st.head; if (i >= st.seen && !st.all) return; g.box("c" + i, X(i), y, w, h, { t: s, size: Math.min(20, (w - 5) / s.length * 1.7), c: now ? "g1" : lost ? "red" : q ? "g2" : "g0", fill: q ? "tint" : "pane", on: now, dash: lost, dim: !q && !lost && !st.all && .35, pop: now }); });
    if (in2) { g.text("fr", X(st.head), y + h / 2 + 26, ["đầu", "front"], { size: 14, c: "g2" }); if (st.seen - 1 > st.head) g.text("bk", X(st.seen - 1), y + h / 2 + 26, ["cuối", "back"], { size: 14, c: "g2" }); }
    if (st.i !== undefined) g.text("lim", W / 2, 14, [`giữ từ ${T[st.i] - 3000} đến ${T[st.i]}`.replace("-", "−"), `keep ${T[st.i] - 3000} to ${T[st.i]}`.replace("-", "−")], { size: 16, bold: true, c: "g1" });
    g.text("floor", 0, y + h / 2 + 42, "");
  },
};
