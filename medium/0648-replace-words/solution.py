from typing import List


class Solution:
    def replaceWords(self, dictionary: List[str], sentence: str) -> str:
        END = "$"  # marks a node where a root word finishes
        trie: dict = {}
        for root in dictionary:
            node = trie
            for ch in root:
                node = node.setdefault(ch, {})
            node[END] = True

        def shortest_root(word: str) -> str:
            node = trie
            for i, ch in enumerate(word):
                if ch not in node:
                    return word  # no root is a prefix of this word
                node = node[ch]
                if END in node:
                    return word[: i + 1]  # first root met is the shortest
            return word

        return " ".join(shortest_root(w) for w in sentence.split(" "))
