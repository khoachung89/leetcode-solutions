"""The "Đầu vào, đầu ra và ví dụ" section of each book page: the signature to implement and a few
worked examples, taken from the problem's solution.py and tests.json so that they are always right."""
import ast
import copy
import importlib.util
import json
import os
import re
import sys

HEADING = "### Đầu vào, đầu ra và ví dụ"
MAX_EXAMPLES = 3
MAX_CHARS = 260   # an example longer than this is skipped when a shorter one exists
MAX_CALLS = 14    # calls shown in the example of a class to design

# How the test files write LeetCode's inputs that are not the function's own arguments.
INPUT_NAMES = {
    "IntersectLists": ["intersectVal", "listA", "listB", "skipA", "skipB"],
    "BadVersion": ["n", "bad"],
    "GuessGame": ["n", "pick"],
    "ClonedTree": ["tree", "target"],
    "ListAndNode": ["head", "node"],
    "Rand7": ["n"],
    "Master": ["words", "secret", "allowedGuesses"],
    "MountainArray": ["target", "mountainArr"],
    "CustomFunction": ["function_id", "z"],
}
NOTES = {
    "TreeNode": "Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.",
    "ListNode": "Danh sách liên kết được viết thành mảng các giá trị, từ đầu đến cuối.",
    "CycleList": "`pos` là chỉ số của nút mà nút cuối nối tới (`-1` là không có vòng). Nó chỉ dùng để mô tả "
                 "danh sách, hàm không nhận được giá trị này.",
    "ListNodeIndex": "Kết quả được ghi bằng chỉ số của nút trả về (`-1` nếu hàm trả về `null`).",
    "TreeNodeRef": "Các nút được ghi bằng giá trị của chúng.",
    "NaryNode": "Cây được viết theo từng tầng; mỗi `null` ngăn cách nhóm con của hai nút cha liên tiếp.",
    "TreeLinkNode": "Cây được viết theo từng tầng; ở kết quả, `#` đánh dấu cuối mỗi tầng (nơi `next` là `null`).",
    "GraphNode": "Đồ thị được viết thành danh sách kề: phần tử thứ `i` (đếm từ 1) là các hàng xóm của nút `i`.",
    "RandomListNode": "Mỗi nút được viết là `[val, chỉ số nút mà random trỏ tới]`.",
    "QuadNode": "Cây được viết theo từng tầng, mỗi nút là `[isLeaf, val]`; `null` là chỗ không có nút.",
    "MultilevelNode": "Danh sách được viết theo từng tầng; các `null` cho biết danh sách con bắt đầu dưới nút nào.",
    "NestedInteger": "`NestedInteger` là một số nguyên hoặc một danh sách các `NestedInteger`.",
    "Iterator": "Bộ lặp gốc được viết thành mảng các giá trị mà nó sẽ lần lượt trả về.",
    "Employee": "Mỗi nhân viên được viết là `[id, importance, subordinates]`.",
    "IntersectLists": "`skipA`, `skipB` là số nút trước chỗ giao nhau (`intersectVal = 0`: không giao). Chúng chỉ mô tả "
                      "dữ liệu; hàm chỉ nhận hai nút đầu `headA`, `headB`.",
    "BadVersion": "`bad` là đáp án ẩn: hàm chỉ nhận `n` và được gọi `isBadVersion(v)`.",
    "GuessGame": "`pick` là số ẩn: hàm chỉ nhận `n` và được gọi `guess(num)`, trả về `-1` nếu `num` lớn hơn số ẩn, "
                 "`1` nếu nhỏ hơn, `0` nếu đúng.",
    "ClonedTree": "Hàm nhận cây gốc, bản sao của nó và nút `target` trong cây gốc; nút được ghi bằng giá trị của nó.",
    "ListAndNode": "Hàm chỉ nhận nút cần xóa `node`, không nhận `head`; kết quả là danh sách sau khi gọi hàm.",
    "Rand7": "Hàm không nhận tham số nào và chỉ được lấy số ngẫu nhiên từ `rand7()`.",
    "Master": "`secret` là từ ẩn: hàm nhận `words` và đối tượng `master`; `master.guess(word)` trả về số vị trí khớp "
              "với từ ẩn, hoặc `-1` nếu từ không có trong `words`. Được đoán tối đa `allowedGuesses` lần.",
    "MountainArray": "Mảng không được đọc trực tiếp, chỉ qua `mountainArr.get(i)` và `mountainArr.length()`.",
    "CustomFunction": "`function_id` chỉ chọn công thức ẩn; hàm nhận `customfunction` (gọi `f(x, y)`) và `z`.",
}

