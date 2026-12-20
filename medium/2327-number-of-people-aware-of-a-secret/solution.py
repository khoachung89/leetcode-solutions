class Solution:
    def peopleAwareOfSecret(self, n: int, delay: int, forget: int) -> int:
        MOD = 10**9 + 7
        learned = [0] * (n + 1)  # learned[d]: people who first hear the secret on day d
        learned[1] = 1
        sharing = 0  # people allowed to share today
        for day in range(2, n + 1):
            if day - delay >= 1:
                sharing += learned[day - delay]  # these start sharing today
            if day - forget >= 1:
                sharing -= learned[day - forget]  # these forget today
            sharing %= MOD
            learned[day] = sharing
        # Still aware on day n: everyone who learned within the last `forget` days.
        return sum(learned[max(1, n - forget + 1):]) % MOD
