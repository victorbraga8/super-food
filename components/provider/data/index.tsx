import { Button } from "@/components/ui/button";
import { Logs } from "lucide-react";
import { TriggerProps } from "../types";
import DefaultForm from "../form/default";

export const headerButtonSheet: TriggerProps = {
    size: "icon",
    children: <Button size="icon"><Logs className="!w-5 !h-5" />
    </Button>,
    title: "Sheet Title",
    description: "Sheet Description for default version",
    form: <DefaultForm />
}