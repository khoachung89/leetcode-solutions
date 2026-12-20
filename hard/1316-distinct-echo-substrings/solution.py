class Solution:
    def distinctEchoSubstrings(self, text: str) -> int:
        n = len(text)
        # lcp(i, j) = length of the common prefix of text[i:] and text[j:].
        # Row i of the lcp table depends only on row i + 1, so we keep two rows.

        # Pass 1: best[p] = max over q < p of lcp(q, p). A substring starting
        # at p with length m is the first occurrence of its text iff best[p] < m.
        best = [0] * n
        prev = [0] * (n + 1)
        for i in range(n - 1, -1, -1):
            cur = [0] * (n + 1)
            c = text[i]
            for j in range(i + 1, n):
                if text[j] == c:
                    v = prev[j + 1] + 1
                    cur[j] = v
                    if v > best[j]:
                        best[j] = v
            prev = cur

        # Pass 2: text[i:i+2L] is an echo iff lcp(i, i + L) >= L.
        count = 0
        prev = [0] * (n + 1)
        for i in range(n - 1, -1, -1):
            cur = [0] * (n + 1)
            c = text[i]
            for j in range(i + 1, n):
                if text[j] == c:
                    cur[j] = prev[j + 1] + 1
            for half in range(1, (n - i) // 2 + 1):
                if cur[i + half] >= half and best[i] < 2 * half:
                    count += 1
            prev = cur
        return count
