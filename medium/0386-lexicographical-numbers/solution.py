from typing import List


class Solution:
    def lexicalOrder(self, n: int) -> List[int]:
        # Pre-order walk of the digit trie (1, 10, 100, ..., 101, ..., 11, ...), without recursion.
        result = []
        cur = 1
        for _ in range(n):
            result.append(cur)
            if cur * 10 <= n:
                cur *= 10  # go down to the first child
            else:
                # Climb while there is no next sibling (last digit 9, or past n).
                while cur % 10 == 9 or cur + 1 > n:
                    cur //= 10
                cur += 1  # next sibling
        return result
