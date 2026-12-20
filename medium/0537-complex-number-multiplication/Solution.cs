public class Solution
{
    public string ComplexNumberMultiply(string num1, string num2)
    {
        var (a, b) = Parse(num1);
        var (c, d) = Parse(num2);
        // (a + bi)(c + di) = (ac - bd) + (ad + bc)i, since i^2 = -1
        return $"{a * c - b * d}+{a * d + b * c}i";
    }

    // "a+bi": the real part ends at the first '+'; b may carry its own '-'.
    private static (int, int) Parse(string s)
    {
        int plus = s.IndexOf('+');
        return (int.Parse(s.Substring(0, plus)), int.Parse(s.Substring(plus + 1, s.Length - plus - 2)));
    }
}
