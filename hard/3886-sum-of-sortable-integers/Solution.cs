public class Solution
{
    public int SortableIntegers(int[] nums)
    {
        int n = nums.Length;
        // nxt[i] = first index j >= i with nums[j] > nums[j + 1] (a descent), or n
        var nxt = new int[n + 1];
        Array.Fill(nxt, n);
        for (int i = n - 2; i >= 0; i--) nxt[i] = nums[i] > nums[i + 1] ? i : nxt[i + 1];
        int total = 0;
        for (int k = 1; k <= n; k++)
        {
            if (n % k != 0) continue;
            bool ok = true;
            int prevMax = int.MinValue;
            for (int s = 0; s < n; s += k)
            {
                int e = s + k - 1; // last index of the block
                int t = nxt[s];
                int lo, hi;
                if (t >= e)
                {
                    // no descent inside: already sorted
                    lo = nums[s];
                    hi = nums[e];
                }
                else
                {
                    // one descent allowed, and the block must wrap around
                    if (nxt[t + 1] < e || nums[e] > nums[s]) { ok = false; break; }
                    lo = nums[t + 1];
                    hi = nums[t];
                }
                if (prevMax > lo) { ok = false; break; }
                prevMax = hi;
            }
            if (ok) total += k;
        }
        return total;
    }
}
