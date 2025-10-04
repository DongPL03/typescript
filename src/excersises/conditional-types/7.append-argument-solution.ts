type AppendArgument<F extends (...args: any) => any, D> = F extends (
  ...args: infer A
) => infer R
  ? (x: D, ...args: A) => R
  : never;
type SomeF = (a: number, b: string) => number;
type FinalF = AppendArgument<SomeF, boolean>;
// FinalF is (x: boolean, a: number, b: string) => boolean
