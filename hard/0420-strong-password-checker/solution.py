class Solution:
    def strongPasswordChecker(self, password: str) -> int:
        n = len(password)
        missing = 3
        if any(c.islower() for c in password):
            missing -= 1
        if any(c.isupper() for c in password):
            missing -= 1
        if any(c.isdigit() for c in password):
            missing -= 1

        # replace: replacements needed to break every run of 3+ equal chars
        # mod0 / mod1: runs whose length % 3 is 0 / 1 (cheapest to shorten by deleting)
        replace = mod0 = mod1 = 0
        i = 0
        while i < n:
            j = i
            while j < n and password[j] == password[i]:
                j += 1
            run = j - i
            if run >= 3:
                replace += run // 3
                if run % 3 == 0:
                    mod0 += 1
                elif run % 3 == 1:
                    mod1 += 1
            i = j

        if n < 6:
            return max(missing, 6 - n)
        if n <= 20:
            return max(missing, replace)

        delete = n - 20
        # one deletion saves a replacement on a run with length % 3 == 0
        replace -= min(delete, mod0)
        # two deletions save one on a run with length % 3 == 1
        replace -= min(max(delete - mod0, 0), mod1 * 2) // 2
        # after that every three deletions save one replacement
        replace -= max(delete - mod0 - mod1 * 2, 0) // 3
        return delete + max(missing, replace)
