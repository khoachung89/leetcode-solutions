public class Solution
{
    public int[] SimulateArray(int[] nums, int k)
    {
        int n = nums.Length;
        var cur = (int[])nums.Clone();
        for (int step = 0; step < k; step++)
        {
            var nxt = (int[])cur.Clone();
            for (int i = 0; i < n; i++)
            {
                if (i > 0 && cur[i] > cur[i - 1]) nxt[i]++;
                if (i < n - 1 && cur[i] <= cur[i + 1]) nxt[i]--;
            }
            cur = nxt;
        }
        return cur;
    }
}
