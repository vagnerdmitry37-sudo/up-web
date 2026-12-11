import Link from "next/link";
import { PageTitle, Text } from "@/components/Typography";
import { localizedPath } from "@/lib/i18n/languages";
import { getDictionary, getLanguage } from "@/lib/i18n/server";

const ProductNotFound = async () => {
  const language = await getLanguage();
  const dictionary = await getDictionary();

  return (
    <div className="flex flex-1 flex-col items-start gap-4">
      <PageTitle>{dictionary.product.notFoundTitle}</PageTitle>
      <Text>{dictionary.product.notFoundText}</Text>
      <Link
        href={localizedPath(language)}
        className="flex min-h-11 items-center underline underline-offset-4"
      >
        {dictionary.product.backToAllProducts}
      </Link>
    </div>
  );
};

export default ProductNotFound;
