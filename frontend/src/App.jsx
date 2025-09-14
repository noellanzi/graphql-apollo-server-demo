import { ApolloClient, ApolloProvider, InMemoryCache } from "@apollo/client";

import DisplayData from "./components/DisplayData";

import "./App.css";

const App = () => {
  const client = new ApolloClient({
    cache: new InMemoryCache(),
    uri: "http://localhost:4000/graphql",
  });

  return (
    <ApolloProvider client={client}>
      <div className="app">
        <h1>GraphQL Apollo Server</h1>
        <DisplayData />
      </div>
    </ApolloProvider>
  );
};

export default App;
