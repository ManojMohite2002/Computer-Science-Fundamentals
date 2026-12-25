[Home](../README.md)

# Run the lab notebook

Open the extracted index.html directly in a browser, or run `npm start` with Node.js 22 from the repository root and open [localhost:4173](http://127.0.0.1:4173/).

### Scheduling

Enter 8, 4, 2. Select each policy and press Schedule. Read the interval labels in milliseconds. With all arrivals at zero the start time equals the wait. The first policy averages 6.67 ms and the second averages 2.67 ms. Both finish at 14 ms. The boxes illustrate execution order and wrap on narrow screens.

### Binary search

Try 112, 108 and 124. The first matches immediately, the second takes three probes, and the third is absent. Compare the colored cells with the ordered trace.

### Boundary testing

Run the [test matrix](../case-studies/quantity/test-cases.csv) against both versions. FAIL means the observed decision differs from the requirement. The original implementation intentionally fails at 10.

### Automated checks

Stop the local server first. To run [the suite](../tests/labs.spec.js), use Node.js 22 and npm from the repository root.

```sh
npm ci
npx playwright install chromium
npm test
```
