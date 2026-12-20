public class Solution
{
    public int MinOperationsMaxProfit(int[] customers, int boardingCost, int runningCost)
    {
        long waiting = 0, profit = 0, bestProfit = 0;
        int bestTurns = -1;
        int i = 0;
        while (i < customers.Length || waiting > 0)
        {
            if (i < customers.Length) waiting += customers[i];
            long board = Math.Min(4L, waiting);
            waiting -= board;
            profit += board * boardingCost - runningCost;
            i++; // i rotations done
            if (profit > bestProfit) // strict: keep the earliest rotation count
            {
                bestProfit = profit;
                bestTurns = i;
            }
        }
        return bestTurns;
    }
}
