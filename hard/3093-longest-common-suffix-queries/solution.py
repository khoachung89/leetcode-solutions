from typing import List


class Solution:
    def stringIndices(self, wordsContainer: List[str], wordsQuery: List[str]) -> List[int]:
        # trie over reversed words; best[node] = index of the shortest (then earliest) word through it
        children = [{}]
        best = [0]
        lengths = [len(w) for w in wordsContainer]
        for i, w in enumerate(wordsContainer):
            node = 0
            if lengths[i] < lengths[best[0]]:
                best[0] = i
            for ch in reversed(w):
                nxt = children[node].get(ch)
                if nxt is None:
                    nxt = len(children)
                    children[node][ch] = nxt
                    children.append({})
                    best.append(i)
                elif lengths[i] < lengths[best[nxt]]:
                    best[nxt] = i  # strict: an earlier index wins a tie
                node = nxt
        ans = []
        for q in wordsQuery:
            node = 0
            for ch in reversed(q):
                nxt = children[node].get(ch)
                if nxt is None:
                    break
                node = nxt
            ans.append(best[node])
        return ans
