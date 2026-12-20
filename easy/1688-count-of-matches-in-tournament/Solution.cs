public class Solution
{
    public int NumberOfMatches(int n)
    {
        // Every match knocks out exactly one team, and n - 1 teams must go.
        return n - 1;
    }
}
