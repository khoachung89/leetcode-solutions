from typing import List


class Solution:
    def partitionString(self, s: str) -> List[str]:
        # trie of the segments taken so far; a segment is new exactly when it needs a new trie node
        root = {}
        node = root
        start = 0
        out = []
        for i, ch in enumerate(s):
            if ch in node:
                node = node[ch]
            else:
                node[ch] = {}
                out.append(s[start:i + 1])
                start = i + 1
                node = root
        return out
