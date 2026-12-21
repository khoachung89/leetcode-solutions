from typing import List


def least_rotation(s: str) -> str:
    """Smallest rotation of s, found with the two-candidate scan in O(len(s))."""
    n = len(s)
    i, j, k = 0, 1, 0
    while i < n and j < n and k < n:
        a, b = s[(i + k) % n], s[(j + k) % n]
        if a == b:
            k += 1
            continue
        if a > b:
            i += k + 1
        else:
            j += k + 1
        if i == j:
            j += 1
        k = 0
    start = min(i, j)
    return s[start:] + s[:start]


class Solution:
    def minimumGroups(self, words: List[str]) -> int:
        # Rotations of E and of O are each undone by another rotation, so "equivalent" is an
        # equivalence relation and the answer is the number of classes. A class is named by
        # the smallest rotation of the even part together with that of the odd part.
        keys = set()
        for w in words:
            keys.add(least_rotation(w[0::2]) + "|" + least_rotation(w[1::2]))
        return len(keys)
