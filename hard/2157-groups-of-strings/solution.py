from typing import List


class Solution:
    def groupsOfStrings(self, words: List[str]) -> List[int]:
        # Each word is a set of letters -> a 26-bit mask. Equal masks share a node.
        count = {}
        for w in words:
            mask = 0
            for c in w:
                mask |= 1 << (ord(c) - 97)
            count[mask] = count.get(mask, 0) + 1

        masks = list(count)
        index = {m: i for i, m in enumerate(masks)}
        parent = list(range(len(masks)))

        def find(x: int) -> int:
            while parent[x] != x:
                parent[x] = parent[parent[x]]
                x = parent[x]
            return x

        def union(a: int, b: int) -> None:
            ra, rb = find(a), find(b)
            if ra != rb:
                parent[ra] = rb

        removed = {}  # mask with one letter removed -> first node seen with it
        for i, m in enumerate(masks):
            bits = m
            while bits:
                low = bits & -bits
                bits ^= low
                smaller = m ^ low
                # Add / delete a letter: the smaller mask is itself a word.
                j = index.get(smaller)
                if j is not None:
                    union(i, j)
                # Replace a letter: both words lose one letter and meet here.
                k = removed.get(smaller)
                if k is None:
                    removed[smaller] = i
                else:
                    union(i, k)

        size = {}
        for i, m in enumerate(masks):
            r = find(i)
            size[r] = size.get(r, 0) + count[m]
        return [len(size), max(size.values())]
