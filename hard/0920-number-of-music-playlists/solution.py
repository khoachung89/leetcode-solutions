class Solution:
    def numMusicPlaylists(self, n: int, goal: int, k: int) -> int:
        MOD = 10**9 + 7
        # dp[j] = playlists of the current length that use exactly j distinct songs
        dp = [0] * (n + 1)
        dp[0] = 1
        for _ in range(goal):
            nxt = [0] * (n + 1)
            for j in range(1, n + 1):
                # the new slot plays a song never heard before: n - (j - 1) choices
                new_song = dp[j - 1] * (n - j + 1)
                # or replays one of the j songs that is not among the last k played
                replay = dp[j] * (j - k) if j > k else 0
                nxt[j] = (new_song + replay) % MOD
            dp = nxt
        return dp[n]
