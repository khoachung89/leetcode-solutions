from collections import deque


class Solution:
    def kSimilarity(self, s1: str, s2: str) -> int:
        if s1 == s2:
            return 0
        n = len(s1)
        seen = {s1}
        queue = deque([s1])
        swaps = 0
        while queue:
            swaps += 1
            for _ in range(len(queue)):
                cur = queue.popleft()
                i = 0
                while cur[i] == s2[i]:  # first position still wrong
                    i += 1
                chars = list(cur)
                for j in range(i + 1, n):
                    # only swaps that put the right letter at i, taken from a position that is itself wrong
                    if cur[j] == s2[i] and cur[j] != s2[j]:
                        chars[i], chars[j] = chars[j], chars[i]
                        nxt = "".join(chars)
                        chars[i], chars[j] = chars[j], chars[i]
                        if nxt == s2:
                            return swaps
                        if nxt not in seen:
                            seen.add(nxt)
                            queue.append(nxt)
        return swaps  # unreachable: s1 and s2 are anagrams
