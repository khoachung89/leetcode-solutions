from typing import List


class Solution:
    def canMakePaliQueries(self, s: str, queries: List[List[int]]) -> List[bool]:
        # prefix[i] has bit c set when letter c occurs an odd number of times in s[:i].
        prefix = [0] * (len(s) + 1)
        for i, ch in enumerate(s):
            prefix[i + 1] = prefix[i] ^ (1 << (ord(ch) - 97))

        res = []
        for left, right, k in queries:
            odd = bin(prefix[right + 1] ^ prefix[left]).count("1")
            # Each replacement fixes two odd letters; one odd letter may stay in the middle.
            res.append(odd // 2 <= k)
        return res
