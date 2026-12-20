public class Solution
{
    public int MaxCount(int[] banned, int n, int maxSum)
    {
        var blocked = new HashSet<int>(banned);
        long total = 0;
        int count = 0;
        for (int x = 1; x <= n; x++)
        {
            if (blocked.Contains(x)) continue;
            if (total + x > maxSum) break;
            total += x;
            count++;
        }
        return count;
    }
}
