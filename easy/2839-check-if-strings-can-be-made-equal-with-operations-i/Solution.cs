public class Solution
{
    public bool CanBeEqual(string s1, string s2)
    {
        // Swaps with distance 2 only mix positions {0, 2} and {1, 3}.
        return Same(s1[0], s1[2], s2[0], s2[2]) && Same(s1[1], s1[3], s2[1], s2[3]);
    }

    private static bool Same(char a, char b, char c, char d) =>
        (a == c && b == d) || (a == d && b == c);
}
