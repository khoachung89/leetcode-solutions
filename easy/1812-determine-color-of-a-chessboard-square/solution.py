class Solution:
    def squareIsWhite(self, coordinates: str) -> bool:
        file = ord(coordinates[0]) - ord("a")
        rank = ord(coordinates[1]) - ord("1")
        return (file + rank) % 2 == 1
