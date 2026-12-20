from typing import List


class Solution:
    def removeComments(self, source: List[str]) -> List[str]:
        result = []
        in_block = False
        current = []  # characters of the output line being built (it can span source lines)
        for line in source:
            i, n = 0, len(line)
            while i < n:
                if in_block:
                    if line.startswith("*/", i):
                        in_block = False
                        i += 2
                    else:
                        i += 1
                elif line.startswith("/*", i):
                    in_block = True
                    i += 2
                elif line.startswith("//", i):
                    break  # the rest of this line is a comment
                else:
                    current.append(line[i])
                    i += 1
            if not in_block and current:
                result.append("".join(current))
                current = []
        return result
