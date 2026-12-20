from typing import List


class Solution:
    def numMatchingSubseq(self, s: str, words: List[str]) -> int:
        # waiting[c] holds (word index, position) for words whose next needed letter is c
        waiting = [[] for _ in range(26)]
        for i, w in enumerate(words):
            waiting[ord(w[0]) - 97].append((i, 0))
        count = 0
        for ch in s:
            bucket = waiting[ord(ch) - 97]
            waiting[ord(ch) - 97] = []
            for i, pos in bucket:
                pos += 1
                if pos == len(words[i]):
                    count += 1
                else:
                    waiting[ord(words[i][pos]) - 97].append((i, pos))
        return count
