class Solution:
    def licenseKeyFormatting(self, s: str, k: int) -> str:
        chars = s.replace("-", "").upper()
        # Only the first group may be short, so cut groups from the right end.
        first = len(chars) % k or k
        groups = [chars[:first]] if chars else []
        for i in range(first, len(chars), k):
            groups.append(chars[i:i + k])
        return "-".join(groups)
