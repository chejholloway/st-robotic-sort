# Robotic Package Sorter

Sorts packages into `STANDARD`, `SPECIAL`, or `REJECTED` based on volume, dimensions, and mass.

## Rules

| Condition | Classification |
|-----------|---------------|
| Not bulky, not heavy | `STANDARD` |
| Bulky or heavy (not both) | `SPECIAL` |
| Bulky **and** heavy | `REJECTED` |

**Bulky** = volume ≥ 1,000,000 cm³ OR any single dimension ≥ 150 cm  
**Heavy** = mass ≥ 20 kg

## Usage

```ts
import { sort } from "./src/sort";

sort(10, 10, 10, 5);      // "STANDARD"
sort(100, 100, 100, 5);   // "SPECIAL"  — bulky by volume
sort(150, 1, 1, 5);       // "SPECIAL"  — bulky by dimension
sort(10, 10, 10, 20);     // "SPECIAL"  — heavy
sort(100, 100, 100, 20);  // "REJECTED" — both
```

## Run tests

```bash
npm install
npm test
```
