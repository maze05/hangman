
import { AuthProvider, useAuth } from "./context/AuthContext";
import Login from "./components/Login";
import Hangman from "./Hangman";

function AppContent() {
  const { isLoggedIn } = useAuth();

  return isLoggedIn ? <Hangman /> : <Login />;
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
