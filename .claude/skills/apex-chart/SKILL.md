---
name: apex-chart
description: Create an ApexCharts chart component in this WowDash/Admina project the way the codebase does it — client component, dynamic import with ssr:false, typed ApexOptions, theme-color prop. Use when adding any chart/graph/sparkline. Mirrors components/charts/card-small-chart.tsx.
---

# Create an ApexCharts chart

Reference: `components/charts/card-small-chart.tsx` (60+ chart examples live in `components/charts/`).

## Rules

- **Client component** (`"use client"`), default export arrow function.
- Import Apex via **dynamic import with SSR disabled** — never import `react-apexcharts` directly
  (it touches `window` and breaks SSR):
  ```tsx
  const Chart = dynamic(() => import('react-apexcharts'), { ssr: false })
  ```
- Type options as **`ApexOptions`** (`import { ApexOptions } from "apexcharts"`).
- Accept theme-driving props (e.g. `chartColor: string`) instead of hard-coding, so the chart is
  reusable and respects the primary/token colors.
- **Don't re-style dark mode inline** — global Apex dark-mode overrides already live in
  `app/globals.css`. Reuse existing helper classes on the wrapper if needed
  (`remove-tooltip-title`, `rounded-tooltip-value`, `title-style`, `circle-none`, `label-bold`, …).
- Location: reusable → `components/charts/<kebab-name>.tsx`; page-specific → the page's
  `components/` folder.

## Template

```tsx
"use client";

import dynamic from 'next/dynamic';
import React from "react";
import { ApexOptions } from "apexcharts";

const Chart = dynamic(() => import('react-apexcharts'), { ssr: false });

interface ChartColorType {
  chartColor: string;
}

const ExampleChart = ({ chartColor }: ChartColorType) => {
  const chartOptions: ApexOptions = {
    chart: { type: 'area', toolbar: { show: false }, sparkline: { enabled: true } },
    dataLabels: { enabled: false },
    stroke: { curve: 'smooth', width: 2, colors: [chartColor], lineCap: 'round' },
    fill: {
      type: 'gradient',
      colors: [chartColor],
      gradient: { shadeIntensity: 0.5, gradientToColors: [`${chartColor}00`], opacityFrom: 0.75, opacityTo: 0.3, stops: [0, 100] },
    },
    xaxis: { labels: { show: false } },
    yaxis: { labels: { show: false } },
  };

  const chartSeries = [{ name: 'series1', data: [35, 45, 38, 41, 36, 43, 37] }];

  return <Chart options={chartOptions} series={chartSeries} type="area" height={42} width={80} />;
};

export default ExampleChart;
```

## Checklist

- [ ] `dynamic(() => import('react-apexcharts'), { ssr: false })` — no direct import.
- [ ] Options typed `ApexOptions`; colors come from props/tokens, not magic hex where avoidable.
- [ ] Verified legend/tooltip/axis are legible in **both** light and dark (globals handle most).
- [ ] Rendered behind `<Suspense>`/lazy where it's a heavy page widget.
