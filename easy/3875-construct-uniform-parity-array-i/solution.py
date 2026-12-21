from typing import List


class Solution:
    def uniformArray(self, nums1: List[int]) -> bool:
        # If every value is even, keep them all: done.
        # Otherwise pick any odd value o: odd values stay as they are and every even
        # value e becomes e - o, which is odd (and o sits at another index than e).
        return True
