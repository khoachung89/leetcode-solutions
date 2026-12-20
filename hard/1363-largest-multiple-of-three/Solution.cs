using System.Text;

public class Solution
{
    public string LargestMultipleOfThree(int[] digits)
    {
        var count = new int[10];
        int sum = 0;
        foreach (int d in digits) { count[d]++; sum += d; }
        int r = sum % 3;

        // Remove the k smallest digits whose value % 3 == mod.
        bool Drop(int mod, int k)
        {
            for (int d = mod; d < 10; d += 3)
                while (k > 0 && count[d] > 0) { count[d]--; k--; }
            return k == 0;
        }

        // One digit of residue r is missing: drop two of residue 3 - r instead.
        if (r != 0 && !Drop(r, 1)) Drop(3 - r, 2);
        var sb = new StringBuilder();
        for (int d = 9; d >= 0; d--) sb.Append((char)('0' + d), count[d]);
        if (sb.Length > 0 && sb[0] == '0') return "0";
        return sb.ToString();
    }
}