# Test cases (counted from 1) that go beyond the limits on the page, so they are not shown as examples.
BEYOND_LIMITS = {
    493: [3], 638: [3], 764: [3, 4, 7], 801: [3], 841: [3], 974: [3, 6], 1007: [3], 1293: [3, 4, 9], 1330: [3],
    1629: [3], 1685: [3], 1725: [3], 1782: [3, 4], 1938: [3], 2055: [3, 4], 2338: [3, 4], 2389: [3, 5],
    2391: [3, 4], 2444: [3, 4], 2493: [3, 4], 2606: [3], 2654: [3, 4], 2673: [3], 2824: [3, 6], 3425: [3],
    3452: [3], 3472: [3, 4, 6, 7], 3486: [3], 3505: [3, 7], 3547: [3], 3578: [3], 3638: [3], 3650: [3],
    3651: [3, 4], 3669: [3], 3796: [3, 4, 5, 6, 7],
}


def dump(value):
    """JSON text, with the test files' checks written as words."""
    if isinstance(value, dict):
        value = {k: v for k, v in value.items() if k != "sigmas"}
    if isinstance(value, dict) and len(value) == 1:
        key, arg = next(iter(value.items()))
        if key == "$oneOf":
            return "một trong " + ", ".join(map(dump, arg))
        if key == "$permutationOf":
            return dump(arg) + " (thứ tự bất kỳ)"
        if key == "$uniformOver":
            return "một trong " + ", ".join(map(dump, arg)) + " với xác suất bằng nhau"
        if key == "$distribution":
            total = sum(w for _, w in arg)
            return ", ".join(f"{dump(v)} (xác suất {w}/{total})" for v, w in arg)
        if key == "$uniformPermutations":
            return "một hoán vị ngẫu nhiên của " + dump(arg) + ", mọi thứ tự có xác suất bằng nhau"
        if key in ("$inCircle", "$uniformInCircle"):
            return "một điểm ngẫu nhiên trong hình tròn"
        if key in ("$inRects", "$uniformInRects"):
            return "một điểm nguyên ngẫu nhiên trong các hình chữ nhật"
        raise ValueError(key)
    if isinstance(value, list) and '"$' in json.dumps(value):
        return "[" + ", ".join(map(dump, value)) + "]"
    text = json.dumps(value, ensure_ascii=False)
    if '{"$' in text:
        raise ValueError(text)
    return text


def labelled(label, value):
    """label + value; a wide grid gets one line per row, so that it reads as a grid."""
    text = dump(value)
    grid = (isinstance(value, list) and len(value) > 1 and all(isinstance(row, list) for row in value)
            and len(value[0]) >= 4 and len({len(row) for row in value}) == 1)
    if grid and len(text) > 60:
        text = "[" + (",\n" + " " * (len(label) + 1)).join(map(dump, value)) + "]"
    return label + text


def type_name(node):
    """A Python annotation in the short form readers know from other languages: List[int] -> int[]."""
    if node is None:
        return ""
    if isinstance(node, ast.Constant):
        return "void" if node.value is None else str(node.value)
    if isinstance(node, ast.Subscript):
        outer = ast.unparse(node.value)
        if outer in ("List", "list"):
            return type_name(node.slice) + "[]"
        if outer == "Optional":
            return type_name(node.slice)
    return {"str": "string", "None": "void"}.get(ast.unparse(node), ast.unparse(node))


