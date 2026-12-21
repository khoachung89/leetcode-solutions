public class Solution
{
    public long ShadowPairs(int[] nums)
    {
        int n = nums.Length;
        // nextSmaller[i]: first index after i holding a strictly smaller value (n if none)
        var nextSmaller = new int[n];
        Array.Fill(nextSmaller, n);
        var stack = new Stack<int>();
        for (int i = 0; i < n; i++)
        {
            while (stack.Count > 0 && nums[stack.Peek()] > nums[i]) nextSmaller[stack.Pop()] = i;
            stack.Push(i);
        }
        // rankInValue[i]: how many earlier indices hold the same value; positions: value -> indices
        var positions = new Dictionary<int, List<int>>();
        var rankInValue = new int[n];
        for (int i = 0; i < n; i++)
        {
            if (!positions.TryGetValue(nums[i], out var list)) positions[nums[i]] = list = new List<int>();
            rankInValue[i] = list.Count;
            list.Add(i);
        }
        long total = 0;
        for (int i = 0; i < n; i++)
        {
            int stop = nextSmaller[i];
            var same = positions[nums[i]];
            int lo = 0, hi = same.Count;
            while (lo < hi)
            {
                int mid = (lo + hi) >> 1;
                if (same[mid] < stop) lo = mid + 1; else hi = mid;
            }
            // every index strictly between i and stop holds a value >= nums[i];
            // the valid partners are those holding a strictly larger value
            int equal = lo - rankInValue[i] - 1;
            total += stop - i - 1 - equal;
        }
        return total;
    }
}
