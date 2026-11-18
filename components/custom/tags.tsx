"use client"

import { Mic2Icon } from "lucide-react"

const Tags = ({ thematic, subTheme, interview }: {
    thematic?: string
    subTheme: string
    interview?: boolean
}) => {
    return (
        <div className="flex items-center gap-2">
            {thematic && (
                <span className="dark bg-background/80 text-foreground px-2 py-1 text-sm">
                    {thematic}
                </span>
            )}

            <span className="text-sm text-muted-foreground">
                {subTheme}
            </span>

            {interview && (
                <div className="inline-flex items-center gap-2 bg-brand/10 text-brand px-2 py-1 text-sm">
                    Interview
                </div>
            )}
        </div>
    )
}

export default Tags