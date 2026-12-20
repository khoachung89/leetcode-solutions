public class Solution
{
    public string BestHand(int[] ranks, char[] suits)
    {
        if (suits.All(s => s == suits[0])) return "Flush";
        var count = new int[14];
        int most = 0;
        foreach (int r in ranks) most = Math.Max(most, ++count[r]);
        if (most >= 3) return "Three of a Kind";
        if (most == 2) return "Pair";
        return "High Card";
    }
}
