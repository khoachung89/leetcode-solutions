public class Solution
{
    public int[] BeautifulArray(int n)
    {
        // If a is beautiful, so are 2a - 1 (all odd) and 2a (all even): an affine map keeps
        // "no middle average". Odd half followed by even half stays beautiful, because an
        // odd + even sum is odd and cannot be twice any integer.
        var res = new List<int> { 1 };
        while (res.Count < n)
        {
            var next = new List<int>();
            foreach (int x in res) if (2 * x - 1 <= n) next.Add(2 * x - 1);
            foreach (int x in res) if (2 * x <= n) next.Add(2 * x);
            res = next;
        }
        return res.ToArray();
    }
}
