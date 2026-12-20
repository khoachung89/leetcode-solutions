using System.Text;

public class Solution
{
    private int[] tree = Array.Empty<int>();

    public string MinInteger(string num, int k)
    {
        int n = num.Length;
        var where = new Queue<int>[10]; // positions of each digit, left to right
        for (int d = 0; d < 10; d++) where[d] = new Queue<int>();
        for (int i = 0; i < n; i++) where[num[i] - '0'].Enqueue(i);
        tree = new int[n + 1]; // Fenwick tree: 1 = position already moved out

        var sb = new StringBuilder(n);
        for (int step = 0; step < n; step++)
        {
            for (int d = 0; d < 10; d++)
            {
                if (where[d].Count == 0) continue;
                int pos = where[d].Peek();
                int cost = pos - MovedBefore(pos); // digits still standing in front of it
                if (cost <= k)
                {
                    k -= cost;
                    where[d].Dequeue();
                    Mark(pos, n);
                    sb.Append((char)('0' + d));
                    break;
                }
            }
        }
        return sb.ToString();
    }

    private int MovedBefore(int i)
    {
        int s = 0;
        for (; i > 0; i -= i & -i) s += tree[i];
        return s;
    }

    private void Mark(int i, int n)
    {
        for (i++; i <= n; i += i & -i) tree[i]++;
    }
}
