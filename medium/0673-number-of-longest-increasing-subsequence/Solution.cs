public class Solution
{
    public int FindNumberOfLIS(int[] nums)
    {
        int n = nums.Length;
        var length = new int[n]; // longest increasing subsequence ending at i
        var count = new int[n];  // how many subsequences reach that length ending at i
        for (int i = 0; i < n; i++)
        {
            length[i] = 1;
            count[i] = 1;
            for (int j = 0; j < i; j++)
            {
                if (nums[j] >= nums[i]) continue;
                if (length[j] + 1 > length[i])
                {
                    length[i] = length[j] + 1; // a longer chain: start counting again
                    count[i] = count[j];
                }
                else if (length[j] + 1 == length[i])
                {
                    count[i] += count[j]; // another way to reach the same length
                }
            }
        }
        int best = n == 0 ? 0 : length.Max();
        int total = 0;
        for (int i = 0; i < n; i++) if (length[i] == best) total += count[i];
        return total;
    }
}
