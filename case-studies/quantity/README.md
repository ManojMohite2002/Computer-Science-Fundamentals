[Home](../../README.md) / Manual testing

# QTY-01 · Valid maximum rejected

| Field | Observation |
| --- | --- |
| Requirement | Accept whole quantities from 1 through 10 inclusive |
| Environment | Local boundary lab, Original mode |
| Steps | Enter 10 and press Check |
| Expected | Accept |
| Observed | Reject |
| Impact | A customer cannot submit the largest permitted order |
| Cause | The upper comparison uses less than instead of less than or equal |
| Retest | Switch to Fixed and check 10 again |
| Regression | Repeat the [test matrix](test-cases.csv) including the fractional quantity |

**Review question** · Why keep the original mode? It provides a stable reproduction of the failure for practice without changing source code. Use the [blank report](../../templates/defect.md) for another case.
