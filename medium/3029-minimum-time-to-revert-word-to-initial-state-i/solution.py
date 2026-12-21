class Solution:
    def minimumTimeToInitialState(self, word: str, k: int) -> int:
        n = len(word)
        t = 1
        # After t seconds the original letters word[t*k:] sit at the front, and the
        # letters appended behind them can be anything. So we only need that suffix
        # to be a prefix of word, or nothing of the original to be left.
        while t * k < n and not word.startswith(word[t * k:]):
            t += 1
        return t
