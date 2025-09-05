import { z } from "zod"
import { formSchema } from "../validation/form"

export interface TriggerProps {
    size: "icon" | "default" | "sm" | "lg",
    children: React.ReactNode,
    title?: string,
    description?: string,
    form?: React.ReactNode
}

export interface SheetProviderProps {
    triggerProps?: TriggerProps
}

export type FormValues = z.infer<typeof formSchema>
