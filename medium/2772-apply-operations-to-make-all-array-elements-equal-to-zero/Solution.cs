public class Solution
{
    public bool CheckArray(int[] nums, int k)
    {
        int n = nums.Length;
        var diff = new long[n + 1]; // where active subtractions stop
        long active = 0; // total subtracted from the current index so far
        for (int i = 0; i < n; i++)
        {
            active += diff[i];
            long need = nums[i] - active;
            if (need < 0) return false;
            if (need > 0)
            {
                if (i + k > n) return false;
                active += need; // start `need` windows at i
                diff[i + k] -= need;
            }
        }
        return true;
    }
}
