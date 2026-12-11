import { apiUrl } from "@/lib/api/api-url";
import type {
  Product,
  ProductDetails,
  ProductImage,
  ProductsPageResponse,
  PublicProduct,
} from "@/lib/api/models";
import type { SiteLanguage } from "@/lib/i18n/languages";

export type { Product, ProductDetails, ProductImage };

const MAX_ROWS_PER_REQUEST = 200;
const MAX_PRODUCTS_PER_IMAGE_REQUEST = 100;

export const getProducts = async (language: SiteLanguage): Promise<Product[]> => {
  const products: Product[] = [];
  let totalRecords: number;

  do {
    const response = await fetch(
      apiUrl(
        `/api/products?first=${products.length}&rows=${MAX_ROWS_PER_REQUEST}&language=${language}`,
      ),
    );
    if (!response.ok) {
      throw new Error(`Failed to fetch products: ${response.status}`);
    }
    const page: ProductsPageResponse = await response.json();
    products.push(...page.items);
    totalRecords = page.totalRecords;
    if (page.items.length === 0) break;
  } while (products.length < totalRecords);

  return products;
};

export const getProductCoverUrls = async (
  productIds: string[],
): Promise<Map<string, string>> => {
  const coverUrls = new Map<string, string>();

  for (let start = 0; start < productIds.length; start += MAX_PRODUCTS_PER_IMAGE_REQUEST) {
    const query = new URLSearchParams({ entityType: "Product" });
    for (const id of productIds.slice(start, start + MAX_PRODUCTS_PER_IMAGE_REQUEST)) {
      query.append("entityIds", id);
    }
    const response = await fetch(apiUrl(`/api/images?${query}`));
    if (!response.ok) {
      throw new Error(`Failed to fetch product images: ${response.status}`);
    }
    const images: ProductImage[] = await response.json();
    for (const image of images) {
      if (!coverUrls.has(image.entityId)) {
        coverUrls.set(image.entityId, image.url);
      }
    }
  }

  return coverUrls;
};

export const getProduct = async (
  id: string,
  language: SiteLanguage,
): Promise<ProductDetails | undefined> => {
  const response = await fetch(
    apiUrl(`/api/products/${encodeURIComponent(id)}?language=${language}`),
  );
  const isMissingOrInvalidId =
    response.status === 404 || response.status === 400;
  if (isMissingOrInvalidId) return undefined;
  if (!response.ok) {
    throw new Error(`Failed to fetch product ${id}: ${response.status}`);
  }
  const { product, ...plan }: PublicProduct = await response.json();
  return { ...product, ...plan };
};
