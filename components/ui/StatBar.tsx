import { STATS } from "@/lib/constants";

export function StatBar() {
  return (
    <dl className="grid sm:grid-cols-2 lg:grid-cols-4 border-t border-border">
      {STATS.map((stat) => (
        <div key={stat.sublabel} className="py-8 pr-6 border-b border-border">
          <dt className="text-base text-ash">
            {stat.label} {stat.sublabel}
          </dt>
          <dd className="display-md text-gold mt-2">{stat.value}</dd>
        </div>
      ))}
    </dl>
  );
}
