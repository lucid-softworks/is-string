# `@lucid-softworks/is-string`

Check for primitive strings and narrow unknown values to `string`. Boxed
`String` objects are intentionally rejected.

```ts
import { isString } from "@lucid-softworks/is-string";

const value: unknown = "hello";
if (isString(value)) {
  value.toUpperCase();
}
```
