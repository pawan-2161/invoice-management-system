import api from "./api";

export const loginUser = async (data) => {

    const payload = {
        login: data.email,
        password: data.password,
    };

    const response = await api.post(
        "accounts/login/",
        payload
    );

    return response.data;
};

export const getProfile = async () => {
    const response = await api.get(
        "accounts/profile/"
    );

    return response.data;
};