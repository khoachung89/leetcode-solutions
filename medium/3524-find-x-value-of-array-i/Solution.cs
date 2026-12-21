public class Solution
{
    public long[] ResultArray(int[] nums, int k)
    {
        var result = new long[k];
        var ending = new long[k]; // subarrays ending here, by product % k
        foreach (int v in nums)
        {
            int x = v % k;
            var nxt = new long[k];
            nxt[x] += 1; // the subarray made of x alone
            for (int r = 0; r < k; r++)
            {
                if (ending[r] > 0) nxt[r * x % k] += ending[r];
            }
            ending = nxt;
            for (int r = 0; r < k; r++) result[r] += ending[r];
        }
        return result;
    }
}
