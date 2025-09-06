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
