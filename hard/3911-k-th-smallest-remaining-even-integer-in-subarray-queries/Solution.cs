public class Solution
{
    public int[] KthRemainingInteger(int[] nums, int[][] queries)
    {
        // Work with halves: the even value 2t becomes t, so the question is
        // "k-th positive integer missing from a sorted set of removed halves".
        var halves = new List<int>();         // halves of the even values, in index order (sorted)
        var before = new int[nums.Length + 1]; // before[i]: how many even values among nums[0..i-1]
        for (int i = 0; i < nums.Length; i++)
        {
            if (nums[i] % 2 == 0) halves.Add(nums[i] / 2);
            before[i + 1] = halves.Count;
        }
        var answer = new int[queries.Length];
        for (int q = 0; q < queries.Length; q++)
        {
            int l = queries[q][0], r = queries[q][1], k = queries[q][2];
            int a = before[l], b = before[r + 1];
            // Smallest j such that the j-th removed half leaves >= k gaps before it.
            int lo = 0, hi = b - a;
            while (lo < hi)
            {
                int mid = (lo + hi) / 2;
                if (halves[a + mid] - (mid + 1) >= k) hi = mid;
                else lo = mid + 1;
            }
            answer[q] = (int)(2L * ((long)k + lo));
        }
        return answer;
    }
}
