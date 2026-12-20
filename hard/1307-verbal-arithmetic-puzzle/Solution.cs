public class Solution
{
    private string[] _words;
    private string _result;
    private bool[] _leading;
    private int[] _digitOf; // letter index -> digit, -1 if unassigned
    private bool[] _used;

    public bool IsSolvable(string[] words, string result)
    {
        int maxWord = words.Max(w => w.Length);
        // The sum of the words has at most maxWord + 1 digits and at least maxWord.
        if (maxWord > result.Length || result.Length > maxWord + 1) return false;
        _words = words;
        _result = result;
        // Letters that start a multi-digit number cannot be 0.
        _leading = new bool[26];
        foreach (var w in words.Append(result))
            if (w.Length > 1) _leading[w[0] - 'A'] = true;
        _digitOf = Enumerable.Repeat(-1, 26).ToArray();
        _used = new bool[10];
        return Dfs(0, 0, 0);
    }

    // Fill the addition column by column from the right. In column `col`,
    // rows 0..words-1 are the words and `total` is carry + digits added so far.
    private bool Dfs(int col, int row, int total)
    {
        int cols = _result.Length;
        if (col == cols) return total == 0; // no carry may be left over
        if (row == _words.Length)
        {
            int ch = _result[cols - 1 - col] - 'A';
            int d = total % 10, carry = total / 10;
            if (_digitOf[ch] >= 0) return _digitOf[ch] == d && Dfs(col + 1, 0, carry);
            if (_used[d] || (d == 0 && _leading[ch])) return false;
            _digitOf[ch] = d;
            _used[d] = true;
            if (Dfs(col + 1, 0, carry)) return true;
            _digitOf[ch] = -1;
            _used[d] = false;
            return false;
        }
        string word = _words[row];
        if (col >= word.Length) return Dfs(col, row + 1, total);
        int c = word[word.Length - 1 - col] - 'A';
        if (_digitOf[c] >= 0) return Dfs(col, row + 1, total + _digitOf[c]);
        for (int dd = _leading[c] ? 1 : 0; dd < 10; dd++)
        {
            if (_used[dd]) continue;
            _digitOf[c] = dd;
            _used[dd] = true;
            if (Dfs(col, row + 1, total + dd)) return true;
            _digitOf[c] = -1;
            _used[dd] = false;
        }
        return false;
    }
}
