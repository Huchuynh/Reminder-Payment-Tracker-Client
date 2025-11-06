import React from 'react'
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '../ui/form'
import { Input } from '../ui/input'
import { Control } from 'react-hook-form';
import { reminder_channels } from '@/constants';
import { DropdownMenuCheckboxItem } from '../ui/dropdown-menu';
import { Checkbox } from '../ui/checkbox';
import { Label } from '../ui/label';
import { AlertThresholdField } from './AlertThresholdField';

interface ServiceReminderSettingsFormProps {
    control: Control<any>;
}

const ReminderSettingsForm = ({ control }: ServiceReminderSettingsFormProps) => {
    return (
        <div className="space-x-3 flex gap-5">
            <div className="flex flex-col gap-5 w-1/2">
                <FormField
                    control={control}
                    name="reminder_frequency"
                    render={({ field }) => (
                        <FormItem>
                            <div className="shad-form-item bg-white">
                                <FormLabel className="shad-form-label">Reminder Frequency (Hours)</FormLabel>
                                <FormControl>
                                    <Input
                                        type='number'
                                        min={0}
                                        max={168}
                                        placeholder="Enter reminder frequency"
                                        className="shad-input"
                                        {...field}
                                    />
                                </FormControl>
                            </div>
                            <FormMessage className="shad-form-message" />
                        </FormItem>
                    )}
                />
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
            </div>
            <FormField
                control={control}
                name="alert_thresholds"
                render={({ field }) => (
                    <FormItem className="w-1/2">
                        <div className="flex flex-col justify-center rounded-xl border border-light-300 py-2 px-5 shadow-drop-1 bg-white">
                            <FormLabel className="shad-form-label mb-2">Reminder Before Expiry (Day)</FormLabel>
                            <Input
                                type='number'
                                min={0}
                                max={30}
                                placeholder="Enter alert thresholds"
                                className="shad-input"
                                {...field}
                            />
                        </div>
                        <FormMessage className="shad-form-message" />
                    </FormItem>
                )}
            />
        </div>
    )
}

export default ReminderSettingsForm