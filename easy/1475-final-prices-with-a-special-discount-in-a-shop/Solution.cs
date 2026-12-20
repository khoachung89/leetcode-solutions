public class Solution
{
    public int[] FinalPrices(int[] prices)
    {
        var ans = (int[])prices.Clone();
        var stack = new Stack<int>(); // indexes still waiting for a discount; their prices strictly increase upward
        for (int j = 0; j < prices.Length; j++)
        {
            int p = prices[j];
            while (stack.Count > 0 && prices[stack.Peek()] >= p)
                ans[stack.Pop()] -= p; // p is the first later price not above it
            stack.Push(j);
        }
        return ans;
    }
}
