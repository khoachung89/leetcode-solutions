class Solution:
    def convertDateToBinary(self, date: str) -> str:
        # each part becomes its binary form without leading zeros
        return "-".join(bin(int(part))[2:] for part in date.split("-"))
