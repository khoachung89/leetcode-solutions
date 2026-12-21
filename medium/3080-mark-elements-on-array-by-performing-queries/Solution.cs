public class Solution
{
    public long[] UnmarkedSumArray(int[] nums, int[][] queries)
    {
        int n = nums.Length;
        // indexes from smallest value to largest, ties by smaller index
        int[] order = Enumerable.Range(0, n).ToArray();
        Array.Sort(order, (a, b) => nums[a] != nums[b] ? nums[a].CompareTo(nums[b]) : a.CompareTo(b));
        var marked = new bool[n];
        long unmarked = 0;
        foreach (int v in nums) unmarked += v;
        int ptr = 0;
        var answer = new long[queries.Length];
        for (int q = 0; q < queries.Length; q++)
        {
            int index = queries[q][0], k = queries[q][1];
            if (!marked[index])
            {
                marked[index] = true;
                unmarked -= nums[index];
            }
            while (k > 0 && ptr < n)
            {
                int i = order[ptr++];
                if (!marked[i]) // skip ones a query marked directly
                {
                    marked[i] = true;
                    unmarked -= nums[i];
                    k--;
                }
            }
            answer[q] = unmarked;
        }
        return answer;
    }
}
