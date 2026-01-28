// import React, { createContext, useState, useEffect, ReactNode } from "react";
// import { useNavigate } from "react-router-dom";

// interface AuthContextType {
//   user: { email: string } | null;
//   login: (userData: { email: string }) => void;
//   logout: () => void;
// }


// export const AuthContext = createContext<AuthContextType | null>(null);

// export const AuthProvider = ({ children }: { children: ReactNode }) => {
//   const [user, setUser] = useState<{ email: string } | null>(null);
//   const navigate = useNavigate();

//   useEffect(() => {
//     try {
//       const storedUser = localStorage.getItem("adminUser");
//       if (storedUser) {
//         console.log("Restoring user from localStorage:", storedUser);
//         setUser(JSON.parse(storedUser));
//       }
//     } catch (error) {
//       console.error("Error parsing adminUser from localStorage:", error);
//       localStorage.removeItem("adminUser"); // Clear invalid data
//     }
//   }, []);

//   const login = (userData: { email: string }) => {
//     try {
//       console.log("Logging in user:", userData);
//       localStorage.setItem("adminUser", JSON.stringify(userData));
//       setUser(userData);
//       console.log("Navigating to dashboard");
//       navigate("/");
//     } catch (error) {
//       console.error("Error in login:", error);
//     }
//   };

//   const logout = () => {
//     try {
//       console.log("Logging out user");
//       localStorage.removeItem("adminUser");
//       setUser(null);
//       navigate("/login");
//     } catch (error) {
//       console.error("Error in logout:", error);
//     }
//   };

//   return (
//     <AuthContext.Provider value={{ user, login, logout }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };




// import React, { createContext, useState, useEffect, ReactNode } from "react";
// import { useNavigate } from "react-router-dom";

// interface AuthContextType {
//   user: { email: string } | null;
//   login: (userData: { email: string; password: string }) => void;  // Modify to include password
//   logout: () => void;
// }

// export const AuthContext = createContext<AuthContextType | null>(null);

// export const AuthProvider = ({ children }: { children: ReactNode }) => {
//   const [user, setUser] = useState<{ email: string } | null>(null);
//   const navigate = useNavigate();

//   // Hardcoded credentials for demo purposes
//   const hardcodedEmail = "admin@example.com";
//   const hardcodedPassword = "password123";

//   useEffect(() => {
//     try {
//       const storedUser = localStorage.getItem("adminUser");
//       if (storedUser) {
//         console.log("Restoring user from localStorage:", storedUser);
//         setUser(JSON.parse(storedUser));
//       }
//     } catch (error) {
//       console.error("Error parsing adminUser from localStorage:", error);
//       localStorage.removeItem("adminUser"); // Clear invalid data
//     }
//   }, []);

//   // Login function now includes email and password validation
//   const login = (userData: { email: string; password: string }) => {
//     try {
//       console.log("Attempting login with:", userData);

//       // Check if the provided credentials match the hardcoded values
//       if (userData.email === hardcodedEmail && userData.password === hardcodedPassword) {
//         console.log("Login successful!");
//         localStorage.setItem("adminUser", JSON.stringify({ email: userData.email }));
//         setUser({ email: userData.email });
//         navigate("/");  // Redirect to dashboard after successful login
//       } else {
//         console.error("Invalid email or password");
//         alert("Invalid email or password!"); // Optionally show an error message
//       }
//     } catch (error) {
//       console.error("Error in login:", error);
//     }
//   };

//   const logout = () => {
//     try {
//       console.log("Logging out user");
//       localStorage.removeItem("adminUser");
//       setUser(null);
//       navigate("/login");
//     } catch (error) {
//       console.error("Error in logout:", error);
//     }
//   };

//   return (
//     <AuthContext.Provider value={{ user, login, logout }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };




import React, { createContext, useState, useEffect, ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';

interface Admin {
  id: number;
  email: string;
  role: string;
}

interface AuthContextType {
  user: Admin | null;
  login: (data: { email: string; password: string }) => Promise<void>;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<Admin | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem('adminUser');
      const storedToken = localStorage.getItem('adminToken');
      if (storedUser && storedToken) {
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error('Error parsing adminUser from localStorage:', error);
      localStorage.removeItem('adminUser');
      localStorage.removeItem('adminToken');
    }
  }, []);

  const login = async (data: { email: string; password: string }) => {
    try {
      // The actual API call is handled by the Login component's mutation
      // Here, we just update the context with the response data
      const { admin, token } = data as any; // Type assertion; we'll set this in Login
      localStorage.setItem('adminUser', JSON.stringify(admin));
      localStorage.setItem('adminToken', token);
      setUser(admin);
      navigate('/');
    } catch (error) {
      console.error('Error in login:', error);
      throw error;
    }
  };

  const logout = () => {
    try {
      localStorage.removeItem('adminUser');
      localStorage.removeItem('adminToken');
      setUser(null);
      navigate('/login');
    } catch (error) {
      console.error('Error in logout:', error);
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};