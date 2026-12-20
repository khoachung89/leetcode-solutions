public class Solution
{
    public int MonotoneIncreasingDigits(int n)
    {
        char[] d = n.ToString().ToCharArray();
        int mark = d.Length; // from this index on, every digit becomes 9
        for (int i = d.Length - 1; i > 0; i--)
        {
            if (d[i - 1] > d[i])
            {
                d[i - 1]--;
                mark = i;
            }
        }
        for (int i = mark; i < d.Length; i++) d[i] = '9';
        return int.Parse(new string(d));
    }
}
