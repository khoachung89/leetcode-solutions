public class Solution
{
    public int ScoreDifference(int[] nums)
    {
        bool firstActive = true;
        int diff = 0;
        for (int i = 0; i < nums.Length; i++)
        {
            if (nums[i] % 2 == 1) firstActive = !firstActive;
            if (i % 6 == 5) firstActive = !firstActive;
            diff += firstActive ? nums[i] : -nums[i];
        }
        return diff;
    }
}
