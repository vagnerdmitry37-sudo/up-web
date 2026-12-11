"use client";

import { Button } from "@/components/ui/button";
import { textVariants } from "@/components/Typography";
import { CURRENCY_COOKIE } from "@/lib/currency-cookie";

const ONE_YEAR_IN_SECONDS = 60 * 60 * 24 * 365;

const chooseCurrency = (code: string) => {
  document.cookie = `${CURRENCY_COOKIE}=${code}; path=/; max-age=${ONE_YEAR_IN_SECONDS}; samesite=lax`;
  window.location.reload();
};

type CurrencySelectorProps = {
  currencies: string[];
  currency: string | undefined;
  legend: string;
};

export const CurrencySelector = ({ currencies, currency, legend }: CurrencySelectorProps) => (
  <fieldset className="flex flex-col gap-2">
    <legend className={textVariants({ variant: "muted", className: "mb-2" })}>{legend}</legend>
    <div className="grid grid-cols-3 gap-2">
      {currencies.map((code) => (
        <Button
          key={code}
          type="button"
          variant={code === currency ? "secondary" : "outline"}
          aria-pressed={code === currency}
          onClick={() => chooseCurrency(code)}
          className="min-h-11"
        >
          {code}
        </Button>
      ))}
    </div>
  </fieldset>
);
