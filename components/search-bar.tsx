import { Search } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

export default function SearchBar() {
    return (
        <div className="flex w-1/2 ">
            <Input className=" dark:bg-slate-200 rounded-tr-none rounded-br-none" placeholder="Your Search" /><Button className="bg-red-700 rounded-tl-none rounded-bl-none"><Search className="text-white" /></Button>
        </div>
    )
}