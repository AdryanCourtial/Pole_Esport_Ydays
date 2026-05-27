import axiosClient from "../config/axios"
import { UserInfo } from "../interfaces/users"

const getUserInfo = async (): Promise<UserInfo> => {
    try {
        const response = await axiosClient.get("/user/info")

        if (response.status === 200) return response.data

        throw new Error("Une Erreur est survenue lors de la récupération de l'utilisateur" + response.statusText)
    } catch (error) {
        throw new Error(error as string)
    }
}

const FetchUser = {
    getUserInfo
}

export {
    FetchUser
}