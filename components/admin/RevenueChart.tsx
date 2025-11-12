"use client"

import { TrendingUp } from "lucide-react"
import { CartesianGrid, LabelList, Line, LineChart, XAxis } from "recharts"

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
                <CardTitle>Revenue Statistic By Service</CardTitle>
                <CardDescription>{`from ${statisticData?.data[0].date} to ${statisticData?.data[statisticData.data.length - 1].date}`}</CardDescription>
            </CardHeader>
            <CardContent>
                <ChartContainer config={chartConfig} className="max-h-80 w-full">
                    <LineChart
                        accessibilityLayer
                        data={statisticData?.data}
                        margin={{ top: 20, right: 30, left: 20, bottom: 80 }}
                    >
                        <CartesianGrid vertical={false} />
                        <XAxis
                            dataKey="date"
                            tickLine={false}
                            axisLine={false}
                            tickMargin={20}
                            angle={-45}
                            textAnchor="end"
                            interval={2}
                        />
                        <ChartTooltip
                            cursor={false}
                            content={<ChartTooltipContent indicator="line" />}
                        />
                        <Line
                            dataKey="total"
                            type="natural"
                            stroke="#25388C"
                            strokeWidth={2}
                            dot={{
                                fill: "#25388C",
                            }}
                            activeDot={{
                                r: 6,
                            }}
                        >
                            <LabelList
                                position="top"
                                offset={12}
                                className="fill-foreground"
                                fontSize={12}
                                formatter={(value: number) => formatCurrency(value)}
                            />
                        </Line>
                    </LineChart>
                </ChartContainer>
            </CardContent>
            <CardFooter className="flex-col items-start gap-2 text-sm">
                <div className="text-muted-foreground leading-none">
                    Showing revenue statistic {`from ${statisticData?.data[0].date} to ${statisticData?.data[statisticData.data.length - 1].date}`}
                </div>
            </CardFooter>
        </Card>
    )
}
