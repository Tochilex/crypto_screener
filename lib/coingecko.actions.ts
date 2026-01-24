'use server';

import qs from "query-string";

const BASE_URL = process.env.COINGECKO_BASE_URL;
const API_KEY = process.env.COINGECKO_API_KEY;

if (!BASE_URL) throw new Error('Could not get baseurl');
if (!API_KEY) throw new Error('Could not get api key');


export async function fetcher<T>(
    endpoint: string,
    params?: QueryParams,
    revalidate: number = 3600,
): Promise<T> {
    const url = qs.stringifyUrl(
    {
        url: `${BASE_URL}/${endpoint}`,
        query: params,
    }, 
    { skipEmptyString: true, skipNull: true },
);

    console.log('Fetching URL:', url);

    const response = await fetch(url, {
        method: 'GET',
        headers: {
            "x-cg-pro-api-key": API_KEY,
            "Content-Type": "application/json",
        } as Record<string, string>,
        next: { revalidate }
    });

    console.log('Response status:', response.status);

    if (!response.ok) {
        const errorBody: CoinGeckoErrorBody = await response.json()
           .catch(() => ({}));

        console.error('Error body:', errorBody);
        throw new Error(`API Error: ${response.status}:${errorBody.error || response.statusText}`);
    }

    return response.json();
}