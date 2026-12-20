public class Solution
{
    public int[] MaxSumOfThreeSubarrays(int[] nums, int k)
    {
        // w[i]: sum of the window of length k that starts at i.
        int m = nums.Length - k + 1;
        var w = new int[m];
        int s = 0;
        for (int i = 0; i < k; i++) s += nums[i];
        w[0] = s;
        for (int i = 1; i < m; i++)
        {
            s += nums[i + k - 1] - nums[i - 1];
            w[i] = s;
        }

        // left[i]: start of the best window in w[0..i] (smallest start on ties).
        var left = new int[m];
        for (int i = 1; i < m; i++) left[i] = w[i] > w[left[i - 1]] ? i : left[i - 1];
        // right[i]: start of the best window in w[i..m-1] (smallest start on ties).
        var right = new int[m];
        right[m - 1] = m - 1;
        for (int i = m - 2; i >= 0; i--) right[i] = w[i] >= w[right[i + 1]] ? i : right[i + 1];

        int[] best = null;
        int bestSum = -1;
        for (int j = k; j < m - k; j++) // middle window, leaving room on both sides
        {
            int a = left[j - k], c = right[j + k];
            int total = w[a] + w[j] + w[c];
            if (total > bestSum) // strict: keeps the lexicographically smallest answer
            {
                bestSum = total;
                best = new[] { a, j, c };
            }
        }
        return best;
    }
}
