type DecrementDepth<N extends number> =
  N extends 0 ? never :
  N extends 1 ? 0 :
  N extends 2 ? 1 :
  N extends 3 ? 2 :
  N extends 4 ? 3 :
  N extends 5 ? 4 :
  N extends 6 ? 5 :
  N extends 7 ? 6 :
  N extends 8 ? 7 : never

type DotPaths<
  T,
  Prefix extends string = "",
  Depth extends number = 8
> = [Depth] extends [never]
  ? never
  : {
      [K in keyof T & string]:
        T[K] extends object
          ? `${Prefix}${K}` | DotPaths<T[K], `${Prefix}${K}.`, DecrementDepth<Depth>>
          : `${Prefix}${K}`
    }[keyof T & string]

type PathValue<
  T,
  TPath extends string
> = TPath extends `${infer Key}.${infer Rest}`
  ? Key extends keyof T
    ? PathValue<T[Key], Rest>
    : never
  : TPath extends keyof T
    ? T[TPath]
    : never

export function getValueByKey<
  TObj,
  TPath extends DotPaths<TObj>
>(
  obj: TObj,
  path: TPath
): PathValue<TObj, TPath> {
  const keys = path.split(".") as string[]
  let current: unknown = obj

  for (const key of keys) {
    if (current == null || !(key in (current as object))) {
      return undefined as PathValue<TObj, TPath>
    }
    current = (current as Record<string, unknown>)[key]
  }

  return current as PathValue<TObj, TPath>
}

export function setValueByKey<
  TObj,
  TPath extends DotPaths<TObj>
>(
  obj: TObj,
  path: TPath,
  value: PathValue<TObj, TPath>
): void {
  const keys = path.split(".") as string[]
  let current: unknown = obj

  for (let i = 0; i < keys.length - 1; i++) {
    const key = keys[i]
    const currObj = current as Record<string, unknown>
    if (!(key in currObj) || typeof currObj[key] !== "object") {
      currObj[key] = {}
    }
    current = currObj[key]
  }

  (current as Record<string, unknown>)[keys[keys.length - 1]] = value
}