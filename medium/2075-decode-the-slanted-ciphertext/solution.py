class Solution:
    def decodeCiphertext(self, encodedText: str, rows: int) -> str:
        cols = len(encodedText) // rows
        out = []
        # Every original character sits on a diagonal that starts in row 0.
        for start in range(cols):
            r, c = 0, start
            while r < rows and c < cols:
                out.append(encodedText[r * cols + c])
                r += 1
                c += 1
        return "".join(out).rstrip(" ")
