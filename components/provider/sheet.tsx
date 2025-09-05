import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet"
import { SheetProviderProps } from "./types"

export default function SheetProvider({ triggerProps }: SheetProviderProps) {
    return (
        <>
            <Sheet>
                <SheetTrigger>{triggerProps?.children}</SheetTrigger>
                <SheetContent>
                    <SheetHeader>
                        <SheetTitle>{triggerProps?.title}</SheetTitle>
                        <SheetDescription>
                            {triggerProps?.description}
                        </SheetDescription>
                    </SheetHeader>
                    {triggerProps?.form}
                </SheetContent>
            </Sheet>
        </>
    )
}

// Passar um Trigger que provavelmente será o botão personalizado
// Passar os textos
// Passar o Description
// Passar o form como children ou algo do tipo