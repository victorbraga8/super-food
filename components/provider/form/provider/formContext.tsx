
import { createContext, useContext } from "react"
import { useForm, UseFormReturn } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { formSchema } from "../../validation/form"
import { FormValues } from "../../types"
import { onSubmit } from "../functions/index"

type ExtendedForm = UseFormReturn<FormValues> & {
    onSubmit: (values: FormValues) => void;
};

const FormContext = createContext<ExtendedForm | null>(null);

export function FormProvider({ children }: { children: React.ReactNode }) {
    const form = useForm<FormValues>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            username: "",
        },
    })

    return <FormContext.Provider value={{ ...form, onSubmit }}>{children}</FormContext.Provider>
}

export function useFormContext() {
    const context = useContext(FormContext)
    if (!context) throw new Error("useFormContextSafe must be used within FormProvider")
    return context
}
