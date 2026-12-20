public class Solution
{
    private string a = "", b = "";
    private Dictionary<long, bool> memo = new();

    public bool PossiblyEquals(string s1, string s2)
    {
        a = s1;
        b = s2;
        memo = new Dictionary<long, bool>();
        return Dfs(0, 0, 0);
    }

    // diff = characters produced by a[..i] minus characters produced by b[..j]
    private bool Dfs(int i, int j, int diff)
    {
        int n1 = a.Length, n2 = b.Length;
        if (i == n1 && j == n2) return diff == 0;
        long key = ((long)i * 41 + j) * 4000 + diff + 2000;
        if (memo.TryGetValue(key, out bool cached)) return cached;
        bool result = false;
        if (i < n1 && char.IsDigit(a[i]))
        {
            int value = 0;
            for (int k = i; k < n1 && char.IsDigit(a[k]) && !result; k++)
            {
                value = value * 10 + (a[k] - '0');
                result = Dfs(k + 1, j, diff + value);
            }
        }
        else if (j < n2 && char.IsDigit(b[j]))
        {
            int value = 0;
            for (int k = j; k < n2 && char.IsDigit(b[k]) && !result; k++)
            {
                value = value * 10 + (b[k] - '0');
                result = Dfs(i, k + 1, diff - value);
            }
        }
        else if (diff > 0)
        {
            result = j < n2 && Dfs(i, j + 1, diff - 1);
        }
        else if (diff < 0)
        {
            result = i < n1 && Dfs(i + 1, j, diff + 1);
        }
        else
        {
            result = i < n1 && j < n2 && a[i] == b[j] && Dfs(i + 1, j + 1, 0);
        }
        memo[key] = result;
        return result;
    }
}
