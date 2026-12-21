class Solution:
    def removeSubstring(self, s: str, k: int) -> str:
        runs = []  # stack of [char, count] for maximal runs of equal characters
        for c in s:
            if runs and runs[-1][0] == c:
                runs[-1][1] += 1
            else:
                runs.append([c, 1])
            # a run of exactly k ')' just formed on top of at least k '('
            if c == ')' and runs[-1][1] == k and len(runs) >= 2 and runs[-2][1] >= k:
                runs.pop()
                runs[-1][1] -= k
                if runs[-1][1] == 0:
                    runs.pop()
        return "".join(c * cnt for c, cnt in runs)
