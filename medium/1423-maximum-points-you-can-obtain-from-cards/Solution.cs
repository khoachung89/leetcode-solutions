public class Solution
{
    public int MaxScore(int[] cardPoints, int k)
    {
        int n = cardPoints.Length;
        int window = n - k; // the cards we leave behind form one contiguous block
        int total = 0;
        foreach (int x in cardPoints) total += x;
        int cur = 0;
        for (int i = 0; i < window; i++) cur += cardPoints[i];
        int smallest = cur;
        for (int i = window; i < n; i++)
        {
            cur += cardPoints[i] - cardPoints[i - window];
            smallest = Math.Min(smallest, cur);
        }
        return total - smallest;
    }
}