def signature(fn, name=None):
    args = [a.arg + (f": {type_name(a.annotation)}" if a.annotation else "") for a in fn.args.args[1:]]
    if fn.args.vararg:
        args.append("..." + fn.args.vararg.arg)
    returns = type_name(fn.returns) if name is None else ""
    return f"{name or fn.name}({', '.join(args)})" + (f" → {returns}" if returns and returns != "void" else "")


def find_class(tree, name):
    return next(n for n in tree.body if isinstance(n, ast.ClassDef) and n.name == name)


def run_solution(folder, function, args, types):
    """Our own answer to a case whose expected output is only a check."""
    tools = os.path.dirname(os.path.abspath(__file__))
    if tools not in sys.path:
        sys.path.insert(0, tools)
    spec = importlib.util.spec_from_file_location("book_solution", os.path.join(folder, "solution.py"))
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    import run_tests
    args = [run_tests._py_to_in(v, t, {}) for v, t in zip(copy.deepcopy(args), types.get("args") or [None] * len(args))]
    return run_tests._py_to_out(getattr(module.Solution(), function)(*args), types.get("return"))


def base_types(types):
    found = []

    def walk(t):
        if isinstance(t, str):
            t = t.replace("[]", "")
            if t in NOTES and t not in found:
                found.append(t)
        elif isinstance(t, (list, tuple)):
            for x in t:
                walk(x)
        elif isinstance(t, dict):
            walk(list(t.values()))
    walk(types)
    return found


def function_section(folder, tests, tree):
    types, judge = tests.get("types") or {}, tests.get("judge") or {}
    mode, name = judge.get("mode"), tests["function"]
    fn = next(n for n in find_class(tree, "Solution").body if isinstance(n, ast.FunctionDef) and n.name == name)
    names = INPUT_NAMES.get(types.get("input")) or [a.arg for a in fn.args.args[1:]]
    lines = [f"**Hàm cần viết:** `{signature(fn)}`", ""]
    any_answer = False

    def example(case):
        nonlocal any_answer
        values, shown = case["input"], []
        if len(values) != len(names):
            raise ValueError(f"{folder}: {len(values)} inputs for {names}")
        for i, (n, v) in enumerate(zip(names, values)):
            if (types.get("args") or [None] * 99)[i] == "CycleList":
                shown += [f"{n} = {dump(v[0])}", f"pos = {dump(v[1])}"]
            else:
                shown.append(labelled(f"{n} = ", v))
        several, arrow = False, "→ "
        if mode == "inplace":
            arrow += f"{names[judge['arg']]} = "
        if "accept" in case:
            answer, several = labelled(arrow, case["accept"][0]), len(case["accept"]) > 1
        elif isinstance(case["output"], dict) and "$check" in case["output"]:
            answer, several = labelled(arrow, run_solution(folder, name, values, types)), True
        else:
            answer = labelled(arrow, case["output"])
        if mode == "k_prefix":
            answer = f"→ {len(case['output'])}, {names[judge['arg']]} bắt đầu bằng {dump(case['output'])}"
        any_answer = any_answer or several
        joined = ", ".join(shown)
        return (joined if len(joined) <= 70 and "\n" not in joined else "\n".join(shown)) + "\n" + answer

    if types.get("input") == "Rand7":
        return lines + ["```text", f"rand10()\n→ {dump(tests['cases'][0]['output'])}", "```", ""], [NOTES["Rand7"]]
    short, fallback = [], None
    beyond = BEYOND_LIMITS.get(int(os.path.basename(folder).split("-")[0]), [])
    for number, case in enumerate(tests["cases"], 1):
        if number in beyond:
            continue
        if len(json.dumps(case)) > 4 * MAX_CHARS and (short or fallback):
            continue
        before = any_answer
        text = example(case)
        if len(re.sub(r"\s+", " ", text)) <= MAX_CHARS:
            short.append(text)
        else:
            any_answer = before
            if fallback is None or len(text) < len(fallback):
                fallback = text
        if len(short) == MAX_EXAMPLES:
            break
    lines += ["```text", "\n\n".join(short or [fallback]), "```", ""]
    notes = [NOTES[t] for t in base_types(types)]
    if any_answer:
        notes.append("Có thể có nhiều đáp án đúng; ví dụ ghi một trong số đó.")
    if mode == "unordered":
        notes.append("Thứ tự các phần tử trong kết quả không quan trọng.")
    elif mode == "unordered_nested":
        notes.append("Thứ tự các nhóm và thứ tự bên trong mỗi nhóm không quan trọng.")
    elif mode == "float":
        notes.append("Kết quả là số thực, được phép sai số rất nhỏ.")
    elif mode == "inplace":
        notes.append("Hàm sửa dữ liệu tại chỗ; ví dụ ghi trạng thái sau khi gọi hàm.")
    elif mode == "k_prefix":
        notes.append("Hàm sửa mảng tại chỗ và trả về `k`; chỉ `k` phần tử đầu được xét"
                     + (", theo thứ tự bất kỳ." if judge.get("sorted") else "."))
    return lines, notes


