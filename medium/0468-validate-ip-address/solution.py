class Solution:
    def validIPAddress(self, queryIP: str) -> str:
        if queryIP.count(".") == 3 and all(self._is_v4_part(p) for p in queryIP.split(".")):
            return "IPv4"
        if queryIP.count(":") == 7 and all(self._is_v6_part(p) for p in queryIP.split(":")):
            return "IPv6"
        return "Neither"

    @staticmethod
    def _is_v4_part(p: str) -> bool:
        if not 1 <= len(p) <= 3 or any(c not in "0123456789" for c in p):
            return False
        if len(p) > 1 and p[0] == "0":
            return False  # leading zero
        return int(p) <= 255

    @staticmethod
    def _is_v6_part(p: str) -> bool:
        return 1 <= len(p) <= 4 and all(c in "0123456789abcdefABCDEF" for c in p)
