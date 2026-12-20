from typing import List


class Solution:
    def sumPrefixScores(self, words: List[str]) -> List[int]:
        # Flat trie: children[node] maps a letter to a child node, count[node] = words passing through node.
        children = [{}]
        count = [0]
        for w in words:
            node = 0
            for ch in w:
                nxt = children[node].get(ch)
                if nxt is None:
                    nxt = len(children)
                    children[node][ch] = nxt
                    children.append({})
                    count.append(0)
                node = nxt
                count[node] += 1
        result = []
        for w in words:
            node = total = 0
            for ch in w:
                node = children[node][ch]
                total += count[node]  # words that share this prefix of w
            result.append(total)
        return result
