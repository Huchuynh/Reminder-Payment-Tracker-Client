"use client";

import { Card, CardHeader, CardContent, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer, LineChart, CartesianGrid, XAxis, Line, BarChart, Bar, LabelList } from "recharts";
import { useGetRenewCancelStatistic } from "@/hooks/statistic/useGetRenewCancelStatistic";
import { RenewCancelStatisticRequest, RevenueStatisticRequest } from "@/models/statistic";
import { ChartConfig, ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent } from "../ui/chart";
import { TrendingUp } from "lucide-react";
import FormattedDateTime from "../user/FormattedDateTime";
import { Skeleton } from "../ui/skeleton";
import React from "react";

const chartConfig = {
    renew: { label: "Renew", color: "#4ade80" },
    cancel: { label: "Cancel", color: "#f87171" },
}

const legendPayload = [
    { value: "Renew", color: chartConfig.renew.color },
    { value: "Cancel", color: chartConfig.cancel.color },
]


export default function RenewCancelChart({ params }: { params: RevenueStatisticRequest }) {
    const { data: statisticData, isLoading } = useGetRenewCancelStatistic(
        params,
        params.service_ids.length > 0
    );

    if (isLoading) return <Skeleton className="w-full h-96 rounded-lg" />;

    const services = Array.from(
        new Set(
            Object.keys(statisticData?.data[0] || {})
                .filter(key => key !== "period")
                .map(key => key.split("_")[0])
        )
    );

    return (
        <Card className="w-full">
            <CardHeader>
                <CardTitle>Renew and Cancel Rate By Period</CardTitle>
                <CardDescription>{`from ${statisticData?.data[0].period} to ${statisticData?.data[statisticData.data.length - 1].period}`}</CardDescription>
            </CardHeader>
            <CardContent>
                <ChartContainer config={chartConfig} className="max-h-80 w-full">
                    <BarChart
                        accessibilityLayer
                        data={statisticData?.data}
                        margin={{ top: 20, right: 40, left: 40, bottom: 80 }}
                    >
                        <CartesianGrid vertical={false} />
                        <XAxis
                            dataKey="period"
                            tickLine={false}
                            axisLine={false}
                            tickMargin={16}
                            angle={-45}
                            textAnchor="end"
                            interval={0}
                        />
                        <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
                        <ChartLegend
                            layout="horizontal"
                            verticalAlign="top"
                            align="right"
                            wrapperStyle={{ top: 0 }}
                            payload={legendPayload}
                            content={<ChartLegendContent />}
                        />

                        {services.map(service => [
                            <Bar
                                key={`${service}_renew`}
                                dataKey={`${service}_renew`}
                                stackId={service}
                                fill={chartConfig.renew.color}
                                radius={[0, 0, 4, 4]}
                            // name="Renew"
                            >
                            </Bar>,
                            <Bar
                                key={`${service}_cancel`}
                                dataKey={`${service}_cancel`}
                                stackId={service}
                                fill={chartConfig.cancel.color}
                                radius={[4, 4, 0, 0]}
                            // name="Cancel"
                            >
                                <LabelList dataKey={`${service}_cancel`} position="top" formatter={() => service} />
                            </Bar>,
                        ])}

                    </BarChart>
                </ChartContainer>
            </CardContent>
        </Card>
    );
}
