"use client"
import { FormProvider } from "../provider/formContext"
import BodyDefaultForm from "./body"

export default function DefaultForm() {

    return (
        <>
            <FormProvider>
                <BodyDefaultForm />
            </FormProvider>
        </>
    )
}