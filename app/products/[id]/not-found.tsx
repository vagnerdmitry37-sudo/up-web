import Link from "next/link";
import { PageTitle, Text } from "@/components/Typography";

const ProductNotFound = () => {
  return (
    <div className="flex flex-1 flex-col items-start gap-4">
      <PageTitle>Product not found</PageTitle>
      <Text>
        This product doesn’t exist or is no longer available.
      </Text>
      <Link href="/" className="flex min-h-11 items-center underline underline-offset-4">
        Back to all products
      </Link>
    </div>
  );
};

export default ProductNotFound;
