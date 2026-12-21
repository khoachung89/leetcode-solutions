public class Solution
{
    public long MaxTotal(int[] nums, string s)
    {
        int n = nums.Length;
        long total = 0;
        int i = 0;
        while (i < n)
        {
            if (s[i] != '1') { i++; continue; }
            int j = i;
            while (j + 1 < n && s[j + 1] == '1') j++;
            // Block of tokens at i..j: each token stays or steps left once.
            int lo = i > 0 ? i - 1 : i;
            long sum = 0; int mn = int.MaxValue;
            for (int p = lo; p <= j; p++) { sum += nums[p]; mn = Math.Min(mn, nums[p]); }
            total += i > 0 ? sum - mn : sum; // one index of i-1..j stays empty
            i = j + 1;
        }
        return total;
    }
}
