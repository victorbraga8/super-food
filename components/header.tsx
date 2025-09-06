import Image from "next/image";
import SheetProvider from "./provider/sheet";
import { headerButtonSheet } from "./provider/data";
import { ModeToggle } from "./theme-mode";
import SearchBar from "./search-bar";

export default function Header() {

    return (
        <div className="flex justify-between px-40 py-3 bg-white items-center">
            <ModeToggle />
            <Image height={10} width={90} src="/logo.webp" alt="superfood-logo" />
            <SheetProvider triggerProps={headerButtonSheet} />
        </div>
    )
}
