"use client"

import * as React from "react"
import { CalendarIcon } from "@radix-ui/react-icons"
import { addDays, addMonths, differenceInCalendarDays, format, subMonths } from "date-fns"
import { DateRange } from "react-day-picker"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover"
import toast from "react-hot-toast"

interface DatePickerWithRangeProps {
    date?: DateRange
    setDate?: (date: DateRange | undefined) => void
    filterByType?: string
    className?: string
}

export function DatePickerWithRange({
    date,
    setDate,
    filterByType,
    className,
}: DatePickerWithRangeProps) {
    return (
        <div className={cn("grid gap-2", className)}>
            <Popover>
                <PopoverTrigger asChild className={className}>
                    <Button
                        id="date"
                        variant={"outline"}
                        className={cn(
                            "w-full justify-start text-left font-normal",
                            !date && "text-muted-foreground"
                        )}
                    >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {date?.from ? (
                            date.to ? (
                                <>
                                    {format(date.from, "LLL dd, y")} -{" "}
                                    {format(date.to, "LLL dd, y")}
                                </>
                            ) : (
                                format(date.from, "LLL dd, y")
                            )
                        ) : (
                            <span>Pick a date</span>
                        )}
                    </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                        initialFocus
                        mode="range"
                        defaultMonth={date?.from}
                        selected={date}
                        onSelect={(selected) => {
                            if (selected?.from && selected.to && filterByType === "day") {
                                const diff = differenceInCalendarDays(selected.to, selected.from)
                                if (diff > 30) {
                                    toast.error("You can only select a range of maximum 1 month")
                                    return
                                }
                            }
                            setDate?.(selected)
                        }}
                        numberOfMonths={2}
                        disabled={(day) => {
                            const isFuture = day > addDays(new Date(), 0)
                            return isFuture
                        }}
                    />
                </PopoverContent>
            </Popover>
        </div>
    )
}