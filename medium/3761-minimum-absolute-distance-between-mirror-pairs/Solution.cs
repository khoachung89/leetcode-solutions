public class Solution
{
    public int MinMirrorPairDistance(int[] nums)
    {
        var last = new Dictionary<int, int>(); // reverse(nums[i]) -> latest index i
        int best = -1;
        for (int j = 0; j < nums.Length; j++)
        {
            int x = nums[j];
            if (last.TryGetValue(x, out int at))
            {
                int d = j - at;
                if (best == -1 || d < best) best = d;
            }
            last[Reverse(x)] = j;
        }
        return best;
    }

    private static int Reverse(int x)
    {
        long r = 0;
        while (x > 0)
        {
            r = r * 10 + x % 10;
            x /= 10;
        }
        // A reversed value above int range can never equal an element, so any key works.
        return r > int.MaxValue ? -1 : (int)r;
    }
}
