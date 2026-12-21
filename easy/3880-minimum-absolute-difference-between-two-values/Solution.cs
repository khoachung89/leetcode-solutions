public class Solution
{
    public int MinAbsoluteDifference(int[] nums)
    {
        int last1 = -1, last2 = -1; // latest index of a 1 and of a 2
        int best = -1;
        for (int i = 0; i < nums.Length; i++)
        {
            int other;
            if (nums[i] == 1) { last1 = i; other = last2; }
            else if (nums[i] == 2) { last2 = i; other = last1; }
            else continue;
            if (other >= 0 && (best < 0 || i - other < best)) best = i - other;
        }
        return best;
    }
}
