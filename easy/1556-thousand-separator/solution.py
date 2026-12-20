class Solution:
    def thousandSeparator(self, n: int) -> str:
        s = str(n)
        parts = []
        # Walk from the right end, cutting off three digits at a time.
        end = len(s)
        while end > 3:
            parts.append(s[end - 3:end])
            end -= 3
        parts.append(s[:end])
        return ".".join(reversed(parts))
