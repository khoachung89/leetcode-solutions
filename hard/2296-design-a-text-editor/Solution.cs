public class TextEditor
{
    // characters before / after the cursor; the last item of each list is next to the cursor
    private readonly List<char> left = new();
    private readonly List<char> right = new();

    public TextEditor() { }

    public void AddText(string text)
    {
        left.AddRange(text);
    }

    public int DeleteText(int k)
    {
        int d = Math.Min(k, left.Count);
        left.RemoveRange(left.Count - d, d);
        return d;
    }

    public string CursorLeft(int k)
    {
        for (int i = Math.Min(k, left.Count); i > 0; i--)
        {
            right.Add(left[left.Count - 1]);
            left.RemoveAt(left.Count - 1);
        }
        return Tail();
    }

    public string CursorRight(int k)
    {
        for (int i = Math.Min(k, right.Count); i > 0; i--)
        {
            left.Add(right[right.Count - 1]);
            right.RemoveAt(right.Count - 1);
        }
        return Tail();
    }

    private string Tail()
    {
        int len = Math.Min(10, left.Count);
        return new string(left.GetRange(left.Count - len, len).ToArray());
    }
}
