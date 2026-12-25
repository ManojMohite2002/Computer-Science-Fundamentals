[Home](../../README.md) · [Study guide](../../GUIDE.md)

# Paging, segmentation and virtual memory

Pages are fixed-size blocks mapped to frames. Segments represent logical regions with bounds. Virtual memory translates addresses and can bring absent pages into memory.

## Worked example

With 4096-byte pages, address 8200 has page number 2 and offset 8. With three frames FIFO evicts the oldest resident page.

## Try it

Can a page hit change the oldest entry in FIFO?

<details><summary>Solution and interview takeaway</summary>

No. LRU would instead refresh the recency on a hit.

</details>
