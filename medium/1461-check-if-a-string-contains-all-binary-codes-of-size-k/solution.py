class Solution:
    def hasAllCodes(self, s: str, k: int) -> bool:
        need = 1 << k
        if len(s) - k + 1 < need:  # not enough windows to cover every code
            return False
        seen = bytearray(need)
        mask = need - 1
        code = 0
        found = 0
        for i, c in enumerate(s):
            # Rolling hash: shift in the new bit, drop the bit that left the window.
            code = ((code << 1) | (c == "1")) & mask
            if i >= k - 1 and not seen[code]:
                seen[code] = 1
                found += 1
                if found == need:
                    return True
        return False
