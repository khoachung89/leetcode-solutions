from typing import List


class Solution:
    def findReplaceString(self, s: str, indices: List[int], sources: List[str], targets: List[str]) -> str:
        # match[i] = the operation that replaces at position i (or -1).
        # All checks look at the original string, so they are done first.
        match = [-1] * len(s)
        for op, i in enumerate(indices):
            if s.startswith(sources[op], i):
                match[i] = op
        parts = []
        i = 0
        while i < len(s):
            op = match[i]
            if op >= 0:
                parts.append(targets[op])
                i += len(sources[op])
            else:
                parts.append(s[i])
                i += 1
        return "".join(parts)
