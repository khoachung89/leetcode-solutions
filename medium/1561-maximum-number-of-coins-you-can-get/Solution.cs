public class Solution
{
    public int MaxCoins(int[] piles)
    {
        var sorted = (int[])piles.Clone();
        Array.Sort(sorted);
        int rounds = sorted.Length / 3;
        // The smallest third go to Bob. From the rest (ascending), every
        // second pile starting at index `rounds` is ours.
        int total = 0;
        for (int i = rounds; i < sorted.Length; i += 2) total += sorted[i];
        return total;
    }
}