def design_section(folder, tests, tree):
    types = tests.get("types") or {}
    name = tests["cases"][0]["ops"][0]
    methods = [n for n in find_class(tree, name).body if isinstance(n, ast.FunctionDef)]
    init = next((m for m in methods if m.name == "__init__"), None)
    api = [signature(init, name) if init else f"{name}()"]
    api += [signature(m) for m in methods if not m.name.startswith("_")]
    plain = [c for c in tests["cases"]
             if "$seq" not in c["ops"] and not any(a and a[0] == "$seq" for a in c["args"])]
    if not plain:
        raise ValueError(f"{folder}: no plain example")
    case = next((c for c in plain if len(c["ops"]) >= 4), None) or max(plain, key=lambda c: len(c["ops"]))
    calls = []
    for op, args, out in list(zip(case["ops"], case["args"], case["output"]))[:MAX_CALLS]:
        if op == "$sample":  # many calls of one method, judged by how often each answer comes
            op, args = args[0], args[2:]
        shown = [f"kết quả của {case['ops'][a['$ret']]}" if isinstance(a, dict) and "$ret" in a else dump(a) for a in args]
        call = f"{op}({', '.join(shown)})" if op != "$drain" else "gọi next() cho tới khi hasNext() là false"
        calls.append(call if out is None else f"{call} → {dump(out)}")
    if len(case["ops"]) > MAX_CALLS:
        calls.append("...")
    lines = ["**Lớp cần viết:**", "", "```text", "\n".join(api), "```", "",
             "Ví dụ, các lệnh được gọi lần lượt:", "", "```text", "\n".join(calls), "```", ""]
    notes = [NOTES[t] for t in base_types(types)]
    if (tests.get("judge") or {}).get("mode") == "unordered":
        notes.append("Thứ tự các phần tử trong một kết quả không quan trọng.")
    return lines, notes


def section(folder):
    """Markdown lines for the problem in this folder."""
    with open(os.path.join(folder, "tests.json"), encoding="utf-8") as f:
        tests = json.load(f)
    with open(os.path.join(folder, "solution.py"), encoding="utf-8") as f:
        tree = ast.parse(f.read())
    lines, notes = (design_section if tests.get("design") else function_section)(folder, tests, tree)
    return "\n".join([HEADING, ""] + lines + [f"- {n}" for n in notes]).rstrip()


def add_section(body, folder):
    """The page with the section put right after "Bài toán hỏi gì"."""
    found = re.search(r"^### (Giải thích ví dụ|Cách nghĩ)$", body, re.M)
    if not found:
        raise SystemExit(f"{folder}: the book page has no '### Giải thích ví dụ' or '### Cách nghĩ' heading")
    return body[:found.start()] + section(folder) + "\n\n" + body[found.start():]
