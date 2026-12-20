from collections import Counter


class Solution:
    def maxRepOpt1(self, text: str) -> int:
        total = Counter(text)
        # Runs of equal characters: (char, length).
        runs = []
        for ch in text:
            if runs and runs[-1][0] == ch:
                runs[-1][1] += 1
            else:
                runs.append([ch, 1])

        best = 0
        for i, (ch, length) in enumerate(runs):
            # Extend one run by one: swap in a copy of ch from elsewhere, if there is one.
            best = max(best, min(length + 1, total[ch]))
            # Join two runs of ch split by exactly one other character.
            if 0 < i < len(runs) - 1 and length == 1 and runs[i - 1][0] == runs[i + 1][0]:
                c = runs[i - 1][0]
                joined = runs[i - 1][1] + runs[i + 1][1]
                best = max(best, min(joined + 1, total[c]))
        return best
