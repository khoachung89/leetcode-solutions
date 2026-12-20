public class Solution
{
    public bool ContainsNearbyDuplicate(int[] nums, int k)
    {
        var last = new Dictionary<int, int>(); // value -> latest index where it was seen
        for (int i = 0; i < nums.Length; i++)
        {
            if (last.TryGetValue(nums[i], out int j) && i - j <= k) return true;
            last[nums[i]] = i; // the latest index is the closest one for every later position
        }
        return false;
    }
}
