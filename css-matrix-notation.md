# CSS Matrix Notation

A notation for writing CSS declarations as matrices. It follows the same idea I used for HTML, where the document tree became an adjacency matrix: turn page structure into numbers that can be used in machine learning experiments.

**Status:** exploration. The notation is worked out by hand on small examples, and a Python program produced the matrix in the last example. I am still checking more properties on real theme CSS (the Bingo theme).

## The idea

A CSS value usually has up to three kinds of part:

| Part | Examples |
|---|---|
| Number | `2`, `12`, `0.5` |
| Unit | `px`, `s` |
| Keyword or colour | `solid`, `center`, `red` |

Each property becomes one **row**. Each part of its value goes into a fixed **column**. A column the property does not use is filled with `0`.

## First attempt: one matrix per part

My first version used a separate matrix for each part of `border: 2px solid red`:

```
value matrix   [[2, 0,  0,     0]]
unit matrix    [[0, px, 0,     0]]
keyword matrix [[0, 0,  solid, 0]]
colour matrix  [[0, 0,  0,     red]]
```

This works for one property, but it gets awkward as soon as a value has several parts, so I moved to one row per property.

## Fixed columns

Single values:

```
font-size: 12px   ->   [[12, px]]
```

Four-value shorthand, written top, right, bottom, left, takes four number and unit pairs:

```
margin: 1px 2px 3px 4px   ->   [[1, px, 2, px, 3, px, 4, px]]
```

`border`, `padding`, `border-radius`, `width` and `height` follow the same pattern, so the first number and unit pair lines up across these properties.

## Worked example

```css
div {
    width: 2px;
    margin: 1px 2px 3px 4px;
    border: 2px solid red;
}
```

| Property | c1 | c2 | c3 | c4 | c5 | c6 | c7 | c8 | c9 | c10 | c11 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| width | 2 | px | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| margin | 1 | px | 2 | px | 3 | px | 4 | px | 0 | 0 | 0 |
| border | 2 | px | 0 | 0 | 0 | 0 | 0 | 0 | solid | red | 0 |

Column meaning in this example:

- **c1 to c8:** up to four number and unit pairs (top, right, bottom, left)
- **c9:** keyword, such as `solid`
- **c10:** colour
- **c11:** `!important` flag (`0` means not set)

## Two ways to read the matrix

The same data can be read by row or by column. The example above has **3 rows and 11 columns**: three properties, each described by 11 values. Turning the matrix on its side gives **11 rows and 3 columns**. Which one is better depends on how the data will be used.

## Keyword properties

Properties whose values are mostly keywords use the keyword column. This matrix was produced by my Python program for:

```css
div {
    display: none;
    opacity: 1;
    visibility: visible;
    text-align: center;
    transition: 0s;
}
```

| Property | c1 | c2 | c3 | c4 | c5 | c6 | c7 | c8 | c9 | c10 | c11 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| display | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | none | 0 | 0 |
| opacity | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| visibility | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | visible | 0 | 0 |
| text-align | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | center | 0 | 0 |
| transition | 0 | s | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

## Open questions

- **CSS variables.** Values like `var(--h3-font-size)` need the variable resolved before they can be placed in a row.
- **Text in the cells.** Cells hold both numbers and words. Before feeding this to a model, the words need numeric codes, for example one-hot encoding.
- **CSS tree.** The CSS syntax tree is also a tree of children, so I want to try converting it to an adjacency matrix, the same way I did for HTML.
- **More properties.** I need to test many more properties on real theme CSS.
