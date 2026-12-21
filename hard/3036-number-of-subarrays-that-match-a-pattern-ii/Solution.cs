public class Solution
{
    public int CountMatchingSubarrays(int[] nums, int[] pattern)
    {
        int m = pattern.Length;
        // KMP failure function of pattern
        var fail = new int[m];
        for (int i = 1, j = 0; i < m; i++)
        {
            while (j > 0 && pattern[i] != pattern[j]) j = fail[j - 1];
            if (pattern[i] == pattern[j]) j++;
            fail[i] = j;
        }
        int count = 0;
        for (int i = 0, j = 0; i + 1 < nums.Length; i++)
        {
            int c = nums[i + 1].CompareTo(nums[i]); // sign of this step
            c = Math.Sign(c);
            while (j > 0 && c != pattern[j]) j = fail[j - 1];
            if (c == pattern[j]) j++;
            if (j == m)
            {
                count++;
                j = fail[j - 1];
            }
        }
        return count;
    }
}
