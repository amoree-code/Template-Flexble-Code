import axios from "axios";

export function useAxios() {
  const instance = axios.create({
    baseURL: "https://api.example.com",
    headers: {
      authorization: "Bearer " + localStorage.getItem("token") || "",
    },

    validateStatus: function (status: number) {
      return (
        (status >= 200 && status < 300) ||
        status === 400 ||
        status === 404 ||
        status === 403 ||
        status === 401 ||
        status === 500
      );
    },
  });
  return instance;
}
