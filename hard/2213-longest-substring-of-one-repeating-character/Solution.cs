public class Solution
{
    private int size;
    // Per node: length, longest run touching the left end (pre), the right end (suf),
    // longest run anywhere (best), and the first / last character (-1 for padding).
    private int[] len, pre, suf, best, first, last;

    public int[] LongestRepeating(string s, string queryCharacters, int[] queryIndices)
    {
        int n = s.Length;
        size = 1;
        while (size < n) size *= 2;
        len = new int[2 * size];
        pre = new int[2 * size];
        suf = new int[2 * size];
        best = new int[2 * size];
        first = new int[2 * size];
        last = new int[2 * size];
        Array.Fill(first, -1);
        Array.Fill(last, -1);

        for (int i = 0; i < n; i++) SetLeaf(i, s[i]);
        for (int v = size - 1; v >= 1; v--) Pull(v);

        var answer = new int[queryIndices.Length];
        for (int q = 0; q < queryIndices.Length; q++)
        {
            int i = queryIndices[q];
            SetLeaf(i, queryCharacters[q]);
            for (int v = (size + i) >> 1; v >= 1; v >>= 1) Pull(v);
            answer[q] = best[1];
        }
        return answer;
    }

    private void SetLeaf(int i, char ch)
    {
        int v = size + i;
        len[v] = pre[v] = suf[v] = best[v] = 1;
        first[v] = last[v] = ch;
    }

    private void Pull(int v)
    {
        int a = 2 * v, b = a + 1;
        len[v] = len[a] + len[b];
        first[v] = len[a] > 0 ? first[a] : first[b];
        last[v] = len[b] > 0 ? last[b] : last[a];
        bool join = len[a] > 0 && len[b] > 0 && last[a] == first[b];
        pre[v] = join && pre[a] == len[a] ? pre[a] + pre[b] : pre[a];
        suf[v] = join && suf[b] == len[b] ? suf[b] + suf[a] : suf[b];
        best[v] = Math.Max(Math.Max(best[a], best[b]), join ? suf[a] + pre[b] : 0);
    }
}
