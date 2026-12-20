public class FreqStack
{
    private readonly Dictionary<int, int> freq = new(); // value -> how many copies are in the stack
    private readonly List<Stack<int>> group = new() { new Stack<int>() }; // group[f]: values pushed when their count became f
    private int maxFreq = 0;

    public FreqStack() { }

    public void Push(int val)
    {
        freq.TryGetValue(val, out int f);
        f++;
        freq[val] = f;
        if (f > maxFreq)
        {
            maxFreq = f;
            if (group.Count <= f) group.Add(new Stack<int>());
        }
        group[f].Push(val);
    }

    public int Pop()
    {
        int val = group[maxFreq].Pop(); // most recent among the most frequent
        freq[val]--;
        if (group[maxFreq].Count == 0) maxFreq--;
        return val;
    }
}
