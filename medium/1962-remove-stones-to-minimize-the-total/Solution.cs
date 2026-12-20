public class Solution
{
    public int MinStoneSum(int[] piles, int k)
    {
        // bucket counts by pile size: always halve a pile of the largest size first
        int top = piles.Max();
        var cnt = new int[top + 1];
        foreach (var p in piles) cnt[p]++;
        int v = top;
        while (v > 1 && k > 0)
        {
            if (cnt[v] > 0)
            {
                int t = Math.Min(cnt[v], k); // halve t piles of size v at once
                cnt[v] -= t;
                cnt[v - v / 2] += t;
                k -= t;
                if (cnt[v] > 0) continue;
            }
            v--;
        }
        long total = 0;
        for (int i = 1; i <= top; i++) total += (long)i * cnt[i];
        return (int)total;
    }
}
