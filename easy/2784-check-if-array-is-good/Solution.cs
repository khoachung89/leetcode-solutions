public class Solution
{
    public bool IsGood(int[] nums)
    {
        int n = nums.Length - 1; // the only candidate for the largest value
        if (n < 1) return false;
        var cnt = new int[n + 1];
        foreach (int x in nums)
        {
            if (x < 1 || x > n) return false;
            cnt[x]++;
        }
        for (int v = 1; v < n; v++) if (cnt[v] != 1) return false;
        return cnt[n] == 2;
    }
}
