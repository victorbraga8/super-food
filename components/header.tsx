import Image from "next/image";
import { Button } from "./ui/button";
import { Logs } from "lucide-react";

export default function Header() {
    return (
        <div className="flex justify-between px-40 py-3 bg-gray-200">
            <Image height={30} width={100} src="/logo.webp" alt="superfood-logo" />
            <Button size="icon"><Logs className="!w-5 !h-5" />
            </Button>
        </div>
    )
}