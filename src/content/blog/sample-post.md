---
title: 'Sample post: a scalar field on a circle'
description: 'A placeholder post that shows how math, code, tables and footnotes look on this site. Delete it once you have written your own.'
date: 2026-11-30
tags: ['sample', 'kaluza-klein']
draft: false
---

This is a **sample post**. It exists to show what the blog can typeset; delete
`src/content/blog/sample-post.md` when you have a real one. The physics below is the
standard textbook warm-up for Kaluza–Klein reduction.

## The setup

Take a free massless scalar $\phi$ in $D+1$ dimensions and make one direction a circle,
$y \sim y + 2\pi R$. Because $\phi$ is periodic in $y$ we can expand it in Fourier modes,

$$
\phi(x, y) = \sum_{n \in \mathbb{Z}} \phi_n(x)\, e^{i n y / R},
\qquad \phi_{-n} = \phi_n^{*}.
$$

Putting this into the wave equation $\Box_{D+1}\,\phi = 0$ gives one equation per mode:

$$
\left( \Box_D - \frac{n^2}{R^2} \right) \phi_n(x) = 0 .
$$

So a single massless field in $D+1$ dimensions looks, to a $D$-dimensional observer, like an
infinite tower of fields with masses

$$
m_n^2 = \frac{n^2}{R^2}, \qquad n = 0, \pm 1, \pm 2, \dots
$$

At energies $E \ll 1/R$ only the $n = 0$ mode can be excited, and the extra dimension is
invisible.[^1]

## What else you can write

### Aligned equations

$$
\begin{aligned}
S &= -\frac{1}{2} \int d^{D}x \, dy \; \partial_M \phi \, \partial^M \phi \\
  &= -\, 2\pi R \sum_{n \in \mathbb{Z}} \int d^{D}x \left( \tfrac{1}{2}\, \partial_\mu \phi_n^{*}\, \partial^\mu \phi_n
     + \tfrac{1}{2} \frac{n^2}{R^2}\, |\phi_n|^2 \right).
\end{aligned}
$$

### Code

```python
import numpy as np

def kk_masses(R: float, n_max: int = 5) -> np.ndarray:
    """Masses of the first few Kaluza-Klein modes on a circle of radius R."""
    n = np.arange(0, n_max + 1)
    return n / R

print(kk_masses(R=2.0))  # [0.  0.5 1.  1.5 2.  2.5]
```

Inline code looks like `np.arange(6) / R`.

### Tables

| Mode $n$ | Mass $m_n$ | Degeneracy |
| -------- | ---------- | ---------- |
| $0$      | $0$        | 1          |
| $1$      | $1/R$      | 2          |
| $2$      | $2/R$      | 2          |

### Quotes and lists

> A blockquote is set in the serif face, for a line worth pulling out.

- Lists work as you would expect,
- including nested math such as $e^{i n y / R}$,
- and [links](https://arxiv.org) pick up the accent colour.

[^1]: Footnotes are written with `[^1]` in the text and collected at the end of the post.
