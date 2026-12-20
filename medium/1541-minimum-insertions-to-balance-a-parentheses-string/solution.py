class Solution:
    def minInsertions(self, s: str) -> int:
        open_count = 0  # '(' still waiting for their '))'
        inserted = 0
        i, n = 0, len(s)
        while i < n:
            if s[i] == "(":
                open_count += 1
                i += 1
                continue
            # A ')' must come as '))': use the next char or insert one.
            if i + 1 < n and s[i + 1] == ")":
                i += 2
            else:
                inserted += 1
                i += 1
            # The '))' closes a waiting '(' or needs an inserted one.
            if open_count > 0:
                open_count -= 1
            else:
                inserted += 1
        # Each leftover '(' still needs '))'.
        return inserted + 2 * open_count
