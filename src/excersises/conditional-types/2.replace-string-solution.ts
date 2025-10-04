type ReplaceSpaceWithDash<T extends string> =
  T extends `${infer Word1} ${infer Word2}` ? `${Word1}-${Word2}` : never;
type Name = ReplaceSpaceWithDash<"Emmylou Harris">;
//   ^? "Emmylou-Harris"

type Replace<T extends string, R extends string, D extends string> =  T extends `${infer Word1}${R}${infer Word2}` ? `${Word1}${D}${Word2}` : never;
type DashName = Replace<"Matt Pocock", " ", "-">;
//   ^? "Matt-Pocock"

type StringReplace<T extends string, R extends string, D extends string> = T extends `${infer Word1}${R}${infer Word2}` ? `${Word1}${D}${StringReplace<Word2, R, D>}` : T;
type Result = StringReplace<"DongPL Fullstack Dev", " ", "-">;
//   ^? "DongPL-Fullstack-Dev"
