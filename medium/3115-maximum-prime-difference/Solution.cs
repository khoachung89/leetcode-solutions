public class Solution
{
    private static bool IsPrime(int x)
    {
        if (x < 2) return false;
        for (int d = 2; d * d <= x; d++)
            if (x % d == 0) return false;
        return true;
    }

    public int MaximumPrimeDifference(int[] nums)
    {
        int first = 0;
        while (!IsPrime(nums[first])) first++;
        int last = nums.Length - 1;
        while (!IsPrime(nums[last])) last--;
        return last - first;
    }
}
