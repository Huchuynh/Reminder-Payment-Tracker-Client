"use client"

import { TrendingUp } from "lucide-react"
import { Bar, BarChart, CartesianGrid, LabelList, Line, LineChart, XAxis } from "recharts"

import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import {
    ChartConfig,
    ChartContainer,
    ChartTooltip,
    ChartTooltipContent,
} from "@/components/ui/chart"
import { useGetRevenueStatistic } from "@/hooks/statistic/useGetRevenueStatistic"
import { RevenueStatisticRequest } from "@/models/statistic"
import { Skeleton } from "../ui/skeleton"
import { formatCurrency } from "@/lib/utils"

export const description = "A line chart with a label"

const chartConfig = {
    revenue: {
        label: "Revenue",
        color: "var(--chart-1)",
    },
} satisfies ChartConfig

export function RevenueChart({ params }: { params: RevenueStatisticRequest }) {

    const { data: statisticData, isLoading } = useGetRevenueStatistic(
        params,
        !!params.service_id
    );

    if (isLoading) return <Skeleton className="w-full h-80 rounded-lg" />;

    return (
        <Card className="w-full">
            <CardHeader>
                <CardTitle>Revenue Statistic By Period</CardTitle>
                <CardDescription>{`from ${statisticData?.data[0].period} to ${statisticData?.data[statisticData.data.length - 1].period}`}</CardDescription>
            </CardHeader>
            <CardContent>
                <ChartContainer config={chartConfig} className="max-h-80 w-full">
                    <BarChart
                        accessibilityLayer
                        data={statisticData?.data}
                        margin={{ top: 20, right: 40, left: 40, bottom: 80 }}
                    >
                        <CartesianGrid vertical={true} />
                        <XAxis
                            dataKey="period"
                            tickLine={false}
                            axisLine={false}
                            tickMargin={16}
                            angle={-45}
                            textAnchor="end"
                            interval={0}
                        />
                        <ChartTooltip
                            cursor={false}
                            content={<ChartTooltipContent indicator="line" />}
                        />
                        <Bar
                            dataKey="total"
                            fill="#25388C"
                            radius={8}
                        >
                            <LabelList
                                position="top"
                                offset={40}
                                className="fill-foreground"
                                fontSize={12}
                                formatter={(value: number) => formatCurrency(value)}
                            />
                        </Bar>
                    </BarChart>
                </ChartContainer>
            </CardContent>
            {/* <CardFooter className="flex-col items-start gap-2 text-sm">
                <div className="text-muted-foreground leading-none">
                    Showing revenue statistic by period {`from ${statisticData?.data[0].period} to ${statisticData?.data[statisticData.data.length - 1].period}`}
                </div>
            </CardFooter> */}
        </Card>
    )
}
