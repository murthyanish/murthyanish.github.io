---
title: "Post title"
description: "Optional. One line for search engines and link previews."
---

{% comment %}
  REFERENCE ONLY. Files in _drafts/ are never published.

  To write a post, create _posts/YYYY-MM-DD-short-title.md and start it with the
  block between the --- lines above. The short title becomes the address:
  _posts/2027-01-05-short-title.md  ->  /blog/short-title/
  A post dated in the future stays hidden until the site is next built after that date.
{% endcomment %}

## Section heading

### Smaller heading

A blank line starts a new paragraph. **Bold**, *italic*, ~~struck out~~, `inline code`.

[Link text](https://example.com) and a link to another page on this site: [engines](/#engines).

- Bullet
- Bullet
  - Nested bullet

1. Numbered
2. Numbered

> Quotation

Put images in `assets/blog/`. The text in brackets describes the image for screen readers.

![Description of the image](/assets/blog/example.jpg)

HTML works too, for example a video:

<video src="/assets/blog/example.mp4" controls></video>

Name the language after the backticks to color the code (`cpp`, `glsl`, `hlsl`, `python`):

```cpp
// Comment
int answer = 42;
```

Jekyll treats double curly braces as its own commands. Wrap any code that contains them
in raw tags, or they will vanish from the page:

{% raw %}
```cpp
float m[2][2] = {{1, 0}, {0, 1}};
```
{% endraw %}

| Column | Column |
|--------|--------|
| Cell   | Cell   |

A sentence with a footnote.[^1]

[^1]: The footnote text.

---

The three dashes above draw a horizontal line.
