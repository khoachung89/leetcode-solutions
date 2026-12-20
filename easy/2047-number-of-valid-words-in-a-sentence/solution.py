class Solution:
    def countValidWords(self, sentence: str) -> int:
        def valid(token: str) -> bool:
            hyphens = 0
            last = len(token) - 1
            for i, c in enumerate(token):
                if c.isdigit():
                    return False
                if c == "-":
                    hyphens += 1
                    # one hyphen at most, with a lowercase letter on each side
                    if hyphens > 1 or i == 0 or i == last:
                        return False
                    if not (token[i - 1].islower() and token[i + 1].islower()):
                        return False
                elif c in "!.," and i != last:
                    return False  # punctuation only as the final character
            return True

        return sum(1 for token in sentence.split() if valid(token))
