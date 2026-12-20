class Solution:
    ENTITIES = {
        "&quot;": '"',
        "&apos;": "'",
        "&amp;": "&",
        "&gt;": ">",
        "&lt;": "<",
        "&frasl;": "/",
    }

    def entityParser(self, text: str) -> str:
        out = []
        i, n = 0, len(text)
        while i < n:
            if text[i] == "&":
                for entity, char in self.ENTITIES.items():
                    if text.startswith(entity, i):
                        out.append(char)
                        i += len(entity)
                        break
                else:
                    out.append("&")
                    i += 1
            else:
                out.append(text[i])
                i += 1
        return "".join(out)
