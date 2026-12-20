public class OrderedStream
{
    private readonly string[] slots; // 1-based; slots[0] unused
    private int ptr = 1;

    public OrderedStream(int n)
    {
        slots = new string[n + 1];
    }

    public IList<string> Insert(int idKey, string value)
    {
        slots[idKey] = value;
        var chunk = new List<string>();
        while (ptr < slots.Length && slots[ptr] != null)
        {
            chunk.Add(slots[ptr]);
            ptr++;
        }
        return chunk;
    }
}
