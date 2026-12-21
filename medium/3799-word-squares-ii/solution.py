from typing import List


class Solution:
    def wordSquares(self, words: List[str]) -> List[List[str]]:
        w = sorted(words)  # enumerating in sorted order yields sorted output
        n = len(w)
        result = []
        for a in range(n):  # top
            top = w[a]
            for b in range(n):  # left
                if b == a or w[b][0] != top[0]:
                    continue
                left = w[b]
                for c in range(n):  # right
                    if c == a or c == b or w[c][0] != top[3]:
                        continue
                    right = w[c]
                    for d in range(n):  # bottom
                        if d in (a, b, c):
                            continue
                        bottom = w[d]
                        if bottom[0] == left[3] and bottom[3] == right[3]:
                            result.append([top, left, right, bottom])
        return result
