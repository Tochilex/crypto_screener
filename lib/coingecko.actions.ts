'use server';

import qs from "query-string";

const BASE_URL = process.env.COINGECKO_BASE_URL;
const API_KEY = process.env.COINGECKO_API_KEY;

if (!BASE_URL) throw new Error('Could not get baseurl');
if (!API_KEY) throw new Error('Could not get api key');


export async function fetcher<T>(
    endpoint: string,
    params?: QueryParams,
    revalidate: number = 86400,
): Promise<T> {
    const url = qs.stringifyUrl(
    {
        url: `${BASE_URL}/${endpoint}`,
        query: params,
    }, 
    { skipEmptyString: true, skipNull: true },
);

    const response = await fetch(url, {
        method: 'GET',
        headers: API_KEY ? {
            "x-cg-pro-api-key": API_KEY,
        } : {},
        next: { revalidate }
    });

    if (!response.ok) {
        const errorBody: CoinGeckoErrorBody = await response.json()
           .catch(() => ({}));

        const errorMessage = typeof errorBody.error === 'string' ? errorBody.error : JSON.stringify(errorBody);
        throw new Error(`API Error: ${response.status}:${errorMessage || response.statusText}`);
    }

    return response.json();
}