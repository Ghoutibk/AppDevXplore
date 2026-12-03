import type { Tool } from "@/domain/tool";
import { ResourceLink } from "@/ui/atoms/resource-link/resource-link";
import { Typography } from "@/ui/atoms/typography/typography";

interface Props {
    tool: Tool;
}

export const ToolCard = ({ tool }: Props) => {
    return (
        <article className="flex h-full flex-col gap-3 rounded-2xl border border-line bg-surface p-5">
            <div className="flex flex-1 flex-col gap-1.5">
                <Typography variant="h5" component="h4">
                    {tool.name}
                </Typography>
                <Typography variant="body-sm" color="muted">
                    {tool.summary}
                </Typography>
            </div>
            <ResourceLink href={tool.installation.url}>Pour l&apos;installer : {tool.installation.label}</ResourceLink>
        </article>
    );
};
