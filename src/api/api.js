import { parseParams } from "./parseParams";
import { refreshAccessToken } from "./refreshAccessToken";

export const BASE_URL = "http://127.0.0.1:8000/api";

export const api = {
    get: async function (path, params = {}, token = null) {
        try {
            const newUrl = new URL(BASE_URL + path);
            const fullUrl = parseParams(newUrl, params);

            const response = await fetch(fullUrl, {
                method: "GET",
                headers: this.createHeader(token)
            });

            // Проверяем статус ответа
            if (response.status === 401) {
                // Обновляем access token
                const newAccessToken = await refreshAccessToken();

                // Повторяем запрос с новым access token
                const newResponse = await fetch(fullUrl, {
                    method: "GET",
                    headers: this.createHeader(newAccessToken)
                });

                return await newResponse.json();
            }

            return await response.json();
        } catch (error) {
            console.error("Fetch error: ", error);
            throw error;
        }
    },
    post: async function (path, element = {}, token = null) {
        try {
            const isFormData = element instanceof FormData;
            const response = await fetch(this.createUrl(path), {
                method: "POST",
                headers: this.createHeader(token, isFormData),
                body: isFormData ? element : JSON.stringify(element)
            });

            // Проверяем статус ответа
            if (response.status === 401) {
                // Обновляем access token
                const newAccessToken = await refreshAccessToken();

                // Повторяем запрос с новым access token
                const newResponse = await fetch(this.createUrl(path), {
                    method: "POST",
                    headers: this.createHeader(newAccessToken, isFormData),
                    body: isFormData ? element : JSON.stringify(element)
                });

                return await newResponse.json();
            }

            return await response.json();
        } catch (error) {
            console.error("Fetch error: ", error);
            throw error;
        }
    },
    put: async function (path, element = {}, token = null) {
        try {
            const isFormData = element instanceof FormData;
            const response = await fetch(this.createUrl(path), {
                method: "PUT",
                headers: this.createHeader(token, isFormData),
                body: isFormData ? element : JSON.stringify(element)
            });

            return await response.json();
        } catch (error) {
            console.error("Fetch error: ", error);
            throw error;
        }
    },
    patch: async function (path, element = {}, token = null) {
        try {
            const isFormData = element instanceof FormData;
            const response = await fetch(this.createUrl(path), {
                method: "PATCH",
                headers: this.createHeader(token, isFormData),
                body: isFormData ? element : JSON.stringify(element)
            });

            return await response.json();
        } catch (error) {
            console.error("Fetch error: ", error);
            throw error;
        }
    },
    delete: async function (path, params = {}, token = null) {
        try {
            const response = await fetch(this.createUrl(path, params), {
                method: "DELETE",
                headers: this.createHeader(token)
            });

            return await response.json();
        } catch (error) {
            console.error("Fetch error: ", error);
            throw error;
        }
    },
    createUrl: function (path, params) {
        const urlWithParams = new URL(BASE_URL + path);
        if (params) {
            Object.keys(params).forEach((key) =>
                urlWithParams.searchParams.append(key, params[key])
            );
        }
        return urlWithParams;
    },
    createHeader: function (token, isFormData = false) {
        const headers = {};
        if (!isFormData) {
            headers["Content-Type"] = "application/json";
        }
        if (token) {
            headers["Authorization"] = `Bearer ${token}`;
        }
        return headers;
    }
};
