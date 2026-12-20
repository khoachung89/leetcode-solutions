class Solution:
    def removeOccurrences(self, s: str, part: str) -> str:
        # Build the result like a stack; whenever its end spells `part`, pop it.
        k = len(part)
        last = part[-1]
        out = []
        for ch in s:
            out.append(ch)
            if ch == last and len(out) >= k and "".join(out[-k:]) == part:
                del out[-k:]
        return "".join(out)
