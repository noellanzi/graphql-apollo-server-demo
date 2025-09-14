const { gql } = require("apollo-server");

const typeDefs = gql`
  type Query {
    user(id: ID!): User!
    users: [User!]!
    movie(name: String!): Movie!
    movies: [Movie!]!
  }

  type User {
    id: ID!
    name: String!
    age: Int!
    gender: String!
    nationality: Nationality!
    friends: [User]
    favoriteMovies: [Movie]
  }

  enum Nationality {
    Australia
    Canada
    Philippines
    Russia
    Spain
  }

  type Movie {
    id: ID!
    name: String!
    year: Int!
    genre: Genre!
    isInTheatres: Boolean!
  }

  enum Genre {
    Action
    Fantasy
    Horror
    Space
  }

  type Mutation {
    createUser(input: CreateUserInput!): User
    updateUserName(input: UpdateUserNameInput!): User
    deleteUser(id: ID!): User
  }

  input CreateUserInput {
    name: String!
    age: Int!
    gender: String!
    nationality: Nationality!
  }

  input UpdateUserNameInput {
    id: ID!
    newName: String!
  }
`;

module.exports = { typeDefs };
