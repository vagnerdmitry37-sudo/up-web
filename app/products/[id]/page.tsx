import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct } from "@/lib/products";
import { getProductTypeLabels } from "@/lib/reference-data";
import { translate } from "@/lib/translations";
import { textVariants } from "@/components/Typography";
import { ProductDetailsSkeleton } from "./_components/ProductDetailsSkeleton";
import { productDetailsByType } from "./_components/productDetailsByType";

export const generateMetadata = async (
  props: PageProps<"/products/[id]">,
): Promise<Metadata> => {
  const { id } = await props.params;
  const product = await getProduct(id);
  if (!product) return {};
  return {
    title: translate(product.name),
    description: translate(product.seoDescription),
  };
};

const ProductPage = (props: PageProps<"/products/[id]">) => {
  return (
    <div className="flex flex-1 flex-col gap-6">
      <Link
        href="/"
        className={textVariants({
          variant: "muted",
          className: "-my-2 flex min-h-11 items-center self-start hover:text-foreground",
        })}
      >
        ← All products
      </Link>
      <Suspense fallback={<ProductDetailsSkeleton />}>
        <ProductContent params={props.params} />
      </Suspense>
    </div>
  );
};

const ProductContent = async ({
  params,
}: Pick<PageProps<"/products/[id]">, "params">) => {
  const { id } = await params;
  const product = await getProduct(id);
  if (!product) notFound();

  const productTypeLabels = await getProductTypeLabels();
  const TypeDetails = productDetailsByType[product.type];

  return <TypeDetails product={product} typeLabel={productTypeLabels.get(product.type)} />;
};

export default ProductPage;
