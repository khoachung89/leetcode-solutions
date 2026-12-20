from typing import List


class Solution:
    def longestRepeating(self, s: str, queryCharacters: str, queryIndices: List[int]) -> List[int]:
        n = len(s)
        size = 1
        while size < n:
            size *= 2
        # Per node: length, longest run touching the left end (pre), the right end (suf),
        # longest run anywhere (best), and the first / last character (empty for padding).
        length = [0] * (2 * size)
        pre = [0] * (2 * size)
        suf = [0] * (2 * size)
        best = [0] * (2 * size)
        first = [""] * (2 * size)
        last = [""] * (2 * size)

        def pull(v: int) -> None:
            a, b = 2 * v, 2 * v + 1
            length[v] = length[a] + length[b]
            first[v] = first[a] if length[a] else first[b]
            last[v] = last[b] if length[b] else last[a]
            join = length[a] > 0 and length[b] > 0 and last[a] == first[b]
            pre[v] = pre[a] + pre[b] if join and pre[a] == length[a] else pre[a]
            suf[v] = suf[b] + suf[a] if join and suf[b] == length[b] else suf[b]
            best[v] = max(best[a], best[b], suf[a] + pre[b] if join else 0)

        def set_leaf(i: int, ch: str) -> None:
            v = size + i
            length[v] = pre[v] = suf[v] = best[v] = 1
            first[v] = last[v] = ch

        for i, ch in enumerate(s):
            set_leaf(i, ch)
        for v in range(size - 1, 0, -1):
            pull(v)

        answer = []
        for ch, i in zip(queryCharacters, queryIndices):
            set_leaf(i, ch)
            v = (size + i) // 2
            while v:
                pull(v)
                v //= 2
            answer.append(best[1])
        return answer
