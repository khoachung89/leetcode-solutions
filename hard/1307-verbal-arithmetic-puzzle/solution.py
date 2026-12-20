from typing import List


class Solution:
    def isSolvable(self, words: List[str], result: str) -> bool:
        max_word = max(len(w) for w in words)
        # The sum of the words has at most max_word + 1 digits and at least max_word.
        if max_word > len(result) or len(result) > max_word + 1:
            return False
        # Letters that start a multi-digit number cannot be 0.
        leading = {w[0] for w in words + [result] if len(w) > 1}
        digit_of = {}  # letter -> digit
        used = [False] * 10
        rows = len(words)
        cols = len(result)

        # Fill the addition column by column from the right. In column `col`,
        # rows 0..rows-1 are the words and `total` is carry + digits added so far.
        def dfs(col: int, row: int, total: int) -> bool:
            if col == cols:
                return total == 0  # no carry may be left over
            if row == rows:
                ch = result[cols - 1 - col]
                d, carry = total % 10, total // 10
                if ch in digit_of:
                    return digit_of[ch] == d and dfs(col + 1, 0, carry)
                if used[d] or (d == 0 and ch in leading):
                    return False
                digit_of[ch], used[d] = d, True
                if dfs(col + 1, 0, carry):
                    return True
                del digit_of[ch]
                used[d] = False
                return False
            word = words[row]
            if col >= len(word):
                return dfs(col, row + 1, total)
            ch = word[len(word) - 1 - col]
            if ch in digit_of:
                return dfs(col, row + 1, total + digit_of[ch])
            for d in range(1 if ch in leading else 0, 10):
                if used[d]:
                    continue
                digit_of[ch], used[d] = d, True
                if dfs(col, row + 1, total + d):
                    return True
                del digit_of[ch]
                used[d] = False
            return False

        return dfs(0, 0, 0)
