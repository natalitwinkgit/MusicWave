const ITUNES_BASE_URL = "https://itunes.apple.com/";

type SearchParamValue = string | number | boolean | null | undefined;

interface ITunesResponse<T> {
  resultCount: number;
  results: T[];
}

interface ITunesRequestOptions {
  searchParams?: Record<string, SearchParamValue>;
  cache?: RequestCache;
  revalidate?: number;
}

export async function itunesFetchResults<T>(
  path: string,
  options: ITunesRequestOptions = {},
): Promise<T[]> {
  const url = new URL(path.replace(/^\//, ""), ITUNES_BASE_URL);

  Object.entries(options.searchParams ?? {}).forEach(([key, value]) => {
    if (value !== null && value !== undefined && value !== "") {
      url.searchParams.set(key, String(value));
    }
  });

  const cacheOption = options.cache ?? "force-cache";
  const response = await fetch(url.toString(), {
    headers: {
      Accept: "application/json",
    },
    cache: cacheOption,
    next:
      cacheOption === "no-store"
        ? undefined
        : { revalidate: options.revalidate ?? 3600 },
  });

  if (!response.ok) {
    throw new Error(`iTunes request failed with status ${response.status}`);
  }

  const payload = (await response.json()) as ITunesResponse<T>;
  return Array.isArray(payload.results) ? payload.results : [];
}
