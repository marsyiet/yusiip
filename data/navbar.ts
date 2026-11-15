export type SubLink = {
    fr: string
    en: string
    href: string
}

export type TopLink = {
    fr: string
    en: string
    children?: SubLink[]
}

export const Links: TopLink[] = [
    {
        fr: "À propos",
        en: "About",
        children: [
            {
                fr: "Idée de base",
                en: "Basic idea",
                href: "/idee-de-base"
            },
            {
                fr: "YUSIIP: Comment ça marche ?",
                en: "YUSIIP: How it works ?",
                href: "/a-propos"
            },
            {
                fr: "Les mots clés",
                en: "Keywords",
                href: "/mots-cles"
            }
        ]
    },
    {
        fr: "Numérique des collectivités",
        en: "Contact",
        children: []
    },
    {
        fr: "Concours",
        en: "Contact",
        children: []
    },
    {
        fr: "Évènements",
        en: "Events",
        children: [],
    },
    {
        fr: "Plus de services",
        en: "More services",
        children: [
            {
                fr: "Séminaires",
                en: "Seminars",
                href: "#"
            },
            {
                fr: "Wébinaires",
                en: "Webinars",
                href: "#"
            }
        ]
    },
]