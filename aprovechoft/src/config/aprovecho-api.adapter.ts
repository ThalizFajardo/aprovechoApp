import { AxiosAdapter } from "./http/axios.adapter";

export const aprovechoApiFetcher = new AxiosAdapter({
    baseURL : import.meta.env.VITE_APROVECHO_API_URL as string
})