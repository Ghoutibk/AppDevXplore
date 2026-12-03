import type { Tool } from "@/domain/tool";
import { Typography } from "@/ui/atoms/typography/typography";
import { ToolCard } from "@/ui/molecules/tool-card/tool-card";

interface Props {
    title: string;
    description: string;
    tools: Tool[];
}

export const ToolGroup = ({ title, description, tools }: Props) => {
    return (
        <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-1 border-t-2 border-ink pt-5">
                <Typography variant="h4" component="h3">
                    {title}
                </Typography>
                <Typography variant="body-sm" color="muted">
                    {description}
                </Typography>
            </div>
            <ul className="flex flex-col gap-3">
                {tools.map((tool) => (
                    <li key={tool.name}>
                        <ToolCard tool={tool} />
                    </li>
                ))}
            </ul>
        </div>
    );
};
