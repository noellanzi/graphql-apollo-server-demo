const lodash = require("lodash");

const { userList } = require("../data/users");
const { movieList } = require("../data/movies");

const resolvers = {
  Query: {
    // get all User types
    users: () => {
      return userList;
    },

    // get a specific User type
    user: (_, args) => {
      const id = args.id;
      const user = lodash.find(userList, { id: Number(id) });
      return user;
    },

    // get all Movie types
    movies: () => {
      return movieList;
    },

    // get a specific Movie type
    movie: (_, args) => {
      const name = args.name;
      const movie = lodash.find(movieList, { name });
      return movie;
    },
  },

  User: {
    favoriteMovies: () => {
      return lodash.filter(
        movieList,
        (movie) => movie.year >= 2000 && movie.year <= 2010
      );
    },
  },

  Mutation: {
    // creating a User type
    createUser: (_, args) => {
      const user = args.input;
      const lastUserId = userList.at(-1).id;
      user.id = lastUserId + 1;
      userList.push(user);
      return user;
    },

    // updating a User type
    updateUserName: (_, args) => {
      const { id, newName } = args.input;

      let updatedUser;
      userList.forEach((user) => {
        if (user.id === Number(id)) {
          user.name = newName;
          updatedUser = user;
        }
      });

      return updatedUser;
    },

    // deleting a User type
    deleteUser: (_, args) => {
      const id = args.id;
      lodash.remove(userList, (user) => user.id === Number(id));
      return null;
    },
  },
};

module.exports = { resolvers };
