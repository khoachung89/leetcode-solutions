public class Solution
{
    public int[] MinOperations(string boxes)
    {
        int n = boxes.Length;
        var ans = new int[n];
        int balls = 0, cost = 0;
        for (int i = 0; i < n; i++)
        {
            ans[i] = cost;
            if (boxes[i] == '1') balls++;
            cost += balls;
        }
        balls = 0; cost = 0;
        for (int i = n - 1; i >= 0; i--)
        {
            ans[i] += cost;
            if (boxes[i] == '1') balls++;
            cost += balls;
        }
        return ans;
    }
}
