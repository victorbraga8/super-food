import { useFormContext } from "../../provider/formContext"
import { Button } from "@/components/ui/button"
import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import { onSubmit } from "../../functions"
import { Input } from "@/components/ui/input"

export default function BodyDefaultForm() {
    const form = useFormContext()
    return (
        <>
            <div className="container flex flex-col gap-6">
                <div className="flex flex-col justify-left mx-4">
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                            <div className="mt-4">
                                <FormField
                                    control={form.control}
                                    name="username"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Username</FormLabel>
                                            <FormDescription>
                                                This is your public display name.
                                            </FormDescription>
                                            <FormControl>
                                                <Input placeholder="shadcn" {...field} />

                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>
                            <Button type="submit">
                                {form.formState.isSubmitting ? "Submitting..." : "Submit"}
                            </Button>
                        </form>
                    </Form>
                </div>
                {form.getValues("username") && (
                    <div className="mx-4">
                        <p>
                            <strong>Username:</strong> {form.getValues("username")}
                        </p>
                    </div>
                )}
            </div>
        </>

    )
}