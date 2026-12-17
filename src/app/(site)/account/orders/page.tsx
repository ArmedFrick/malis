"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, RotateCcw } from "lucide-react";
import { MENU_ITEMS } from "@/lib/constants";
import { useCart } from "@/lib/cart-context";
import { demoStore, formatDate, ORDER_TYPE_LABEL, type DemoOrder } from "@/lib/demo-store";
import { useDemo } from "@/lib/use-demo";
import { PageHeader } from "@/components/layout/page-header";
import { DemoNote } from "@/components/ui/field";
import { useLang, orderedDishName } from "@/lib/i18n";

export default function OrderHistoryPage() {
  const router = useRouter();
  const { addItem, setOrderType } = useCart();
  const { value: orders, ready } = useDemo(() => demoStore.orders());
  const { t, lang } = useLang();

  const reorder = (o: DemoOrder) => {
    for (const line of o.items) {
      const item = MENU_ITEMS.find((m) => m.id === line.id);
      if (item?.available) addItem(item, line.quantity, line.notes);
    }
    setOrderType(o.type === "dine-in" ? "pickup" : o.type);
    router.push("/cart");
  };

  return (
    <>
      <PageHeader eyebrow="My Account" title="Order History" />
      <div className="mx-auto max-w-3xl px-5 py-10 md:px-6">
        <Link href="/account" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-forest">
          <ArrowLeft className="h-4 w-4" /> {t("Back to account")}
        </Link>

        {!ready ? (
          <div className="h-64" />
        ) : orders && orders.length > 0 ? (
          <ul className="mt-6 space-y-3">
            {orders.map((o) => (
              <li key={o.id} className="rounded-2xl border border-border bg-white p-5">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="font-mono text-sm font-semibold tracking-wider text-forest">{o.id}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">{formatDate(o.createdAt, lang)}</p>
                  </div>
                  <span className="rounded-full border border-border px-2.5 py-1 text-[11px] font-medium text-forest/70">
                    {t(ORDER_TYPE_LABEL[o.type])}
                    {o.table ? ` · ${t("Table {n}", { n: o.table.padStart(2, "0") })}` : ""}
                  </span>
                </div>
                <ul className="mt-3 space-y-0.5 text-sm text-muted-foreground">
                  {o.items.map((i) => (
                    <li key={i.id}>
                      {i.quantity} × {orderedDishName(i.id, i.name, lang)}
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex gap-2">
                  <Link
                    href={`/order/tracking?id=${o.id}`}
                    className="rounded-lg border border-border px-3 py-2 text-xs font-medium text-forest hover:bg-cream"
                  >
                    {t("View status")}
                  </Link>
                  <button
                    onClick={() => reorder(o)}
                    className="flex items-center gap-1.5 rounded-lg bg-forest px-3 py-2 text-xs font-medium text-cream hover:bg-forest-light"
                  >
                    <RotateCcw className="h-3.5 w-3.5" /> {t("Reorder")}
                  </button>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-6 rounded-2xl border border-dashed border-border p-10 text-center">
            <p className="font-heading text-xl text-forest">{t("No orders yet")}</p>
            <p className="mt-2 text-sm text-muted-foreground">{t("Orders you place on this device will appear here.")}</p>
            <Link href="/menu" className="mt-5 inline-block rounded-lg bg-forest px-5 py-2.5 text-sm font-semibold text-cream">
              {t("Browse Menu")}
            </Link>
          </div>
        )}

        <div className="mt-8">
          <DemoNote>Simulated order history — stored only in this browser.</DemoNote>
        </div>
      </div>
    </>
  );
}
