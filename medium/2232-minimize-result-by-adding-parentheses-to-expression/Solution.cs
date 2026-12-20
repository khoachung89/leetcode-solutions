public class Solution
{
    public string MinimizeResult(string expression)
    {
        int plus = expression.IndexOf('+');
        int n = expression.Length;
        long bestValue = long.MaxValue;
        string best = "";
        // "(" goes before index i of the left number, ")" goes after index j - 1 of the right one.
        for (int i = 0; i < plus; i++)
        {
            long outerLeft = i > 0 ? long.Parse(expression.Substring(0, i)) : 1;
            long innerLeft = long.Parse(expression.Substring(i, plus - i));
            for (int j = plus + 2; j <= n; j++)
            {
                long innerRight = long.Parse(expression.Substring(plus + 1, j - plus - 1));
                long outerRight = j < n ? long.Parse(expression.Substring(j)) : 1;
                long value = outerLeft * (innerLeft + innerRight) * outerRight;
                if (value < bestValue)
                {
                    bestValue = value;
                    best = expression.Substring(0, i) + "(" + expression.Substring(i, j - i) + ")" + expression.Substring(j);
                }
            }
        }
        return best;
    }
}
