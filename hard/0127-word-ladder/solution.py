from typing import List


class Solution:
    def ladderLength(self, beginWord: str, endWord: str, wordList: List[str]) -> int:
        unseen = set(wordList)
        if endWord not in unseen:
            return 0
        unseen.discard(beginWord)
        unseen.discard(endWord)

        # Bidirectional BFS: grow whichever frontier is smaller until they touch.
        front, back = {beginWord}, {endWord}
        length = 1  # words on the shortest chain found so far between the two frontiers
        while front and back:
            if len(front) > len(back):
                front, back = back, front
            nxt = set()
            for word in front:
                for i in range(len(word)):
                    for c in "abcdefghijklmnopqrstuvwxyz":
                        cand = word[:i] + c + word[i + 1:]
                        if cand in back:
                            return length + 1
                        if cand in unseen:
                            unseen.remove(cand)
                            nxt.add(cand)
            front = nxt
            length += 1
        return 0
