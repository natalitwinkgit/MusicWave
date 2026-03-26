import {
  AUDIUS_APP_NAME,
  DEFAULT_REVALIDATE_SECONDS,
} from "@/lib/constants";

const AUDIUS_BASE_URL = "https://api.audius.co/v1/";
const AUDIUS_API_KEY =
  process.env.AUDIUS_API_KEY ?? process.env.NEXT_PUBLIC_AUDIUS_API_KEY;

type SearchParamValue = string | number | boolean | null | undefined;

interface AudiusResponse<T> {
  data: T;
}

interface AudiusRequestOptions {
  searchParams?: Record<string, SearchParamValue>;
  revalidate?: number;
  cache?: RequestCache;
}

export async function audiusFetch<T>(
  path: string,
  options: AudiusRequestOptions = {},
): Promise<T> {
  const cacheOption = options.cache ?? "force-cache";
  const requestUrl = buildAudiusUrl(path, options.searchParams);
  const response = await fetch(requestUrl, {
    headers: {
      Accept: "application/json",
    },
    cache: cacheOption,
    next:
      cacheOption === "no-store"
        ? undefined
        : { revalidate: options.revalidate ?? DEFAULT_REVALIDATE_SECONDS },
  });

  if (!response.ok) {
    throw new Error(
      `Audius request failed with status ${response.status} for ${path}`,
    );
  }

  const payload = (await response.json()) as AudiusResponse<T>;

  return payload.data;
}

export function buildTrackStreamUrl(trackId: string) {
  return buildAudiusUrl(`tracks/${trackId}/stream`);
}

function buildAudiusUrl(
  path: string,
  searchParams: Record<string, SearchParamValue> = {},
) {
  const url = new URL(path.replace(/^\//, ""), AUDIUS_BASE_URL);

  url.searchParams.set("app_name", AUDIUS_APP_NAME);

  if (AUDIUS_API_KEY) {
    url.searchParams.set("api_key", AUDIUS_API_KEY);
  }

  Object.entries(searchParams).forEach(([key, value]) => {
    if (value !== null && value !== undefined && value !== "") {
      url.searchParams.set(key, String(value));
    }
  });

  return url.toString();
}
