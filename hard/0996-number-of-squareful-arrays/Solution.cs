public class Solution
{
    private int[] nums;
    private bool[] used;

    public int NumSquarefulPerms(int[] input)
    {
        nums = (int[])input.Clone();
        Array.Sort(nums); // equal values side by side, for skipping duplicates
        used = new bool[nums.Length];
        return Build(0, 0);
    }

    // long: two values up to 1e9 overflow an int when added.
    private static bool IsSquare(long x)
    {
        long r = (long)Math.Round(Math.Sqrt(x));
        return r * r == x;
    }

    private int Build(long prev, int placed)
    {
        if (placed == nums.Length) return 1;
        int total = 0;
        for (int i = 0; i < nums.Length; i++)
        {
            if (used[i]) continue;
            // Among equal values, only the first unused copy may take this slot.
            if (i > 0 && nums[i] == nums[i - 1] && !used[i - 1]) continue;
            if (placed > 0 && !IsSquare(prev + nums[i])) continue; // prune
            used[i] = true;
            total += Build(nums[i], placed + 1);
            used[i] = false;
        }
        return total;
    }
}
