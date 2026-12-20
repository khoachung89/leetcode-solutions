public class Solution
{
    private readonly int[] counts = new int[26];

    public int NumTilePossibilities(string tiles)
    {
        Array.Clear(counts, 0, 26);
        foreach (char ch in tiles) counts[ch - 'A']++;
        return Dfs();
    }

    // Number of non-empty sequences that can still be appended.
    private int Dfs()
    {
        int total = 0;
        for (int c = 0; c < 26; c++)
        {
            if (counts[c] > 0)
            {
                counts[c]--;
                total += 1 + Dfs(); // the sequence ending here, plus all longer ones
                counts[c]++;
            }
        }
        return total;
    }
}
