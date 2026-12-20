public class Solution
{
    public int StoneGameVI(int[] aliceValues, int[] bobValues)
    {
        // Taking a stone gains its own value and denies the opponent theirs,
        // so both players grab stones in order of a + b, largest first.
        int n = aliceValues.Length;
        var order = Enumerable.Range(0, n).ToArray();
        Array.Sort(order, (i, j) => (aliceValues[j] + bobValues[j]).CompareTo(aliceValues[i] + bobValues[i]));
        long diff = 0; // Alice's score minus Bob's
        for (int t = 0; t < n; t++)
        {
            int i = order[t];
            if (t % 2 == 0) diff += aliceValues[i];
            else diff -= bobValues[i];
        }
        return Math.Sign(diff);
    }
}
