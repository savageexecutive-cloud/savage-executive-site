import { STATS } from "@/lib/constants";

export function StatBar() {
  return (
    <dl className="grid sm:grid-cols-2 lg:grid-cols-4 border-t border-border">
      {STATS.map((stat) => (
        <div key={stat.sublabel} className="py-8 pr-8 border-b border-border flex flex-col-reverse justify-end gap-2">
          <dt className="text-base text-ash">
            {stat.label} {stat.sublabel}
          </dt>
          <dd className="display-lg text-bone">{stat.value}</dd>
        </div>
      ))}
    </dl>
  );
}
