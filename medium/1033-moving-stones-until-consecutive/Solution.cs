public class Solution
{
    public int[] NumMovesStones(int a, int b, int c)
    {
        var s = new[] { a, b, c };
        Array.Sort(s);
        int x = s[0], y = s[1], z = s[2];
        // Most moves: each move can shrink the span by exactly one empty slot.
        int most = z - x - 2;
        int least;
        if (z - x == 2) least = 0; // already consecutive
        else if (y - x <= 2 || z - y <= 2) least = 1; // one gap is 0 or 1: one jump finishes it
        else least = 2; // move each outer stone next to the middle one
        return new[] { least, most };
    }
}
