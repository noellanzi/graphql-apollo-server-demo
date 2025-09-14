const userList = [
  {
    id: 1,
    name: "Noel",
    age: 34,
    gender: "Male",
    nationality: "Philippines",
    friends: [
      {
        id: 2,
        name: "Mikhail",
        age: 28,
        gender: "Male",
        nationality: "Russia",
      },
      {
        id: 5,
        name: "Ashlyn",
        age: 38,
        gender: "Female",
        nationality: "Australia",
      },
    ],
  },
  {
    id: 2,
    name: "Mikhail",
    age: 28,
    gender: "Male",
    nationality: "Russia",
    friends: [
      {
        id: 1,
        name: "Noel",
        age: 34,
        gender: "Male",
        nationality: "Philippines",
      },
      {
        id: 4,
        name: "Estaban",
        age: 41,
        gender: "Male",
        nationality: "Spain",
      },
    ],
  },
  {
    id: 3,
    name: "Jessica",
    age: 23,
    gender: "Female",
    nationality: "Canada",
    friends: [
      {
        id: 5,
        name: "Ashlyn",
        age: 38,
        gender: "Female",
        nationality: "Australia",
      },
    ],
  },
  {
    id: 4,
    name: "Estaban",
    age: 41,
    gender: "Male",
    nationality: "Spain",
    friends: [
      {
        id: 1,
        name: "Noel",
        age: 34,
        gender: "Male",
        nationality: "Philippines",
      },
      {
        id: 2,
        name: "Mikhail",
        age: 28,
        gender: "Male",
        nationality: "Russia",
      },
    ],
  },
  {
    id: 5,
    name: "Ashlyn",
    age: 38,
    gender: "Female",
    nationality: "Australia",
    friends: [
      {
        id: 3,
        name: "Jessica",
        age: 23,
        gender: "Female",
        nationality: "Canada",
      },
    ],
  },
];

module.exports = { userList };
