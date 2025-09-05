"use client"

import * as React from "react"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"

import { Button } from "@/components/ui/button"

export function ModeToggle() {
    const { setTheme } = useTheme()
    return (
        <Button onClick={() => setTheme(prev => prev === "light" ? "dark" : "light")
        } variant="outline" size="icon" className="dark:bg-yellow-100 bg-gray-600 hover:bg-gray-900 dark:hover:bg-yellow-900 ">
            <Sun className="h-[1.2rem] w-[1.2rem] scale-100 rotate-0 transition-all text-white dark:scale-0 dark:-rotate-90" />
            <Moon className="absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 transition-all dark:text-yellow-500 dark:scale-100 dark:rotate-0 " />
        </Button>
    )
}
