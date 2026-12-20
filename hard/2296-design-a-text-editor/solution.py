class TextEditor:
    def __init__(self):
        self.left = []   # characters before the cursor, last item is next to the cursor
        self.right = []  # characters after the cursor, last item is next to the cursor

    def addText(self, text: str) -> None:
        self.left.extend(text)

    def deleteText(self, k: int) -> int:
        d = min(k, len(self.left))
        if d:
            del self.left[-d:]
        return d

    def cursorLeft(self, k: int) -> str:
        for _ in range(min(k, len(self.left))):
            self.right.append(self.left.pop())
        return self._tail()

    def cursorRight(self, k: int) -> str:
        for _ in range(min(k, len(self.right))):
            self.left.append(self.right.pop())
        return self._tail()

    def _tail(self) -> str:
        return "".join(self.left[-10:])
