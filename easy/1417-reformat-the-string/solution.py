class Solution:
    def reformat(self, s: str) -> str:
        # Split into letters and digits. They can alternate only if the counts differ by at
        # most one; the larger group then takes the even positions (it starts and ends).
        letters = [ch for ch in s if ch.isalpha()]
        digits = [ch for ch in s if ch.isdigit()]
        if abs(len(letters) - len(digits)) > 1:
            return ""
        if len(letters) < len(digits):
            letters, digits = digits, letters
        out = []
        for i in range(len(letters)):
            out.append(letters[i])
            if i < len(digits):
                out.append(digits[i])
        return "".join(out)
