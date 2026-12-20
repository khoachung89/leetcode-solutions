public class Solution
{
    public bool IsPossibleDivide(int[] nums, int k)
    {
        if (nums.Length % k != 0) return false;
        var count = new Dictionary<int, int>();
        foreach (int x in nums) count[x] = count.GetValueOrDefault(x) + 1;
        var keys = count.Keys.ToList();
        keys.Sort();
        foreach (int start in keys)
        {
            int c = count[start];
            if (c == 0) continue;
            // The smallest value left must begin c groups: start, start+1, ..., start+k-1.
            for (long v = start; v < (long)start + k; v++)
            {
                if (v > int.MaxValue) return false;
                int have = count.GetValueOrDefault((int)v);
                if (have < c) return false;
                count[(int)v] = have - c;
            }
        }
        return true;
    }
}
