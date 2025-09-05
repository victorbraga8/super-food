import Image from "next/image";
import SheetProvider from "./provider/sheet";
import { headerButtonSheet } from "./provider/data";
import { ModeToggle } from "./theme-mode";

export default function Header() {

    return (
        <div className="flex justify-between px-40 py-3 bg-gray-200">
            <ModeToggle />
            <Image height={30} width={100} src="/logo.webp" alt="superfood-logo" />
            <SheetProvider triggerProps={headerButtonSheet} />
        </div>
    )
}
