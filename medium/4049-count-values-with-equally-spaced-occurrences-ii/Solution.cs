public class Solution
{
    public int CountSpecialIntegers(int[] nums)
    {
        // value -> {last index, common gap (0 = not known yet, -1 = broken), occurrences}
        var info = new Dictionary<int, int[]>();
        for (int i = 0; i < nums.Length; i++)
        {
            if (!info.TryGetValue(nums[i], out var s))
            {
                info[nums[i]] = new[] { i, 0, 1 };
                continue;
            }
            int gap = i - s[0];
            if (s[1] == 0) s[1] = gap;
            else if (s[1] != gap) s[1] = -1;
            s[0] = i;
            s[2]++;
        }
        int count = 0;
        foreach (var s in info.Values)
            if (s[2] >= 3 && s[1] > 0) count++;
        return count;
    }
}
