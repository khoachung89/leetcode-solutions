class Solution:
    def superpalindromesInRange(self, left: str, right: str) -> int:
        lo, hi = int(left), int(right)
        count = 0
        for odd in (True, False):
            for k in range(1, 100000):  # k is the first half of the root
                h = str(k)
                root = int(h + h[-2::-1]) if odd else int(h + h[::-1])
                sq = root * root
                if sq > hi:
                    break  # roots grow with k, so the squares only get larger
                if sq >= lo:
                    t = str(sq)
                    if t == t[::-1]:
                        count += 1
        return count
