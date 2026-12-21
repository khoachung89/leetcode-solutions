public class Solution
{
    public int CompareBitonicSums(int[] nums)
    {
        int peak = 0;
        while (peak + 1 < nums.Length && nums[peak + 1] > nums[peak]) peak++;
        long ascending = 0, descending = 0;
        for (int i = 0; i <= peak; i++) ascending += nums[i];
        for (int i = peak; i < nums.Length; i++) descending += nums[i];
        if (ascending > descending) return 0;
        if (descending > ascending) return 1;
        return -1;
    }
}
