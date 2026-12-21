public class Solution
{
    public int LongestBalanced(int[] nums)
    {
        int n = nums.Length, best = 0;
        for (int i = 0; i < n; i++)
        {
            var seen = new HashSet<int>();
            int diff = 0; // distinct evens minus distinct odds in nums[i..j]
            for (int j = i; j < n; j++)
            {
                int x = nums[j];
                if (seen.Add(x)) diff += x % 2 == 0 ? 1 : -1;
                if (diff == 0) best = Math.Max(best, j - i + 1);
            }
        }
        return best;
    }
}
