class Solution:
    def findKthNumber(self, n: int, k: int) -> int:
        def subtree_size(prefix: int) -> int:
            # how many numbers in [1, n] start with this prefix (denary trie subtree)
            count = 0
            first, last = prefix, prefix
            while first <= n:
                count += min(n, last) - first + 1
                first *= 10
                last = last * 10 + 9
            return count

        cur = 1
        k -= 1  # we are standing on the 1st number already
        while k > 0:
            size = subtree_size(cur)
            if size <= k:
                k -= size  # skip the whole subtree, move to the next sibling
                cur += 1
            else:
                k -= 1  # step down into the first child
                cur *= 10
        return cur
