# PRAYA shoe-size lookup · מחשבון מידות מתועד

A small, reproducible reference implementation of the centimetre lookup used by [PRAYA FIT](https://www.praya.co.il/madad). It uses the **Melissa Europe Adult** table checked on 9 September 2026. It does not calculate a universal Brazilian shoe size.

**For readers:** [Hebrew size guide](https://www.praya.co.il/madrich/midot-brazilaiot) · [Kids/Baby guide](https://www.praya.co.il/madrich/midot-yeladim-madrich) · [All PRAYA guides](https://www.praya.co.il/madrich).

## למה הכלי קיים

הכלי מאפשר לבדוק איך מדידה בסנטימטרים משויכת לשורה בטבלת היצרן, ולשחזר את התוצאה בלי חשבון, התקנה של חבילות או מסירת מידע אישי. כשמדידה נמצאת בין שתי שורות, מוצגות שתיהן. אין המלצה אוטומטית לעלות או לרדת מידה.

## Run locally

Requires Node.js20 or newer; no dependencies, network requests or analytics.

```sh
node --test sizing.test.mjs
node --input-type=module -e 'import {parseFootLength,recommend} from "./sizing.mjs"; console.log(recommend(parseFootLength("24,5")))'
```

## Expected behavior

| Input | Result |
|---|---|
| `24.5` or `24,5` | EU39 / BR37, exact manufacturer row |
| `25` | Neighboring rows EU39 / EU40; no single fit recommendation |
| `24abc` | Invalid input |
| `21.9` or `29.1` | Outside the supported Adult table |

`parseFootLength` returns `null` for malformed input. `recommend` accepts a finite number and returns `null` outside22–29cm. Do not pass centimetres converted from a shoe's EU number; measure foot length first.

## Source, method and limitations

- Primary source: [Melissa Europe size guide](https://eu.shopmelissa.com/en-mt/pages/size-guide), Adult table. `adult-chart.json` records provenance, date and rows.
- No intermediate manufacturer rows are invented. Double-size labels remain intact.
- Kids and Baby tables are deliberately excluded from this calculator. Refer to the source and the separate Hebrew children's guide.
- The table is not a record of insole measurements by PRAYA. Length alone does not resolve width, straps, construction or individual fit. Consult the instructions for the exact model.
- Dates identify when the source was checked; they do not imply that the manufacturer endorsed or reviewed this implementation.

## Publisher and commercial relationship

Published by [PRAYA](https://www.praya.co.il), an independent Israeli fashion project preparing a footwear collection. PRAYA is not Melissa's official importer or representative. This repository is a publisher-owned reference asset, not independent editorial coverage or a product test.

## Rights and maintenance

This publication makes the implementation available for inspection and citation. No additional open-source or data-relicensing grant is made here. Manufacturer names and source materials remain subject to their respective rights. Do not interpret the data file as a PRAYA-owned CC-BY dataset.

Report a reproducible discrepancy through this repository's Issues, with a current manufacturer source and the input that produced it. Never post personal measurements associated with an identifiable person, contact details or account credentials. Canonical, maintained guidance remains on PRAYA.
