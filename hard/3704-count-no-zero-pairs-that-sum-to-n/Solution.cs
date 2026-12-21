public class Solution
{
    public long CountNoZeroPairs(long n)
    {
        int[] digits = n.ToString().Reverse().Select(c => c - '0').ToArray(); // least significant first
        int L = digits.Length;
        int[] nonZero = { 1, 2, 3, 4, 5, 6, 7, 8, 9 };
        int[] zero = { 0 };
        long total = 0;
        // fix how many digits a and b have; inside its length a number uses digits 1..9
        for (int la = 1; la <= L; la++)
        {
            for (int lb = 1; lb <= L; lb++)
            {
                long[] ways = { 1, 0 }; // ways[carry] after the processed columns
                for (int i = 0; i < L; i++)
                {
                    int[] da = i < la ? nonZero : zero;
                    int[] db = i < lb ? nonZero : zero;
                    long[] nxt = { 0, 0 };
                    for (int carry = 0; carry < 2; carry++)
                    {
                        if (ways[carry] == 0) continue;
                        foreach (int x in da)
                            foreach (int y in db)
                            {
                                int s = x + y + carry;
                                if (s % 10 == digits[i]) nxt[s / 10] += ways[carry];
                            }
                    }
                    ways = nxt;
                }
                total += ways[0]; // no carry may leave the top column
            }
        }
        return total;
    }
}
