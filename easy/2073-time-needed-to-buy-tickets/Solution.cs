public class Solution
{
    public int TimeRequiredToBuy(int[] tickets, int k)
    {
        int need = tickets[k];
        int total = 0;
        for (int i = 0; i < tickets.Length; i++)
        {
            // people up to k buy at most `need` tickets before k finishes; people behind k get one round fewer
            total += Math.Min(tickets[i], i <= k ? need : need - 1);
        }
        return total;
    }
}
