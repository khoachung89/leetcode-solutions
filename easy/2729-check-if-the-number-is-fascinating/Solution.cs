public class Solution
{
    public bool IsFascinating(int n)
    {
        string joined = $"{n}{2 * n}{3 * n}";
        // nine digits, each of 1..9 exactly once
        return joined.Length == 9 && !joined.Contains('0') && joined.Distinct().Count() == 9;
    }
}
