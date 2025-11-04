import { Card, CardHeader, CardContent, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { useGetRenewCancelStatistic } from "@/hooks/statistic/useGetRenewCancelStatistic";
import { RenewCancelStatisticRequest } from "@/models/statistic";
import { ChartConfig, ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent } from "../ui/chart";
import { TrendingUp } from "lucide-react";
import FormattedDateTime from "../user/FormattedDateTime";
import { Skeleton } from "../ui/skeleton";

const chartConfig = {
    rates: {
        label: "Rates",
    },
    renewed: {
        label: "Renewed",
        color: "var(--chart-1)",
    },
    canceled: {
        label: "Canceled",
        color: "var(--chart-2)",
    }
} satisfies ChartConfig;

export default function RenewCancelChart({ params }: { params: RenewCancelStatisticRequest }) {
    const { data: statisticData, isLoading } = useGetRenewCancelStatistic(params);

    if (isLoading) return <Skeleton className="w-full h-80 rounded-lg" />;

    const chartData = [
        { name: "Renewed", value: statisticData.data?.renewed_rate, fill: "#0089F1" },
        { name: "Canceled", value: statisticData.data?.canceled_rate, fill: "#56B8FF" },
    ];

    return (
        <Card className="w-full max-w-md">
            <CardHeader className="items-center pb-0">
                <CardTitle>Renewal vs Cancel Rate — {statisticData.data?.service_group}</CardTitle>
                <CardDescription className="flex gap-1">
                    from <FormattedDateTime date={params.from} className="text-sm" /> to <FormattedDateTime date={params.to} className="text-sm" />
                </CardDescription>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col items-center justify-center">
                {!statisticData.data &&
                    <div className="text-center text-sm text-muted-foreground">{statisticData.message}</div>
                }
                <CardContent className="flex-1 flex flex-col items-center justify-center">
                    {!statisticData.data ? (
                        <div className="text-center text-sm text-muted-foreground">
                            {statisticData.message}
                        </div>
                    ) : (
                        <ChartContainer
                            config={chartConfig}
                            className="w-full max-w-[300px] aspect-square min-h-[250px]"
                        >
                            <PieChart>
                                <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
                                <Pie data={chartData} dataKey="value" nameKey="name" />
                                <ChartLegend
                                    content={<ChartLegendContent nameKey="name" />}
                                    className="-translate-y-2 flex-wrap gap-2 *:basis-1/4 *:justify-center"
                                />
                            </PieChart>
                        </ChartContainer>
                    )}
                </CardContent>

            </CardContent>
        </Card>
    );
}
