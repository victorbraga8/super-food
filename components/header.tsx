import Image from "next/image";
import SheetProvider from "./provider/sheet";
import { headerButtonSheet } from "./provider/data";

export default function Header() {

    return (
        <div className="flex justify-between px-40 py-3 bg-gray-200">
            <Image height={30} width={100} src="/logo.webp" alt="superfood-logo" />
            <SheetProvider triggerProps={headerButtonSheet} />
        </div>
    )
}


// Passar um Trigger que provavelmente será o botão personalizado
// Eu posso passar um objeto, que será o parametro para montagem do botão.


