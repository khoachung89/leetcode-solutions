class Solution:
    def maskPII(self, s: str) -> str:
        at = s.find("@")
        if at != -1:
            # Email: lowercase, keep the first and last letters of the name.
            s = s.lower()
            return s[0] + "*****" + s[at - 1:]
        digits = [c for c in s if c.isdigit()]
        local = "***-***-" + "".join(digits[-4:])
        country = len(digits) - 10
        if country == 0:
            return local
        return "+" + "*" * country + "-" + local
