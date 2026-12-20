class Solution:
    def discountPrices(self, sentence: str, discount: int) -> str:
        words = sentence.split(" ")
        for i, w in enumerate(words):
            if len(w) > 1 and w[0] == "$" and w[1:].isdigit():
                # price * (100 - discount) is the new price in cents, exactly
                cents = int(w[1:]) * (100 - discount)
                words[i] = f"${cents // 100}.{cents % 100:02d}"
        return " ".join(words)
