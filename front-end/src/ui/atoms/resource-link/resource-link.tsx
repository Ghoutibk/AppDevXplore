import type { ReactNode } from "react";
import { Icon } from "@/ui/atoms/icon/icon";
import { withFrenchSpacingIn } from "@/ui/atoms/typography/french-spacing";

interface Props {
    href: string;
    children: ReactNode;
}

/** A link to an online resource, its arrow kept next to the last word when the label wraps. */
export const ResourceLink = ({ href, children }: Props) => {
    return (
        <a href={href} className="self-start py-3 text-caption1 text-balance text-accent-text">
            {withFrenchSpacingIn(children)}{" "}
            <span className="inline-block align-[-0.15em]">
                <Icon name="arrow-right" size={16} />
            </span>
        </a>
    );
};
