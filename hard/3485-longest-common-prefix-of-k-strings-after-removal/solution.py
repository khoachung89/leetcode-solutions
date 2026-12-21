from typing import List


class Solution:
    def longestCommonPrefix(self, words: List[str], k: int) -> List[int]:
        children = [{}]  # trie node -> {char: child}
        count = [0]      # how many words pass through each node
        depth_of = [0]
        for w in words:
            v = 0
            for ch in w:
                nxt = children[v].get(ch)
                if nxt is None:
                    nxt = len(children)
                    children[v][ch] = nxt
                    children.append({})
                    count.append(0)
                    depth_of.append(depth_of[v] + 1)
                v = nxt
                count[v] += 1
        max_len = max(len(w) for w in words)
        # strong[L]: number of nodes at depth L shared by at least k words
        strong = [0] * (max_len + 1)
        for v in range(1, len(children)):
            if count[v] >= k:
                strong[depth_of[v]] += 1
        best = 0
        for L in range(max_len, 0, -1):
            if strong[L] > 0:
                best = L
                break
        ans = []
        for w in words:
            if best > len(w):
                ans.append(best)  # the deepest strong node is off this word's path
                continue
            res, v = 0, 0
            for L, ch in enumerate(w, 1):
                v = children[v][ch]
                # after removing w, this node loses one word
                alive = strong[L] - (1 if count[v] == k else 0)
                if alive > 0:
                    res = L
                else:
                    break  # deeper depths cannot be alive either
            ans.append(res)
        return ans
