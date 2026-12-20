// Fixed-size ring buffer: a head index and a count; the tail is (head + count - 1) mod k.
public class MyCircularQueue
{
    private readonly int[] buf;
    private int head; // index of the front element
    private int count;

    public MyCircularQueue(int k)
    {
        buf = new int[k];
    }

    public bool EnQueue(int value)
    {
        if (count == buf.Length) return false;
        buf[(head + count) % buf.Length] = value;
        count++;
        return true;
    }

    public bool DeQueue()
    {
        if (count == 0) return false;
        head = (head + 1) % buf.Length;
        count--;
        return true;
    }

    public int Front() => count == 0 ? -1 : buf[head];

    public int Rear() => count == 0 ? -1 : buf[(head + count - 1) % buf.Length];

    public bool IsEmpty() => count == 0;

    public bool IsFull() => count == buf.Length;
}
