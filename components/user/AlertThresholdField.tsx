import { Control, useFieldArray, Controller } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { X } from "lucide-react";

type Props = {
    control: Control<any>;
    name: string;
    label?: string;
};

export function AlertThresholdField({ control, name }: Props) {
    const { fields, append, remove } = useFieldArray({
        control,
        name,
    });

    return (
        <div className="space-y-2">

            {fields.map((field, index) => (
                <Controller
                    key={field.id}
                    control={control}
                    name={`${name}.${index}`}
                    render={({ field }) => (
                        <div className="flex items-center gap-2">
                            <Input
                                type="number"
                                min={1}
                                max={7}
                                placeholder="Enter days..."
                                {...field}
                                className="shad-input"
                                onChange={(e) => field.onChange(Number(e.target.value))}
                            />
                            <span className="text-sm text-muted-foreground">days</span>
                            <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                onClick={() => remove(index)}
                            >
                                <X className="w-4 h-4" />
                            </Button>
                        </div>
                    )}
                />
            ))}

            <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => append(1)}
            >
                + Add Threshold
            </Button>
        </div>
    );
}
