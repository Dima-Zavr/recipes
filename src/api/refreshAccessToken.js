import { getCookie, setCookie } from "../helpers/cookie";

import { BASE_URL } from "./api";

export async function refreshAccessToken() {
    try {
        // Получаем refresh token из cookies
        const refresh_token = getCookie("refresh_token");

        if (!refresh_token) {
            localStorage.removeItem("access_token");
            throw new Error("Refresh token отсутствует");
        }

        // Отправляем запрос на обновление токенов
        const response = await fetch(BASE_URL + "/auth/update_token/", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ refresh_token })
        });

        const data = await response.json();

        if (!data.access_token) {
            throw new Error("Не удалось обновить access token");
        }

        // Сохраняем новый access token и refresh token
        localStorage.setItem("access_token", data.access_token);
        setCookie("refresh_token", data.refresh_token, 14);

        // Возвращаем новый access token
        return data.access_token;
    } catch (error) {
        console.error("Ошибка при обновлении токена: ", error);
        throw error;
    }
}
