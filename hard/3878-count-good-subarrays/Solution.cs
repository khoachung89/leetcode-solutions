public class Solution
{
    public long CountGoodSubarrays(int[] nums)
    {
        const int BITS = 31;
        int n = nums.Length;
        // Each good subarray is counted at its owner: the leftmost element that contains
        // every other element as a submask (the OR is then that element).
        int[] left = new int[n];
        int[] lastBit = new int[BITS];
        Array.Fill(lastBit, -1);
        var lastSame = new Dictionary<int, int>();
        for (int i = 0; i < n; i++)
        {
            int v = nums[i];
            // a value with a bit that v lacks, or another copy of v, must stay outside
            int b = lastSame.TryGetValue(v, out int same) ? same : -1;
            for (int k = 0; k < BITS; k++)
                if (((v >> k) & 1) == 0 && lastBit[k] > b) b = lastBit[k];
            left[i] = b;
            lastSame[v] = i;
            for (int k = 0; k < BITS; k++)
                if (((v >> k) & 1) == 1) lastBit[k] = i;
        }
        long total = 0;
        int[] nextBit = new int[BITS];
        Array.Fill(nextBit, n);
        for (int i = n - 1; i >= 0; i--)
        {
            int v = nums[i];
            // on the right only a value with a bit that v lacks stops the subarray
            int r = n;
            for (int k = 0; k < BITS; k++)
                if (((v >> k) & 1) == 0 && nextBit[k] < r) r = nextBit[k];
            total += (long)(i - left[i]) * (r - i);
            for (int k = 0; k < BITS; k++)
                if (((v >> k) & 1) == 1) nextBit[k] = i;
        }
        return total;
    }
}
