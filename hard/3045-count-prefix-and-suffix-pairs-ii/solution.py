from typing import List


class Solution:
    def countPrefixSuffixPairs(self, words: List[str]) -> int:
        # Trie keyed by (w[k], w[len - 1 - k]): walking a word's path visits exactly
        # the earlier words that are both its prefix and its suffix.
        children = [{}]
        ends = [0]  # how many earlier words end at each node
        total = 0
        for w in words:
            node = 0
            n = len(w)
            for k in range(n):
                key = (w[k], w[n - 1 - k])
                nxt = children[node].get(key)
                if nxt is None:
                    nxt = len(children)
                    children[node][key] = nxt
                    children.append({})
                    ends.append(0)
                node = nxt
                total += ends[node]
            ends[node] += 1
        return total
