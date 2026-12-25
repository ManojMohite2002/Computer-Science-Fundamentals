[Home](../../README.md) · [Study guide](../../GUIDE.md)

# ER models, keys and normalization

An order has many lines. Each line references a product and its parent order. A candidate key uniquely identifies a row. A primary key is the chosen candidate.

## Worked example

In a line keyed by order and line number, customer name depends on the order, and a current catalog description depends on product ID.

## Try it

Where should historical sale price live?

<details><summary>Solution and interview takeaway</summary>

On the order line. It records the agreed transaction price, which can differ from the current catalog.

</details>
