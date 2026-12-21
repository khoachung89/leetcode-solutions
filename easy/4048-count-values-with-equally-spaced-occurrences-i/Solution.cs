public class Solution
{
    public int CountSpecialIntegers(int[] nums)
    {
        var pos = new Dictionary<int, List<int>>(); // value -> list of indices
        for (int i = 0; i < nums.Length; i++)
        {
            if (!pos.TryGetValue(nums[i], out var list)) pos[nums[i]] = list = new List<int>();
            list.Add(i);
        }
        int count = 0;
        foreach (var idx in pos.Values)
        {
            if (idx.Count == 3 && idx[1] - idx[0] == idx[2] - idx[1]) count++;
        }
        return count;
    }
}
