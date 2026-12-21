public class Solution
{
    public int MinSwaps(int[] nums)
    {
        int n = nums.Length;
        var key = new int[n];
        for (int i = 0; i < n; i++)
        {
            int x = nums[i], s = 0;
            while (x > 0) { s += x % 10; x /= 10; }
            key[i] = s;
        }
        // order[j] = index in nums of the element that must end up at position j
        var order = Enumerable.Range(0, n).ToArray();
        Array.Sort(order, (a, b) => key[a] != key[b] ? key[a].CompareTo(key[b]) : nums[a].CompareTo(nums[b]));
        var seen = new bool[n];
        int swaps = 0;
        for (int start = 0; start < n; start++)
        {
            if (seen[start]) continue;
            int length = 0;
            for (int j = start; !seen[j]; j = order[j])
            {
                seen[j] = true;
                length++;
            }
            swaps += length - 1; // a cycle of length L needs L - 1 swaps
        }
        return swaps;
    }
}
