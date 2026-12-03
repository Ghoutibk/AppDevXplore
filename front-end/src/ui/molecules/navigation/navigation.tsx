import { useRouter } from "next/compat/router";
import Link from "next/link";

interface Props {
    label: string;
}

/** The pages of the site, in menu order. A page joins the menu once it exists. */
const links = [
    { href: "/#specialites", label: "Projets" },
    { href: "/tendances", label: "Tendances" },
    { href: "/outils", label: "Outils" },
    { href: "/tendances-github", label: "GitHub" },
];

const linkClasses = "inline-flex min-h-11 items-center rounded-[10px] px-2.5 text-caption2";
const currentClasses = "text-ink underline decoration-accent decoration-2 underline-offset-[6px]";
const otherClasses = "text-muted hover:text-ink";

export const Navigation = ({ label }: Props) => {
    // Null outside a Next.js page, in tests for instance: then no link is the current page.
    const pathname = useRouter()?.pathname;

    return (
        <nav aria-label={label}>
            <ul className="-mx-2.5 flex flex-wrap gap-1">
                {links.map((link) => {
                    const isCurrent = link.href === pathname;

                    return (
                        <li key={link.href}>
                            <Link
                                href={link.href}
                                aria-current={isCurrent ? "page" : undefined}
                                className={`${linkClasses} ${isCurrent ? currentClasses : otherClasses}`}
                            >
                                {link.label}
                            </Link>
                        </li>
                    );
                })}
            </ul>
        </nav>
    );
};
