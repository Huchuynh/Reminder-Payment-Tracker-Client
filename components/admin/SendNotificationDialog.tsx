import React, { useEffect, useState } from 'react'
import Autocomplete from '@mui/material/Autocomplete';
import { DialogContent, DialogFooter, DialogHeader, DialogTitle } from "../ui/dialog";
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import TextField from '@mui/material/TextField';
import { Label } from '../ui/label';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '../ui/form';
import { Textarea } from '../ui/textarea';
import { useForm } from 'react-hook-form';
import z from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Account } from '@/models/account';
import { accountApi } from '@/api/account';
import Image from 'next/image';
import { notificationApi } from '@/api/notification';
import toast from 'react-hot-toast';

interface SendNotificationDialogProps {
    setIsModalOpen: (isOpen: boolean) => void;
}


const authFormSchema = () => {
    return z.object({
        recipients: z.array(z.string().email()).min(1, "At least one recipient is required"),
        message: z.string().min(5, "Message must be at least 5 characters long"),
    });
};

const SendNotificationDialog = ({ setIsModalOpen }: SendNotificationDialogProps) => {
    const [listAccounts, setListAccounts] = useState([]);
    const [isLoading, setIsLoading] = useState(false);

    const formSchema = authFormSchema();
    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            recipients: [],
            message: "",
        },
    });

    const onSubmit = async (values: z.infer<typeof formSchema>) => {
        setIsLoading(true);
        try {
            const response = await notificationApi.sendMessageToEmails({
                recipients: values.recipients,
                message: values.message,
            });

            toast.success(response.message ?? "Notification sent successfully");
            setIsModalOpen(false);
        } catch (error) {
            console.log(error);
            toast.error("Failed to send notification");
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        // Fetch selectable accounts
        const fetchAccounts = async () => {
            const response = await accountApi.getSelectableAccounts();
            setListAccounts(response.data);
        };
        fetchAccounts();
    }, [setIsModalOpen]);

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} id='send-notification-form'>
                <DialogContent className="button">
                    <DialogHeader className="flex flex-col gap-3">
                        <DialogTitle className="text-center text-light-100">
                            Send Notification
                        </DialogTitle>

                        <div className='flex flex-col gap-3'>
                            <FormField
                                control={form.control}
                                name="recipients"
                                render={({ field }) => {
                                    return <FormItem>
                                        <div className="flex flex-col justify-center rounded-xl border border-light-300 px-4 py-1 shadow-drop-1 bg-white w-full">
                                            <FormLabel className="shad-form-label">Recipients</FormLabel>
                                            <FormControl>
                                                <Autocomplete
                                                    multiple
                                                    disabled={isLoading}
                                                    id="tags-outlined"
                                                    limitTags={2}
                                                    size="small"
                                                    options={listAccounts}
                                                    getOptionLabel={(option: Account) => option.email}
                                                    onChange={(_, value) => {
                                                        const emails = value.map((account: Account) => account.email);
                                                        field.onChange(emails);
                                                    }}
                                                    filterSelectedOptions
                                                    renderInput={(params) => (
                                                        <TextField
                                                            sx={{
                                                                '& .MuiOutlinedInput-root': {
                                                                    '& fieldset': { border: 'none' }, // bỏ viền mặc định
                                                                    '&:hover fieldset': { border: 'none' },
                                                                    '&.Mui-focused fieldset': { border: 'none' },
                                                                }
                                                            }}
                                                            type="email"
                                                            placeholder="Enter email address"
                                                            {...params}
                                                        />
                                                    )}

                                                />
                                            </FormControl>
                                            <FormMessage className="shad-form-message" />
                                        </div>
                                    </FormItem>
                                }}
                            />

                        </div>

                        <div className='flex flex-col gap-3'>
                            <FormField
                                control={form.control}
                                name="message"
                                render={({ field }) => (
                                    <FormItem>
                                        <div className="flex flex-col justify-center rounded-xl border border-light-300 px-4 py-1 shadow-drop-1 bg-white w-full">
                                            <FormLabel className="shad-form-label">Message</FormLabel>
                                            <FormControl>
                                                <Textarea
                                                    rows={10}
                                                    placeholder="Enter message"
                                                    className="shad-input"
                                                    disabled={isLoading}
                                                    {...field}
                                                />
                                            </FormControl>
                                            <FormMessage className="shad-form-message" />
                                        </div>
                                    </FormItem>
                                )}
                            />
                        </div>
                    </DialogHeader>
                    <DialogFooter className="flex flex-col gap-3 md:flex-row">
                        <Button onClick={() => setIsModalOpen(false)} className="modal-cancel-button">
                            Cancel
                        </Button>
                        <Button className="bg-primary-admin rounded-full hover:bg-primary-admin !mx-0 h-[52px] w-full flex-1" type="submit" form='send-notification-form' disabled={isLoading}>
                            <p className="capitalize ">Send</p>
                            {isLoading && (
                                <Image
                                    src="/assets/icons/loader.svg"
                                    alt="loader"
                                    width={24}
                                    height={24}
                                    className="animate-spin"
                                />
                            )}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </form>
        </Form>
    )
}

export default SendNotificationDialog