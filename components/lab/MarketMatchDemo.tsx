import { ShoppingBag } from "lucide-react";

// Output of the shipped K=5 model: MarketMatch-AI, outputs/Cluster_Business_Summary.csv and models/segment_metadata.json.
const SILHOUETTE = 0.507;
const SEGMENTS = [
  { name: "Loyal Regulars", customers: 966, share: 24.2, spend: 2442, orders: 14.1, daysSince: 45 },
  { name: "At-Risk Customers", customers: 919, share: 23.0, spend: 1643, orders: 8.2, daysSince: 135 },
  { name: "Potential Loyalists", customers: 816, share: 20.4, spend: 416, orders: 2.2, daysSince: 12 },
  { name: "Hibernating / Lost", customers: 714, share: 17.8, spend: 125, orders: 1.6, daysSince: 268 },
  { name: "Champions", customers: 585, share: 14.6, spend: 6982, orders: 28.9, daysSince: 13 },
];

export default function MarketMatchDemo() {
  return (
    <div className="glass mb-8 rounded-[14px] border border-border bg-muted/60 p-6 md:p-8">
      <div className="mb-6 border-b border-border pb-4">
        <h2 className="flex items-center gap-2 text-lg font-bold tracking-tight text-ink md:text-xl">
          <ShoppingBag aria-hidden className="size-5 text-primary" />
          <span>MarketMatch-AI: Customer Segments</span>
        </h2>
        <p className="mt-1 text-sm text-body">
          Saved results from the project&apos;s K-Means model (K=5, silhouette score {SILHOUETTE}), trained on 4,000
          synthetic customer records. This page does not run the model.
        </p>
      </div>

      <ul className="space-y-4">
        {SEGMENTS.map((s) => (
          <li key={s.name}>
            <div className="mb-1.5 flex flex-wrap items-baseline justify-between gap-x-4 text-sm">
              <span className="font-semibold text-ink">{s.name}</span>
              <span className="text-body">
                {s.customers} customers ({s.share}%)
              </span>
            </div>
            <div aria-hidden className="h-2.5 overflow-hidden rounded-full bg-accent">
              <div className="h-full rounded-full bg-primary" style={{ width: `${(s.share / 25) * 100}%` }} />
            </div>
            <p className="mt-1.5 text-xs text-muted-foreground">
              Average spend ${s.spend.toLocaleString("en-US")}, {s.orders} orders, last order {s.daysSince} days ago
            </p>
          </li>
        ))}
      </ul>

      <a
        href="https://marketmatch-ai.durgeshdsinha.workers.dev/"
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-block text-sm text-primary underline hover:text-ink"
      >
        Run the full app<span className="sr-only"> (opens in a new tab)</span> ↗
      </a>
    </div>
  );
}
