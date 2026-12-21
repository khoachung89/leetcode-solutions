class Solution:
    def finalString(self, s: str) -> str:
        # The text is front[::-1] + back, read backwards while `flipped` is true.
        front, back = [], []
        flipped = False
        for ch in s:
            if ch == "i":
                flipped = not flipped
            elif flipped:
                front.append(ch)  # appending to the reversed text = prepending to the stored one
            else:
                back.append(ch)
        seq = front[::-1] + back
        if flipped:
            seq.reverse()
        return "".join(seq)
