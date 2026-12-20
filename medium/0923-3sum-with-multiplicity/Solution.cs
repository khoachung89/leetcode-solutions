public class Solution
{
    public int ThreeSumMulti(int[] arr, int target)
    {
        const long MOD = 1_000_000_007;
        var cnt = new long[101]; // values are in 0..100
        foreach (int v in arr) cnt[v]++;
        long total = 0;
        // choose values x <= y <= z with x + y + z == target, then count index triples
        for (int x = 0; x <= 100; x++)
        {
            if (cnt[x] == 0) continue;
            for (int y = x; y <= 100; y++)
            {
                int z = target - x - y;
                if (z < y) break;
                if (z > 100 || cnt[y] == 0 || cnt[z] == 0) continue;
                long ways;
                if (x == y && y == z) ways = cnt[x] * (cnt[x] - 1) * (cnt[x] - 2) / 6;
                else if (x == y) ways = cnt[x] * (cnt[x] - 1) / 2 * cnt[z];
                else if (y == z) ways = cnt[x] * cnt[y] * (cnt[y] - 1) / 2;
                else ways = cnt[x] * cnt[y] * cnt[z];
                total = (total + ways % MOD) % MOD;
            }
        }
        return (int)total;
    }
}
