import { Suspense } from "react";
import { getCurrency, priceIn, pricingUnit } from "@/lib/currencies";
import { formatMoney } from "@/lib/i18n/format";
import { getProductCoverUrls, getProducts } from "@/lib/products";
import { getProductTypeLabels } from "@/lib/reference-data";
import { getDictionary, getLanguage } from "@/lib/i18n/server";
import { ProductGrid, ProductGridSkeleton } from "./_components/ProductGrid";

const Home = async () => {
  const dictionary = await getDictionary();

  return (
    <div className="flex flex-1 flex-col gap-6">
      <h1 className="sr-only">{dictionary.site.products}</h1>
      <Suspense fallback={<ProductGridSkeleton label={dictionary.site.loadingProducts} />}>
        <ProductCatalog />
      </Suspense>
    </div>
  );
};

const ProductCatalog = async () => {
  const language = await getLanguage();
  const dictionary = await getDictionary();
  const products = await getProducts(language);

  if (products.length === 0) {
    return (
      <p className="py-12 text-center text-muted-foreground">
        {dictionary.site.noProducts}
      </p>
    );
  }

  const [coverUrls, productTypeLabels, currency] = await Promise.all([
    getProductCoverUrls(products.map((product) => product.id)),
    getProductTypeLabels(language),
    getCurrency(language),
  ]);
  const priceTexts = new Map(
    products.flatMap((product) => {
      const price = priceIn(product.prices, currency);
      if (!price) return [];
      const amount = formatMoney(language, price.amount, price.currencyCode);
      return [[product.id, `${amount} ${pricingUnit(dictionary, product.pricingType)}`] as const];
    }),
  );

  return (
    <ProductGrid
      language={language}
      products={products}
      coverUrls={coverUrls}
      productTypeLabels={productTypeLabels}
      priceTexts={priceTexts}
    />
  );
};

export default Home;
