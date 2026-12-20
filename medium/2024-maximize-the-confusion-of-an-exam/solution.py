class Solution:
    def maxConsecutiveAnswers(self, answerKey: str, k: int) -> int:
        t = f = 0  # counts of 'T' and 'F' inside the window
        left = 0
        best = 0
        for right, ch in enumerate(answerKey):
            if ch == "T":
                t += 1
            else:
                f += 1
            # the window is fixable if the rarer letter needs at most k flips
            while min(t, f) > k:
                if answerKey[left] == "T":
                    t -= 1
                else:
                    f -= 1
                left += 1
            best = max(best, right - left + 1)
        return best
