public class Solution
{
    public long TotalScore(int hp, int[] damage, int[] requirement)
    {
        int n = damage.Length;
        var pre = new long[n + 1];
        for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + damage[i];
        long total = 0;
        for (int j = 0; j < n; j++)
        {
            // start i scores at room j when hp - (pre[j+1] - pre[i]) >= requirement[j]
            long need = pre[j + 1] + requirement[j] - (long)hp;
            int lo = 0, hi = j + 1; // first index in pre[0..j] with pre[i] >= need
            while (lo < hi)
            {
                int mid = (lo + hi) >> 1;
                if (pre[mid] >= need) hi = mid;
                else lo = mid + 1;
            }
            total += j + 1 - lo;
        }
        return total;
    }
}
