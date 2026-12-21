public class Solution
{
    public int MinZeroArray(int[] nums, int[][] queries)
    {
        int answer = 0;
        for (int i = 0; i < nums.Length; i++)
        {
            int target = nums[i];
            if (target == 0) continue;
            // reach[s] is true when sum s can be removed from nums[i]
            var reach = new bool[target + 1];
            reach[0] = true;
            int earliest = -1;
            for (int k = 0; k < queries.Length && earliest == -1; k++)
            {
                int l = queries[k][0], r = queries[k][1], val = queries[k][2];
                if (i < l || i > r) continue;
                for (int s = target; s >= val; s--) if (reach[s - val]) reach[s] = true;
                if (reach[target]) earliest = k + 1;
            }
            if (earliest == -1) return -1;
            answer = Math.Max(answer, earliest);
        }
        return answer;
    }
}
