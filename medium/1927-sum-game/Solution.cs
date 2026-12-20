public class Solution
{
    public bool SumGame(string num)
    {
        int half = num.Length / 2;
        int diff = 0; // left digit sum minus right digit sum
        int qLeft = 0, qRight = 0;
        for (int i = 0; i < num.Length; i++)
        {
            char ch = num[i];
            if (ch == '?')
            {
                if (i < half) qLeft++;
                else qRight++;
            }
            else if (i < half) diff += ch - '0';
            else diff -= ch - '0';
        }
        // Odd number of '?': Alice moves last and can always break equality.
        if ((qLeft + qRight) % 2 == 1) return true;
        // Bob wins only when the digit gap is exactly 9 per pair of extra '?' on the other side.
        return 2 * diff != 9 * (qRight - qLeft);
    }
}
