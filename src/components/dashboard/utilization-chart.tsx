"use client"

import { Bar, BarChart, CartesianGrid, XAxis } from "recharts"
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
  } from "@/components/ui/card"
  import {
    ChartContainer,
    ChartTooltip,
    ChartTooltipContent,
  } from "@/components/ui/chart"

const chartData = [
    { offer: "OFF-001", utilization: 55, total: 100 },
    { offer: "OFF-002", utilization: 100, total: 100 },
    { offer: "OFF-003", utilization: 80, total: 100 },
];
  
const chartConfig = {
    total: {
      label: "Total",
      color: "hsl(var(--chart-2))",
    },
    utilization: {
      label: "Utilization",
      color: "hsl(var(--chart-1))",
    },
}
  

export function UtilizationChart() {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Offer Utilization</CardTitle>
          <CardDescription>Current utilization per active offer</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig}>
            <BarChart
                accessibilityLayer
                data={chartData}
                layout="vertical"
                margin={{
                    left: 10,
                }}
            >
              <CartesianGrid horizontal={false} />
              <XAxis type="number" dataKey="total" hide/>
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent indicator="line" />}
              />
              <Bar
                dataKey="total"
                fill="var(--color-total)"
                stackId="a"
                radius={[0, 8, 8, 0]}
                className="fill-muted"
               />
               <Bar
                dataKey="utilization"
                fill="var(--color-utilization)"
                stackId="a"
                radius={[0, 8, 8, 0]}
                barSize={32}
               />
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>
    )
  }
    