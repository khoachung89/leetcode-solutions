public class Solution
{
    public int NumEquivDominoPairs(int[][] dominoes)
    {
        // Values are 1..9, so (small, large) packs into a two-digit key 11..99.
        var count = new int[100];
        int pairs = 0;
        foreach (var d in dominoes)
        {
            int a = d[0], b = d[1];
            int key = a <= b ? a * 10 + b : b * 10 + a;
            pairs += count[key]; // pair this domino with every earlier equal one
            count[key]++;
        }
        return pairs;
    }
}
