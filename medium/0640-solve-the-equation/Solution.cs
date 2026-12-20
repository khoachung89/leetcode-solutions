public class Solution
{
    public string SolveEquation(string equation)
    {
        var sides = equation.Split('=');
        var (a1, b1) = Parse(sides[0]);
        var (a2, b2) = Parse(sides[1]);
        long a = a1 - a2, b = b2 - b1; // a * x = b
        if (a == 0) return b == 0 ? "Infinite solutions" : "No solution";
        return "x=" + (b / a);
    }

    // Returns (coefficient of x, constant) of a side like "-2x+3-x".
    private static (long, long) Parse(string side)
    {
        long coef = 0, konst = 0;
        int i = 0, n = side.Length;
        while (i < n)
        {
            int sign = 1;
            if (side[i] == '+' || side[i] == '-')
            {
                sign = side[i] == '-' ? -1 : 1;
                i++;
            }
            int j = i;
            while (j < n && char.IsDigit(side[j])) j++;
            string digits = side.Substring(i, j - i);
            if (j < n && side[j] == 'x')
            {
                coef += sign * (digits.Length > 0 ? long.Parse(digits) : 1); // "x" alone means 1x
                j++;
            }
            else
            {
                konst += sign * long.Parse(digits);
            }
            i = j;
        }
        return (coef, konst);
    }
}
