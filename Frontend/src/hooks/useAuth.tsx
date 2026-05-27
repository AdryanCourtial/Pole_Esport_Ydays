import React, { createContext, useContext, useEffect } from "react";
import { UserInfo } from "../interfaces/users";
import { FetchAuthentification } from "../api/authentification";

interface AuthContextType {
    auth: UserInfo | null;
    login: (userInfo: UserInfo) => void;
    logout: () => void;
    getInformationUser: () => void;
    loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {

    const [auth, setAuth] = React.useState<UserInfo | null>(null);
    const [loading, setLoading] = React.useState<boolean>(true);

    useEffect(() => {
        setLoading(true);
        FetchAuthentification.getInformationUser().then((userInfo) => {
            setAuth(userInfo);
            console.log("useAuthContext - userInfo:", userInfo);
        }).finally(() => {
            setLoading(false);
        });
    }, [])

    const login = () => {
        FetchAuthentification.getDiscordConnexion().then((userInfo) => {
            setAuth(userInfo);
        }).finally(() => {
            setLoading(false);
        });
    }

    const logout = () => {
        FetchAuthentification.logoutUser().then(() => {
            setAuth(null);
        }).finally(() => {
            setLoading(false);
        });
    }

    const getInformationUser = () => {
        return FetchAuthentification.getInformationUser().then((userInfo) => {
            setAuth(userInfo);
        }).finally(() => {  
            setLoading(false)
        });
    }

    return (
        <AuthContext.Provider value={{
            auth,
            login,
            logout,
            getInformationUser,
            loading
        }} >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}