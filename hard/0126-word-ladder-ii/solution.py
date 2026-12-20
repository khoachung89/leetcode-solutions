from collections import defaultdict
from typing import List


class Solution:
    def findLadders(self, beginWord: str, endWord: str, wordList: List[str]) -> List[List[str]]:
        unseen = set(wordList)
        if endWord not in unseen:
            return []
        unseen.discard(beginWord)

        # BFS by levels; parents[w] = words on the previous level that reach w in one step.
        parents = defaultdict(list)
        level = [beginWord]
        found = False
        while level and not found:
            nxt = defaultdict(list)
            for word in level:
                for i in range(len(word)):
                    for c in "abcdefghijklmnopqrstuvwxyz":
                        cand = word[:i] + c + word[i + 1:]
                        if cand in unseen:
                            nxt[cand].append(word)
                            if cand == endWord:
                                found = True
            unseen -= nxt.keys()  # a word is only used on its shortest level
            parents.update(nxt)
            level = list(nxt)
        if not found:
            return []

        # Walk the parent links back from endWord; every route is a shortest ladder.
        result, path = [], [endWord]

        def back(word: str) -> None:
            if word == beginWord:
                result.append(path[::-1])
                return
            for p in parents[word]:
                path.append(p)
                back(p)
                path.pop()

        back(endWord)
        return result
