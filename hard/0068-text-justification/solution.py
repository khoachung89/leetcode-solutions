from typing import List


class Solution:
    def fullJustify(self, words: List[str], maxWidth: int) -> List[str]:
        lines = []
        i, n = 0, len(words)
        while i < n:
            # Greedily take words [i, j) while they fit with one space between each.
            j, width = i + 1, len(words[i])
            while j < n and width + 1 + len(words[j]) <= maxWidth:
                width += 1 + len(words[j])
                j += 1
            gaps = j - i - 1
            if j == n or gaps == 0:
                # Last line or a single word: left-justify, pad on the right.
                line = " ".join(words[i:j])
                lines.append(line + " " * (maxWidth - len(line)))
            else:
                letters = width - gaps  # characters without the single spaces
                spaces = maxWidth - letters
                base, extra = divmod(spaces, gaps)  # the first `extra` gaps get one more
                parts = []
                for k in range(i, j - 1):
                    parts.append(words[k])
                    parts.append(" " * (base + (1 if k - i < extra else 0)))
                parts.append(words[j - 1])
                lines.append("".join(parts))
            i = j
        return lines
