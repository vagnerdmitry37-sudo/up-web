import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct } from "@/lib/products";
import { getProductTypeLabels } from "@/lib/reference-data";
import { translate } from "@/lib/translations";
import { languageAlternates, localizedPath } from "@/lib/i18n/languages";
import { getDictionary, getLanguage } from "@/lib/i18n/server";
import { textVariants } from "@/components/Typography";
import { ProductDetailsSkeleton } from "./_components/ProductDetailsSkeleton";
import { productDetailsByType } from "./_components/productDetailsByType";

export const generateMetadata = async (
  props: PageProps<"/[lang]/products/[id]">,
): Promise<Metadata> => {
  const { id } = await props.params;
  const language = await getLanguage();
  const product = await getProduct(id, language);
  if (!product) return {};
  return {
    title: translate(product.name, language),
    description: translate(product.seoDescription, language),
    alternates: { languages: languageAlternates(`/products/${id}`) },
  };
};

const ProductPage = async (props: PageProps<"/[lang]/products/[id]">) => {
  const language = await getLanguage();
  const dictionary = await getDictionary();

  return (
    <div className="flex flex-1 flex-col gap-6">
      <Link
        href={localizedPath(language)}
        className={textVariants({
          variant: "muted",
          className: "-my-2 flex min-h-11 items-center self-start hover:text-foreground",
        })}
      >
        {dictionary.product.allProducts}
      </Link>
      <Suspense fallback={<ProductDetailsSkeleton />}>
        <ProductContent params={props.params} />
      </Suspense>
    </div>
  );
};

const ProductContent = async ({
  params,
}: Pick<PageProps<"/[lang]/products/[id]">, "params">) => {
  const { id } = await params;
  const language = await getLanguage();
  const product = await getProduct(id, language);
  if (!product) notFound();

  const productTypeLabels = await getProductTypeLabels(language);
  const TypeDetails = productDetailsByType[product.type];

  return <TypeDetails product={product} typeLabel={productTypeLabels.get(product.type)} />;
};

export default ProductPage;
