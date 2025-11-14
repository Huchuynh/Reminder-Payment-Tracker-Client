import { Card, CardHeader, CardContent, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer, LineChart, CartesianGrid, XAxis, Line } from "recharts";
import { useGetRenewCancelStatistic } from "@/hooks/statistic/useGetRenewCancelStatistic";
import { RenewCancelStatisticRequest, RevenueStatisticRequest } from "@/models/statistic";
import { ChartConfig, ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent } from "../ui/chart";
import { TrendingUp } from "lucide-react";
import FormattedDateTime from "../user/FormattedDateTime";
import { Skeleton } from "../ui/skeleton";

const chartConfig = {
    rate: {
        label: "Rate (%)",
        color: "var(--chart-1)",
    },
} satisfies ChartConfig;

export default function RenewCancelChart({ params }: { params: RevenueStatisticRequest }) {
    const { data: statisticData, isLoading } = useGetRenewCancelStatistic(params);

    if (isLoading) return <Skeleton className="w-full h-80 rounded-lg" />;

    return (
        <Card className="w-full">
            <CardHeader>
                <CardTitle>Renew and Cancel Rate By Period</CardTitle>
                <CardDescription>{`from ${statisticData?.data[0].period} to ${statisticData?.data[statisticData.data.length - 1].period}`}</CardDescription>
            </CardHeader>
            <CardContent>
                <ChartContainer config={chartConfig} className="max-h-80 w-full">
                    <LineChart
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
                        <Line
                            dataKey="renew_percent"
                            type="monotone"
                            stroke="#25388C"
                            strokeWidth={2}
                            dot={false}
                        />
                        <Line
                            dataKey="cancel_percent"
                            type="monotone"
                            stroke="#0089F1"
                            strokeWidth={2}
                            dot={false}
                        />
                    </LineChart>
                </ChartContainer>
            </CardContent>
            {/* <CardFooter className="flex-col items-start gap-2 text-sm">
                <div className="text-muted-foreground leading-none">
                    Showing Renew and Cancel Rate by period {`from ${statisticData?.data[0].period} to ${statisticData?.data[statisticData.data.length - 1].period}`}
                </div>
            </CardFooter> */}
        </Card>
    );
}
