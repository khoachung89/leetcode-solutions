const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 127, Word Ladder. The words form a graph, and two breadth-first searches spread over it like ripples, one from the first word and one from the last, until they meet. Viewers play, pause, step or scrub, switch language, change speed and try random words.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["hit", "cog", ["hot", "dot", "dog", "lot", "log", "cog"]] },
    wide: { name: ["Nhiều ngã rẽ", "Many branches"], input: ["lead", "gold", ["load", "goad", "gold", "head", "read", "bead", "road", "toad", "goat"]] },
    none: { name: ["Không tới được", "No way through"], input: ["hot", "dog", ["hit", "hat", "dog", "dig"]] },
  },
  random() {
    const pick = (x) => x[Math.floor(Math.random() * x.length)], word = () => pick("cbm") + pick("aou") + pick("tdg");
    for (;;) {
      const set = new Set();
      while (set.size < 9) set.add(word());
      const [begin, end, ...rest] = [...set], list = Math.random() < .9 ? [...rest, end] : rest, L = this.levels(begin, end, list);
      if (L.rows.length <= 6 && L.rows.every((r) => r.length <= 5)) return [begin, end, list];
    }
  },
  // Rows of words by distance from begin; words that cannot be reached come last.
  levels(begin, end, list) {
    const all = [...new Set([begin, ...list, end])], near = (a, b) => [...a].filter((c, i) => c !== b[i]).length === 1, known = new Set(list);
    const links = {}, dist = { [begin]: 0 }, rows = [[begin]];
    all.forEach((a) => { links[a] = all.filter((b) => near(a, b) && (a === begin || a === end && known.has(a) || known.has(a)) && (b === begin || known.has(b))); });
    for (let d = 0; rows[d]; d++) {
      const next = [];
      for (const a of rows[d]) for (const b of links[a]) if (!(b in dist)) { dist[b] = d + 1; next.push(b); }
      if (next.length) rows.push(next);
    }
    const lost = all.filter((a) => !(a in dist));
    return { all, links, dist, rows: lost.length ? [...rows, lost] : rows, lost };
  },
  code: [
    "if end not in words: return 0",
    "unseen = set(words) - {begin, end}",
    "front, back, length = {begin}, {end}, 1",
    "while front and back:",
    "    if len(front) > len(back): front, back = back, front",
    "    nxt = set()",
    "    for word in front:",
    ["        # đổi từng vị trí thành a, b, c... z", "        # change each position to a, b, c... z"],
    "        for cand in one_letter_changes(word):",
    "            if cand in back: return length + 1",
    "            if cand in unseen:",
    "                unseen.remove(cand); nxt.add(cand)",
    "    front, length = nxt, length + 1",
    "return 0",
  ],

  record([begin, end, list]) {
    const steps = [], G = this.levels(begin, end, list), known = list.includes(end), short = known && end in G.dist ? G.dist[end] + 1 : 0, count = list.length;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, side: {}, tree: [], edge: [], ...extra });
    const pairs = (path) => path.slice(1).map((w, i) => [path[i], w]), L = begin.length, b = (w) => `<b>${w}</b>`;
    const say = (n, one, many) => `${n} ${n === 1 ? one : many}`;
    // One shortest chain by plain search, and a look at the detours.
    const from = {}, queue = [begin];
    for (const a of queue) for (const y of G.links[a]) if (y !== begin && !(y in from)) { from[y] = a; queue.push(y); }
    let plain = [];
    if (short) for (let w = end; w; w = w === begin ? null : from[w]) plain.unshift(w);
    let chains = 0, long = [], budget = 20000;
    const walk = (path) => {
      const a = path[path.length - 1];
      if (a === end) { chains++; if (path.length > long.length) long = [...path]; return; }
      for (const y of G.links[a]) if (budget-- > 0 && !path.includes(y)) walk([...path, y]);
    };
    if (short) walk([begin]);

    push(0, [`Đi từ ${begin} tới ${end}`, `From ${begin} to ${end}`], ["Mỗi bước đổi <b>đúng một chữ cái</b>, và từ mới phải có trong từ điển. Chuỗi ngắn nhất gồm bao nhiêu từ, tính cả hai đầu?", "Each step changes <b>exactly one letter</b>, and the new word must be in the dictionary. How many words are in the shortest chain, both ends included?"], { bare: true });
    push(0, ["Vẽ thành bản đồ", "Draw it as a map"], ["Nối hai từ khác nhau đúng một chữ cái. Bài toán trở thành: tìm <b>đường ngắn nhất</b> trên bản đồ này.", "Join two words that differ in exactly one letter. The question becomes: find the <b>shortest route</b> on this map."]);
    push(0, short ? [`Ở đây chuỗi ngắn nhất có ${short} từ`, `Here the shortest chain has ${short} words`] : ["Ở đây không có đường", "Here there is no route"], short ? [`Một chuỗi như thế: ${plain.join(" → ")}. Đáp án là <b>${short}</b>.`, `One such chain: ${plain.join(" → ")}. The answer is <b>${short}</b>.`] : known ? [`Không có cách nào nối ${begin} với ${end}. Khi đó phải trả về <b>0</b>.`, `Nothing connects ${begin} to ${end}. In that case return <b>0</b>.`] : [`${b(end)} không có trong từ điển nên không bao giờ được bước vào. Khi đó phải trả về <b>0</b>.`, `${b(end)} is not in the dictionary, so we may never step on it. In that case return <b>0</b>.`], { chain: plain });

    push(1, ["Đi bừa thì dễ đi vòng", "Wandering leads to detours"], long.length > short ? [`Cứ đi tới từ nào nối được, ta có thể ra ${long.join(" → ")}: <b>${long.length} từ</b> thay vì ${short}.`, `Stepping to any linked word can give ${long.join(" → ")}: <b>${long.length} words</b> instead of ${short}.`] : short ? [`Bản đồ này nhỏ nên không có đường vòng. Với hàng nghìn từ, đi tới đâu hay tới đó <b>không bảo đảm</b> là ngắn nhất.`, `This map is too small for a detour. With thousands of words, the first route found is <b>not guaranteed</b> to be the shortest.`] : ["Đi bừa ở đây chỉ loanh quanh mà không biết lúc nào nên <b>dừng</b>.", "Wandering here only goes around, without knowing when to <b>stop</b>."], { bad: long.length > short ? pairs(long) : [], badWords: long.length > short ? long : [] });
    push(1, ["Thử hết mọi chuỗi thì quá nhiều", "Trying every chain is too much"], [`${short ? `Ngay bản đồ nhỏ này đã có ${chains} chuỗi khác nhau. ` : ""}Thêm từ thì số chuỗi tăng theo <b>cấp số nhân</b>. Từ điển có thể có 5.000 từ.`, `${short ? `Even this small map has ${say(chains, "chain", "different chains")}. ` : ""}More words make the number of chains grow <b>exponentially</b>. The dictionary can hold 5,000 words.`]);

    push(2, ["Lan ra như gợn sóng", "Spread like a ripple"], [`Từ một từ, xét mọi từ cách 1 bước, rồi 2 bước, 3 bước... Lần đầu chạm tới đích chắc chắn là <b>đường ngắn nhất</b>. Đó là tìm kiếm theo chiều rộng (BFS).`, "From one word, visit everything 1 step away, then 2 steps, then 3... The first time we touch the target must be by a <b>shortest route</b>. This is breadth-first search (BFS)."]);
    if (!known) push(2, [`${end} có trong từ điển không?`, `Is ${end} in the dictionary?`], ["Không có, nên khỏi cần tìm: trả về <b>0</b> ngay.", "It is not, so there is nothing to search: return <b>0</b> at once."], { side: { [end]: 2 }, lines: [0] });
    let answer = 0, chain = [], tries = 0;
    if (known) {
      const unseen = new Set(list), side = { [begin]: 0, [end]: 1 }, tree = [], par = {};
      unseen.delete(begin); unseen.delete(end);
      let front = { s: 0, w: [begin] }, back = { s: 1, w: [end] }, length = 1;
      const root = [begin, end];
      const now = (extra) => ({ side: { ...side }, tree: [...tree], live: [...front.w, ...back.w], calc: [{ c: "g0", t: [`rìa sóng ${begin}: <strong>${(front.s ? back : front).w.join(", ") || "∅"}</strong>`, `edge of ${begin}: <strong>${(front.s ? back : front).w.join(", ") || "∅"}</strong>`] }, { c: "g1", t: [`rìa sóng ${end}: <strong>${(front.s ? front : back).w.join(", ") || "∅"}</strong>`, `edge of ${end}: <strong>${(front.s ? front : back).w.join(", ") || "∅"}</strong>`] }, { c: "g4", t: `length <strong>${length}</strong>` }], ...extra });
      push(2, ["Hai gợn sóng, từ hai đầu", "Two ripples, one from each end"], [`Sóng càng lan càng rộng. Cho một sóng đi từ ${b(begin)}, một sóng từ ${b(end)}, mỗi bên chỉ cần đi <b>khoảng nửa đường</b>.`, `A ripple gets wider as it spreads. Start one at ${b(begin)} and one at ${b(end)}: each covers only <b>about half the way</b>.`], now({ lines: [1, 2] }));
      loop: while (front.w.length && back.w.length) {
        const [x, y] = [front, back], swap = front.w.length > back.w.length;
        if (swap) [front, back] = [back, front];
        push(2, [`Mở rộng phía ${root[front.s]}`, `Grow the side of ${root[front.s]}`], swap ? [`Phía ${root[x.s]} đang có ${x.w.length} từ, phía ${root[y.s]} chỉ ${y.w.length}. Mở <b>phía ít hơn</b> cho đỡ việc.`, `The side of ${root[x.s]} has ${x.w.length} words, the side of ${root[y.s]} only ${y.w.length}. Grow the <b>smaller side</b>, it is less work.`] : x.w.length === y.w.length ? [`Rìa hai sóng đều có ${x.w.length} từ, mở phía nào cũng được.`, `Both ripples have ${say(x.w.length, "word", "words")} at the edge, so either side will do.`] : [`Phía ${root[x.s]} có ${x.w.length} từ, ít hơn ${y.w.length} của phía ${root[y.s]}, nên mở phía này.`, `The side of ${root[x.s]} has ${say(x.w.length, "word", "words")}, fewer than ${y.w.length} on the side of ${root[y.s]}, so grow it.`], now({ grow: front.s, lines: [3, 4, 5] }));
        const next = [];
        for (const word of front.w) {
          const fresh = [];
          let meet = null;
          for (let i = 0; i < L && !meet; i++) for (let c = 97; c <= 122; c++) {
            const cand = word.slice(0, i) + String.fromCharCode(c) + word.slice(i + 1);
            tries++;
            if (back.w.includes(cand)) { meet = cand; break; }
            if (unseen.has(cand)) { unseen.delete(cand); next.push(cand); fresh.push(cand); side[cand] = front.s; par[cand] = word; tree.push([word, cand, front.s]); }
          }
          if (meet) {
            const up = (w) => { const out = [w]; while (par[w]) out.push(w = par[w]); return out; };
            chain = [...up(word).reverse(), ...up(meet)];
            if (front.s) chain.reverse();
            answer = length + 1;
            push(2, ["Hai sóng chạm nhau!", "The ripples touch!"], [`Đổi một chữ của ${b(word)} thì được ${b(meet)}, từ đã thuộc phía bên kia. Chuỗi khép lại, thêm một từ nữa: <b>${length} + 1 = ${answer}</b>.`, `One letter changed in ${b(word)} gives ${b(meet)}, which belongs to the other side. The chain closes with one more word: <b>${length} + 1 = ${answer}</b>.`], now({ at: word, hit: [meet], edge: [[word, meet]], lines: [6, 8, 9] }));
            break loop;
          }
          push(2, [`Đổi từng chữ của ${word}`, `Change each letter of ${word}`], fresh.length ? [`Thử ${L} vị trí × 26 chữ cái rồi tra từ điển. Gặp từ mới: ${b(fresh.join(", "))}. Mỗi từ chỉ được nhận <b>một lần</b>.`, `Try ${say(L, "position", "positions")} × 26 letters and look each up. New ${fresh.length > 1 ? "words" : "word"}: ${b(fresh.join(", "))}. A word is taken only <b>once</b>.`] : [`Thử ${L} vị trí × 26 chữ cái: không có từ nào còn mới, cũng không chạm phía bên kia.`, `Try ${say(L, "position", "positions")} × 26 letters: nothing new, and nothing from the other side.`], now({ at: word, hit: fresh, edge: fresh.map((f) => [word, f]), next: [...next], lines: [6, 8, 10, 11] }));
        }
        front.w = next; length++;
        if (!next.length) push(2, [`Phía ${root[front.s]} hết đường`, `The side of ${root[front.s]} is stuck`], ["Sóng này không lan thêm được từ nào mà vẫn chưa chạm sóng kia. Không có đường: trả về <b>0</b>.", "This ripple cannot reach any new word and still has not met the other. There is no route: return <b>0</b>."], now({ grow: front.s, lines: [3, 13] }));
      }
      if (answer !== short || answer && (chain.length !== answer || pairs(chain).some(([p, q]) => !G.links[p].includes(q)))) throw new Error("recorded run differs from one-sided search");
      steps.last = now({});
    }
    const look = answer ? { chain, side: steps.last.side, tree: [] } : known ? { side: steps.last.side, tree: steps.last.tree } : { side: { [end]: 2 } };
    delete steps.last;
    push(3, [`Đáp án: ${answer}`, `Answer: ${answer}`], answer ? [`${chain.join(" → ")}: <b>${answer} từ</b>. Có thể có chuỗi khác cùng độ dài, nhưng không có chuỗi ngắn hơn.`, `${chain.join(" → ")}: <b>${answer} words</b>. Other chains may be equally long, but none is shorter.`] : [`Không có chuỗi nào từ ${begin} tới ${end}.`, `There is no chain from ${begin} to ${end}.`], { ...look, lines: [answer ? 9 : known ? 13 : 0] });
    push(3, ["Chi phí", "Cost"], ["N từ, mỗi từ dài L, được mở rộng nhiều nhất một lần, mỗi lần thử 26·L cách đổi: khoảng <b>O(26·N·L)</b> lần tra từ điển. Bộ nhớ O(N·L).", "Each of N words of length L is grown at most once, trying 26·L changes: about <b>O(26·N·L)</b> dictionary lookups. Memory is O(N·L)."], look);
    push(3, ["Điều nên nhớ", "What to remember"], ["Hỏi <b>ít bước nhất</b>, mỗi bước như nhau: nghĩ tới BFS. Biết cả điểm đầu lẫn điểm cuối thì cho hai sóng đi ngược chiều nhau, luôn mở sóng nhỏ hơn.", "<b>Fewest steps</b>, all steps equal: think of BFS. If both ends are known, send two ripples toward each other and always grow the smaller one."], look);
    return { begin, end, known, L: G, answer, steps };
  },

  draw(st, g, { begin, end, known, L }) {
    const { W } = g, flat = W >= 600, rows = L.rows, most = Math.max(...rows.map((r) => r.length)), chars = begin.length, count = rows.length;
    const big = flat ? 1.3 : 1, bw = Math.max(44, chars * 11 + 18) * big, bh = 34 * big, along = flat ? Math.min(170, (W - bw - 8) / Math.max(count - 1, 1)) : 58, across = flat ? 76 : Math.min(92, (W - 4) / most), spot = {};
    const top = 24 + bh / 2, mid = flat ? top + (most - 1) * across / 2 : W / 2;
    rows.forEach((row, d) => row.forEach((w, i) => {
      const a = (d - (count - 1) / 2) * along, c = (i - (row.length - 1) / 2) * across;
      spot[w] = flat ? [W / 2 + a, mid + c] : [W / 2 + c, top + d * along];
    }));
    const color = ["g0", "g1", "soft"], same = (e, a, b) => e[0] === a && e[1] === b || e[0] === b && e[1] === a;
    if (!st.bare) L.all.forEach((a, k) => L.all.slice(k + 1).forEach((b) => {
      if (!L.links[a].includes(b) && !L.links[b].includes(a)) return;
      const hot = st.edge.some((e) => same(e, a, b)), bad = st.bad?.some((e) => same(e, a, b)), tree = st.tree.find((e) => same(e, a, b)), i = st.chain ? st.chain.indexOf(a) : -1, good = i >= 0 && (st.chain[i + 1] === b || st.chain[i - 1] === b);
      // Words of one row that are not neighbours get a curved link.
      const row = rows.find((r) => r.includes(a) && r.includes(b)), gap = row ? Math.abs(row.indexOf(a) - row.indexOf(b)) : 0;
      const [p, q] = row && row.indexOf(a) > row.indexOf(b) ? [b, a] : [a, b];
      g.line("e" + [a, b], ...spot[p], ...spot[q], { c: hot || bad ? "red" : good ? "g2" : tree ? color[tree[2]] : "line", w: hot || bad || good || tree ? 5 : 2, dash: bad, bend: gap > 1 ? (flat ? -1 : 1) * (12 + gap * 9) : 0 });
    }));
    for (const w of L.all) {
      const s = st.side[w], good = st.chain?.includes(w), at = st.at === w, hit = st.hit?.includes(w), bad = st.badWords?.includes(w), live = st.live?.includes(w) || st.next?.includes(w), grow = st.grow === s && st.live?.includes(w), out = w === end && !known;
      g.box("w" + w, ...spot[w], bw, bh, { t: w, size: 17 * big, bold: at || good || w === begin || w === end, r: s === 1 ? 2 : 14, c: at || hit || bad ? "red" : good ? "g2" : s !== undefined ? color[s] : w === begin || w === end ? "ink" : "soft", fill: at ? "solid" : good || live || hit ? "tint" : "pane", on: at || hit || good || live || grow, dash: out, edge: s !== undefined ? 2 : 1 });
    }
    const name = (w, words, key) => { const [x, y] = spot[w], half = g.t(words).length * 3.8; g.text(key, flat ? Math.max(half + 2, Math.min(W - half - 2, x)) : x, y - bh / 2 - 11, words, { size: 14, bold: true, c: "ink" }); };
    if (flat || rows[0].length === 1) name(begin, ["đầu", "start"], "ns");
    const [ex, ey] = spot[end], er = rows.find((r) => r.includes(end));
    if (flat) g.text("ne", known ? ex : Math.max(78, Math.min(W - 78, ex)), ey + bh / 2 + 11, known ? ["đích", "target"] : ["không có trong từ điển", "not in the dictionary"], { size: 14, bold: true, c: known ? "ink" : "red" });
    else g.text("ne", Math.max(48, Math.min(W - 48, ex)), ey + bh / 2 + 11, known ? ["đích", "target"] : ["ngoài từ điển", "not in list"], { size: 13, bold: true, c: known ? "ink" : "red" });
    const y = flat ? mid + (most - 1) * across / 2 + bh / 2 + 44 : top + (count - 1) * along + bh / 2 + 40;
    if (st.live) {
      g.box("k0", W / 2 - 128, y, 24, 18, { r: 9, c: "g0", fill: "tint", edge: 2 });
      g.text("k0t", W / 2 - 110, y, [`sóng từ ${begin}`, `ripple from ${begin}`], { a: "start", size: 14 });
      g.box("k1", W / 2 + 24, y, 24, 18, { r: 2, c: "g1", fill: "tint", edge: 2 });
      g.text("k1t", W / 2 + 42, y, [`sóng từ ${end}`, `ripple from ${end}`], { a: "start", size: 14 });
    }
    g.text("floor", 0, y + 4, "");
  },
};
