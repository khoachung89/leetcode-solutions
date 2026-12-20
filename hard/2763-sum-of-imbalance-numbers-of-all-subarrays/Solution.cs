public class Solution
{
    public int SumImbalanceNumbers(int[] nums)
    {
        int n = nums.Length, ans = 0;
        for (int i = 0; i < n; i++)
        {
            var seen = new bool[n + 2]; // values are in 1..n
            int groups = 0; // runs of consecutive values present in nums[i..j]
            for (int j = i; j < n; j++)
            {
                int x = nums[j];
                if (!seen[x])
                {
                    seen[x] = true;
                    groups++;
                    if (seen[x - 1]) groups--;
                    if (seen[x + 1]) groups--;
                }
                ans += groups - 1;
            }
        }
        return ans;
    }
}
