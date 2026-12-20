// As on LeetCode, the IEnumerator<int> already points at the first element (MoveNext was called once).
public class PeekingIterator
{
    private readonly IEnumerator<int> it;
    private bool has;
    private int buffer;

    public PeekingIterator(IEnumerator<int> iterator)
    {
        // Always hold one item ahead in a buffer; the enumerator starts on the first element.
        it = iterator;
        has = true;
        buffer = iterator.Current;
    }

    public int Peek() => buffer;

    public int Next()
    {
        int value = buffer;
        has = it.MoveNext();
        if (has) buffer = it.Current;
        return value;
    }

    public bool HasNext() => has;
}
