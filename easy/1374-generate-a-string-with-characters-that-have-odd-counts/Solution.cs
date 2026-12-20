public class Solution
{
    public string GenerateTheString(int n)
    {
        // Odd n: one letter n times. Even n: n - 1 (odd) of one letter and 1 of another.
        if (n % 2 == 1) return new string('a', n);
        return new string('a', n - 1) + "b";
    }
}
