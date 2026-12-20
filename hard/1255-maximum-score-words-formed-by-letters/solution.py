from typing import List


class Solution:
    def maxScoreWords(self, words: List[str], letters: List[str], score: List[int]) -> int:
        left = [0] * 26  # letters still available
        for ch in letters:
            left[ord(ch) - 97] += 1
        need = []  # letter counts of each word
        value = []  # score of each word
        for w in words:
            cnt = [0] * 26
            for ch in w:
                cnt[ord(ch) - 97] += 1
            need.append(cnt)
            value.append(sum(score[ord(ch) - 97] for ch in w))

        def dfs(i: int) -> int:
            if i == len(words):
                return 0
            best = dfs(i + 1)  # skip word i
            cnt = need[i]
            if all(cnt[k] <= left[k] for k in range(26)):
                for k in range(26):
                    left[k] -= cnt[k]
                best = max(best, value[i] + dfs(i + 1))  # take word i
                for k in range(26):
                    left[k] += cnt[k]  # undo
            return best

        return dfs(0)
