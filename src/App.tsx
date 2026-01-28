// import AppRoutes from "./routes/AppRoutes"; 
// import "./App.css";

// function App() {
//   return (
//     <AppRoutes />
//   );
// }

// export default App;




import { QueryClientProvider } from "@tanstack/react-query";
import queryClient from "./lib/queryClient";
import AppRoutes from "./routes/AppRoutes";

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AppRoutes />
  </QueryClientProvider>
);

export default App;
