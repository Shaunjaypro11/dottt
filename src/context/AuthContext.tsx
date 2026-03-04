import { createContext, useContext, useState } from "react"
import type { ReactNode } from "react"

interface AuthContextType {
  user: string | null
  login: (username: string, password: string) => boolean
  signup: (username: string, password: string) => boolean
  logout: () => void
}

const AuthContext = createContext<AuthContextType | null>(null)

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<string | null>(
    localStorage.getItem("loggedInUser")
  )

  const login = (username: string, password: string) => {
    const users = JSON.parse(localStorage.getItem("users") || "{}")

    if (users[username] && users[username] === password) {
      localStorage.setItem("loggedInUser", username)
      setUser(username)
      return true
    }
    return false
  }

  const signup = (username: string, password: string) => {
    const users = JSON.parse(localStorage.getItem("users") || "{}")

    if (users[username]) return false

    users[username] = password
    localStorage.setItem("users", JSON.stringify(users))
    return true
  }

  const logout = () => {
    localStorage.removeItem("loggedInUser")
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)!