public class Solution
{
    public int NumJewelsInStones(string jewels, string stones)
    {
        var kinds = new HashSet<char>(jewels); // O(1) membership test per stone
        int count = 0;
        foreach (char c in stones) if (kinds.Contains(c)) count++;
        return count;
    }
}
