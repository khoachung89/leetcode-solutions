public class Solution
{
    public int MinStickers(string[] stickers, string target)
    {
        int n = target.Length;
        int full = (1 << n) - 1;
        // Letter counts of each sticker.
        var counts = new List<int[]>();
        foreach (var s in stickers)
        {
            var cnt = new int[26];
            foreach (char ch in s) cnt[ch - 'a']++;
            counts.Add(cnt);
        }

        // dp[mask]: fewest stickers that cover exactly the target positions in mask
        // (-1 = not reached). Masks only grow, so increasing order is a valid order.
        var dp = new int[1 << n];
        Array.Fill(dp, -1);
        dp[0] = 0;
        var left = new int[26];
        for (int mask = 0; mask <= full; mask++)
        {
            if (dp[mask] < 0) continue;
            if (mask == full) break;
            // The first uncovered position must be covered by some sticker; trying
            // only stickers that have its letter avoids useless branches.
            int first = 0;
            while (((mask >> first) & 1) == 1) first++;
            int need = target[first] - 'a';
            foreach (var cnt in counts)
            {
                if (cnt[need] == 0) continue;
                Array.Copy(cnt, left, 26);
                int nxt = mask;
                for (int i = 0; i < n; i++) // greedily use the sticker's letters on uncovered positions
                {
                    int c = target[i] - 'a';
                    if (((nxt >> i) & 1) == 0 && left[c] > 0)
                    {
                        left[c]--;
                        nxt |= 1 << i;
                    }
                }
                if (dp[nxt] < 0 || dp[nxt] > dp[mask] + 1) dp[nxt] = dp[mask] + 1;
            }
        }
        return dp[full];
    }
}
