import re

def remove_extra_spaces(text: str) -> str:
    if not text:
        return ""
    # Clean extra spaces per line, preserve newlines
    lines = text.split('\n')
    cleaned_lines = [re.sub(r' +', ' ', line).strip() for line in lines]
    return '\n'.join(cleaned_lines)
