import API from "../../services/axios";

export const loginUser = async (data) => {
    const response = await API.post("/auth/login", data);

    return response.data;
}