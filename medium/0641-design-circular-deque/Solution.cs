// Ring buffer with a head index and a count; both ends move with wrap-around.
public class MyCircularDeque
{
    private readonly int[] buf;
    private int head; // index of the front element
    private int count;

    public MyCircularDeque(int k)
    {
        buf = new int[k];
    }

    public bool InsertFront(int value)
    {
        if (count == buf.Length) return false;
        head = (head - 1 + buf.Length) % buf.Length;
        buf[head] = value;
        count++;
        return true;
    }

    public bool InsertLast(int value)
    {
        if (count == buf.Length) return false;
        buf[(head + count) % buf.Length] = value;
        count++;
        return true;
    }

    public bool DeleteFront()
    {
        if (count == 0) return false;
        head = (head + 1) % buf.Length;
        count--;
        return true;
    }

    public bool DeleteLast()
    {
        if (count == 0) return false;
        count--;
        return true;
    }

    public int GetFront() => count == 0 ? -1 : buf[head];

    public int GetRear() => count == 0 ? -1 : buf[(head + count - 1) % buf.Length];

    public bool IsEmpty() => count == 0;

    public bool IsFull() => count == buf.Length;
}
