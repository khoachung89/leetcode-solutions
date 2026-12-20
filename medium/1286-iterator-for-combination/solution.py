class CombinationIterator:
    def __init__(self, characters: str, combinationLength: int):
        self.chars = characters
        self.k = combinationLength
        # idx holds the positions of the next combination to return (always increasing).
        self.idx = list(range(combinationLength))
        self.has_next = combinationLength <= len(characters)

    def next(self) -> str:
        result = "".join(self.chars[i] for i in self.idx)
        self._advance()
        return result

    def hasNext(self) -> bool:
        return self.has_next

    def _advance(self) -> None:
        n, k, idx = len(self.chars), self.k, self.idx
        # Find the rightmost position that can still move right.
        i = k - 1
        while i >= 0 and idx[i] == n - k + i:
            i -= 1
        if i < 0:
            self.has_next = False  # that was the last combination
            return
        idx[i] += 1
        for j in range(i + 1, k):  # everything after it restarts as low as possible
            idx[j] = idx[j - 1] + 1
