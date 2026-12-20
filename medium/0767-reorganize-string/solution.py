class Solution:
    def reorganizeString(self, s: str) -> str:
        n = len(s)
        count = {}
        for c in s:
            count[c] = count.get(c, 0) + 1
        top = max(count, key=count.get)
        if count[top] > (n + 1) // 2:
            return ""  # the commonest letter cannot be kept apart
        # Fill the even slots 0, 2, 4, ... first, then the odd ones, starting with the
        # commonest letter: copies of one letter then never land next to each other.
        res = [""] * n
        i = 0
        for c in [top] + [c for c in count if c != top]:
            for _ in range(count[c]):
                if i >= n:
                    i = 1
                res[i] = c
                i += 2
        return "".join(res)
