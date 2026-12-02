import type { Trend } from "@/domain/trend";
import { Typography } from "@/ui/atoms/typography/typography";

interface Props {
    trend: Trend;
}

export const TrendCard = ({ trend }: Props) => {
    return (
        <article className="flex h-full flex-col gap-4 rounded-2xl border border-line bg-surface p-6">
            <div className="flex flex-1 flex-col gap-2">
                <Typography variant="h4" component="h3">
                    {trend.title}
                </Typography>
                <Typography variant="body-base" color="muted">
                    {trend.summary}
                </Typography>
            </div>
        </article>
    );
};
