public class Solution
{
    public long MinCost(int[] nums, int x)
    {
        int n = nums.Length;
        var bestCost = (int[])nums.Clone(); // cheapest price seen so far for each type
        long answer = 0;
        foreach (int v in bestCost) answer += v; // zero rotations
        for (int k = 1; k < n; k++)
        {
            long sum = 0;
            for (int i = 0; i < n; i++)
            {
                // After k rotations, type i can also be bought at index (i + k) % n.
                int price = nums[(i + k) % n];
                if (price < bestCost[i]) bestCost[i] = price;
                sum += bestCost[i];
            }
            answer = Math.Min(answer, (long)k * x + sum);
        }
        return answer;
    }
}
