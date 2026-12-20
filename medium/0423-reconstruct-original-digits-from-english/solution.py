class Solution:
    def originalDigits(self, s: str) -> str:
        c = [0] * 26
        for ch in s:
            c[ord(ch) - 97] += 1

        def n(ch: str) -> int:
            return c[ord(ch) - 97]

        d = [0] * 10
        # letters that belong to exactly one digit word
        d[0] = n("z")  # zero
        d[2] = n("w")  # two
        d[4] = n("u")  # four
        d[6] = n("x")  # six
        d[8] = n("g")  # eight
        # letters that become unique once the digits above are removed
        d[3] = n("h") - d[8]  # three, eight
        d[5] = n("f") - d[4]  # five, four
        d[7] = n("s") - d[6]  # seven, six
        d[1] = n("o") - d[0] - d[2] - d[4]  # one, zero, two, four
        d[9] = n("i") - d[5] - d[6] - d[8]  # nine, five, six, eight
        return "".join(str(i) * d[i] for i in range(10))
