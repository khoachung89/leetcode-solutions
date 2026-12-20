using System.Text;

public class Solution
{
    public string OriginalDigits(string s)
    {
        var c = new int[26];
        foreach (char ch in s) c[ch - 'a']++;
        int N(char ch) => c[ch - 'a'];

        var d = new int[10];
        // letters that belong to exactly one digit word
        d[0] = N('z'); // zero
        d[2] = N('w'); // two
        d[4] = N('u'); // four
        d[6] = N('x'); // six
        d[8] = N('g'); // eight
        // letters that become unique once the digits above are removed
        d[3] = N('h') - d[8]; // three, eight
        d[5] = N('f') - d[4]; // five, four
        d[7] = N('s') - d[6]; // seven, six
        d[1] = N('o') - d[0] - d[2] - d[4]; // one, zero, two, four
        d[9] = N('i') - d[5] - d[6] - d[8]; // nine, five, six, eight

        var sb = new StringBuilder();
        for (int i = 0; i < 10; i++) sb.Append((char)('0' + i), d[i]);
        return sb.ToString();
    }
}
