public class Solution
{
    public bool[] SubsequenceSumAfterCapping(int[] nums, int k)
    {
        int n = nums.Length;
        var a = (int[])nums.Clone();
        Array.Sort(a);
        var reach = new bool[k + 1]; // reach[s]: some subset of the values below x sums to s
        reach[0] = true;
        int i = 0;
        var ans = new bool[n];
        for (int x = 1; x <= n; x++)
        {
            // values smaller than x are not capped: add them to the subset sums
            while (i < n && a[i] < x)
            {
                int v = a[i];
                for (int s = k; s >= v; s--) if (reach[s - v]) reach[s] = true;
                i++;
            }
            // the other n - i values all become x: use j of them
            int capped = n - i;
            for (int j = 0; j <= capped && (long)j * x <= k; j++)
            {
                if (reach[k - j * x])
                {
                    ans[x - 1] = true;
                    break;
                }
            }
        }
        return ans;
    }
}
