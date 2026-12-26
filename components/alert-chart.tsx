import Link from "next/link";

// Minutes and CPU percent. The rule is Server Monitor's default: an alert
// starts after 3 minutes above 85%, and ends once the value stays low.
const readings: [number, number][] = [
  [0, 38], [0.5, 42], [1, 36], [1.5, 44], [2, 40], [2.5, 47], [3, 41], [3.4, 52],
  [3.7, 88], [3.9, 95], [4.2, 91], [4.5, 58], [5, 43], [5.5, 47], [6, 39], [6.5, 45],
  [7, 41], [7.5, 49], [8, 46], [8.4, 63], [8.8, 85], [9.2, 92], [9.7, 89], [10.2, 95],
  [10.7, 91], [11.2, 96], [11.8, 93], [12.3, 95], [12.8, 90], [13.3, 92], [13.7, 85],
  [14, 61], [14.4, 48], [15, 43], [15.5, 47], [16, 40], [16.5, 44], [17, 38], [17.5, 42], [18, 39],
];
const minutes = 18;
const limit = 85;
const highFrom = 8.8;
const alertAt = highFrom + 3;
const highUntil = 13.7;

const left = (minute: number) => (minute / minutes) * 100;
const top = (value: number) => 100 - value;
const line = readings.map(([x, y]) => `${left(x)},${top(y)}`).join(" ");

export function AlertChart() {
  return (
    <figure>
      <div className="rounded-xl border bg-card p-4 sm:p-6">
        <div className="mb-4 flex items-baseline justify-between text-sm">
          <span className="font-medium">CPU on one server</span>
          <span className="font-mono text-xs text-subtle">18 minutes</span>
        </div>

        <p className="sr-only">
          A short spike above the 85% limit sends nothing. When the value stays
          above the limit for 3 minutes, one alert is sent.
        </p>
        <div className="relative h-64 sm:h-72" aria-hidden="true">
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="absolute inset-0 h-full w-full overflow-visible"
          >
            {[25, 50, 100].map((y) => (
              <line
                key={y}
                x1="0"
                x2="100"
                y1={y}
                y2={y}
                className="stroke-border"
                vectorEffect="non-scaling-stroke"
              />
            ))}
            <rect
              x={left(alertAt)}
              y="0"
              width={left(highUntil) - left(alertAt)}
              height="100"
              className="fill-signal/15"
            />
            <line
              x1="0"
              x2="100"
              y1={top(limit)}
              y2={top(limit)}
              className="stroke-subtle"
              strokeDasharray="4 4"
              vectorEffect="non-scaling-stroke"
            />
            <line
              x1={left(alertAt)}
              x2={left(alertAt)}
              y1="0"
              y2="100"
              className="stroke-signal"
              strokeWidth="1.5"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="chart-line absolute inset-0 h-full w-full overflow-visible"
          >
            <polyline
              points={line}
              fill="none"
              className="stroke-foreground"
              strokeWidth="2"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          <span className="absolute right-0 top-[7%] font-mono text-xs text-subtle">
            85% limit
          </span>
          <p className="absolute left-[4%] top-[66%] whitespace-nowrap text-xs text-muted-foreground sm:left-[14%] sm:text-sm">
            Short spike
            <br />
            Nothing is sent
          </p>
          <p className="absolute right-[36%] top-[80%] whitespace-nowrap text-right text-xs text-signal sm:top-[66%] sm:text-sm">
            High for 3 minutes
            <br />
            One alert
          </p>
        </div>
      </div>
      <figcaption className="mt-4 text-sm text-muted-foreground">
        How{" "}
        <Link href="/work/server-monitor" className="text-link text-foreground">
          Server Monitor
        </Link>{" "}
        decides when to alert. This drawing explains the rule and does not show
        live data. What it cost: alerts arrive slightly later.
      </figcaption>
    </figure>
  );
}
