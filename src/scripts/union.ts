{
  const information: (string | number | boolean)[] = [
    "badminton",
    "soccer",
    "basketball",
    "tennis",
    100,
    false,
  ];
  const students: {
    name?: string;
    age?: number;
    score?: number | string;
    extra?: {
      name: string;
    } & {
      school: string;
    };
  }[] = [
    {
      name: "anh tuan",
      age: 18,
      score: "100",
      extra: {
        school: "caothang",
        name: "dongpl",
      },
    },
  ];
}
