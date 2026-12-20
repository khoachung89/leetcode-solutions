public class Solution
{
    public int[] AnswerQueries(int[] nums, int[] queries)
    {
        var sorted = (int[])nums.Clone();
        Array.Sort(sorted);
        var prefix = new long[sorted.Length];
        long total = 0;
        for (int i = 0; i < sorted.Length; i++)
        {
            total += sorted[i];
            prefix[i] = total;
        }
        var answer = new int[queries.Length];
        for (int j = 0; j < queries.Length; j++)
        {
            // count of prefix sums <= q (upper bound)
            int lo = 0, hi = prefix.Length;
            while (lo < hi)
            {
                int mid = (lo + hi) / 2;
                if (prefix[mid] <= queries[j]) lo = mid + 1;
                else hi = mid;
            }
            answer[j] = lo;
        }
        return answer;
    }
}
