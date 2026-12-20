public class Solution
{
    public int OddEvenJumps(int[] arr)
    {
        int n = arr.Length;

        // Visit indices in the order of their jump preference, with a stack of indices still
        // waiting for a target: an index later in the order and to the right is the target.
        int[] NextTargets(int[] order)
        {
            var target = new int[n];
            Array.Fill(target, -1);
            var stack = new Stack<int>();
            foreach (int j in order)
            {
                while (stack.Count > 0 && stack.Peek() < j) target[stack.Pop()] = j;
                stack.Push(j);
            }
            return target;
        }

        var up = Enumerable.Range(0, n).ToArray();
        Array.Sort(up, (a, b) => arr[a] != arr[b] ? arr[a].CompareTo(arr[b]) : a.CompareTo(b));
        var down = Enumerable.Range(0, n).ToArray();
        Array.Sort(down, (a, b) => arr[a] != arr[b] ? arr[b].CompareTo(arr[a]) : a.CompareTo(b));
        int[] higher = NextTargets(up), lower = NextTargets(down);

        var odd = new bool[n];
        var even = new bool[n];
        odd[n - 1] = even[n - 1] = true;
        int count = 1;
        for (int i = n - 2; i >= 0; i--)
        {
            if (higher[i] != -1) odd[i] = even[higher[i]];
            if (lower[i] != -1) even[i] = odd[lower[i]];
            if (odd[i]) count++;
        }
        return count;
    }
}
