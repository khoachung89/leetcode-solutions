public class Solution
{
    public int MinimumAddedCoins(int[] coins, int target)
    {
        Array.Sort(coins);
        long reach = 0; // every sum in 1..reach can be formed
        int added = 0, i = 0;
        while (reach < target)
        {
            if (i < coins.Length && coins[i] <= reach + 1)
            {
                reach += coins[i++];
            }
            else
            {
                reach += reach + 1; // add a coin worth reach + 1
                added++;
            }
        }
        return added;
    }
}
