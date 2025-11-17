import React, { useEffect } from 'react'
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '../ui/form'
import { Input } from '../ui/input'
import { Control, useWatch } from 'react-hook-form';
import { reminder_channels } from '@/constants';
import { DropdownMenuCheckboxItem } from '../ui/dropdown-menu';
import { Checkbox } from '../ui/checkbox';
import { Label } from '../ui/label';
import { AlertThresholdField } from './AlertThresholdField';

interface ServiceReminderSettingsFormProps {
    control: Control<any>;
    setValue: any;
}

const ReminderSettingsForm = ({ control, setValue }: ServiceReminderSettingsFormProps) => {
    const reminderChannels = useWatch({
        control,
        name: "reminder_channels",
    });

    const isAnyChecked = Array.isArray(reminderChannels) && reminderChannels.length > 0;

    useEffect(() => {
        if (reminderChannels && reminderChannels.length > 0) {
            setValue("alert_thresholds", (current: any) => {
                const val = current == null || current === "" ? 7 : Number(current);
                return isNaN(val) ? 7 : val;
            });
            setValue("reminder_frequency", (current: any) => {
                const val = current == null || current === "" ? 24 : Number(current);
                return isNaN(val) ? 24 : val;
            });
        } else {
            setValue("alert_thresholds", null);
            setValue("reminder_frequency", null);
        }
    }, [reminderChannels, setValue]);

    return (
        <div className="flex flex-col gap-8">
            <FormField
                control={control}
                name="reminder_channels"
                render={({ field }) => (
                    <FormItem>
                        <div className="flex flex-col justify-center rounded-xl border border-light-300 py-2 px-5 shadow-drop-1 bg-white">
                            <FormLabel className="shad-form-label">Reminder Channels</FormLabel>
                            <FormControl>
                                <div className="flex flex-col gap-2 mt-2">
                                    {reminder_channels.map((channel) => {
                                        const checked = field.value?.includes(channel.value)
                                        return (
                                            <div key={channel.value} className="flex items-center gap-3">
                                                <Checkbox
                                                    id={`reminder-channel-${channel.value}`}
                                                    checked={checked}
                                                    onCheckedChange={(isChecked) => {
                                                        if (isChecked) {
                                                            field.onChange([...(field.value || []), channel.value])
                                                        } else {
                                                            field.onChange(field.value?.filter((v: any) => v !== channel.value))
                                                        }
                                                    }}
                                                />
                                                <Label htmlFor={`reminder-channel-${channel.value}`}>{channel.label}</Label>
                                            </div>
                                        )
                                    })}
                                </div>
                            </FormControl>
                        </div>
                        <FormMessage className="shad-form-message" />
                    </FormItem>
                )}
            />

            {
                isAnyChecked && <div className="flex gap-5 w-full">
                    <FormField
                        control={control}
                        name="alert_thresholds"
                        render={({ field }) => (
                            <FormItem className='w-1/2'>
                                <div className="shad-form-item bg-white">
                                    <FormLabel className="shad-form-label">Reminder Before Expiry (Day)</FormLabel>
                                    <Input
                                        type='number'
                                        min={1}
                                        max={30}
                                        placeholder="Enter alert thresholds"
                                        className="shad-input"
                                        {...field}
                                        value={Number(field.value) ?? 7}
                                    />
                                </div>
                                <FormMessage className="shad-form-message" />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={control}
                        name="reminder_frequency"
                        render={({ field }) => (
                            <FormItem className='w-1/2'>
                                <div className="shad-form-item bg-white">
                                    <FormLabel className="shad-form-label">Reminder Frequency (Hours)</FormLabel>
                                    <FormControl>
                                        <Input
                                            type='number'
                                            min={1}
                                            max={168}
                                            placeholder="Enter reminder frequency"
                                            className="shad-input"
                                            {...field}
                                            value={Number(field.value) ?? 24}
                                        />
                                    </FormControl>
                                </div>
                                <FormMessage className="shad-form-message" />
                            </FormItem>
                        )}
                    />
                </div>
            }
        </div>
    )
}

export default ReminderSettingsForm