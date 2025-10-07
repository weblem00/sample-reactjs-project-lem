import { zodResolver } from '@hookform/resolvers/zod';
import React from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../ui/card';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '../ui/form';
import { Input } from '../ui/input';

const formSchema = z.object({
    name: z.string().min(2, { message: "Name must be at least 2 characters." }),
    email: z.string().email({ message: "Please enter a valid email address." }),
});

const ShadcnUIExample = () => {
    const [dropdownValue, setDropdownValue] = React.useState<string>("Select an option");

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: "",
            email: "",
        },
    });

    function onSubmit(values: z.infer<typeof formSchema>) {
        console.log(values);
        alert(JSON.stringify(values, null, 2));
    }

    return (
        <div className="flex flex-col gap-6 max-w-2xl mx-auto p-6">
            <h1 className="text-2xl font-bold mb-4">Shadcn UI Components Example</h1>

            <Card>
                <CardHeader>
                    <CardTitle>Button Examples</CardTitle>
                    <CardDescription>Different variants of Button component</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-4">
                    <Button>Default Button</Button>
                    <Button variant="secondary">Secondary Button</Button>
                    <Button variant="destructive">Destructive Button</Button>
                    <Button variant="outline">Outline Button</Button>
                    <Button variant="ghost">Ghost Button</Button>
                    <Button variant="link">Link Button</Button>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Input Example</CardTitle>
                    <CardDescription>Basic input components</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-4">
                    <Input placeholder="Standard input" />
                    <Input placeholder="Disabled input" disabled />
                    <div className="flex gap-2">
                        <Input placeholder="With button" />
                        <Button>Search</Button>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Dropdown Menu Example</CardTitle>
                    <CardDescription>Interactive dropdown component</CardDescription>
                </CardHeader>
                <CardContent>
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="outline">{dropdownValue}</Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent>
                            <DropdownMenuLabel>Select Option</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem onClick={() => setDropdownValue("Option 1")}>
                                Option 1
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => setDropdownValue("Option 2")}>
                                Option 2
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => setDropdownValue("Option 3")}>
                                Option 3
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Form with Validation</CardTitle>
                    <CardDescription>Example form using React Hook Form and Zod</CardDescription>
                </CardHeader>
                <CardContent>
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                            <FormField
                                control={form.control}
                                name="name"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Name</FormLabel>
                                        <FormControl>
                                            <Input placeholder="Enter your name" {...field} />
                                        </FormControl>
                                        <FormDescription>
                                            This is your display name.
                                        </FormDescription>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="email"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Email</FormLabel>
                                        <FormControl>
                                            <Input placeholder="Enter your email" {...field} />
                                        </FormControl>
                                        <FormDescription>
                                            We'll never share your email with anyone else.
                                        </FormDescription>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <Button type="submit">Submit</Button>
                        </form>
                    </Form>
                </CardContent>
                <CardFooter className="flex justify-between">
                    <Button variant="outline" onClick={() => form.reset()}>Reset</Button>
                    <Button variant="ghost">Cancel</Button>
                </CardFooter>
            </Card>
        </div>
    );
};

export default ShadcnUIExample;