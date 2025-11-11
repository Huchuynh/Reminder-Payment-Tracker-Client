"use client";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn, formatDateString } from "@/lib/utils";
import {
  addMonths,
  endOfDay,
  endOfMonth,
  endOfWeek,
  format,
  isEqual,
  isValid,
  startOfDay,
  startOfMonth,
  startOfWeek,
  subDays,
  subMonths,
} from "date-fns";
import { enUS, vi, type Locale } from "date-fns/locale";
import { CalendarIcon, CheckIcon, ChevronRightIcon } from "lucide-react";
import * as React from "react";
import { DateTimeInput } from "./date-time-input";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { dateRangesMode, PRESETS } from "@/constants";
import toast from "react-hot-toast";

const formatDateTime = (
  date: Date | undefined,
  locale: Locale = enUS,
): string => {
  if (!date || !isValid(date)) return "Select date";
  return format(date, "PPP p", { locale });
};

const getDateAdjustedForTimezone = (
  dateInput: Date | string | undefined,
): Date | undefined => {
  if (!dateInput) return undefined;
  if (typeof dateInput === "string") {
    const parts = dateInput.split("-").map((part) => Number.parseInt(part, 10));
    return new Date(parts[0], parts[1] - 1, parts[2]);
  }
  return new Date(dateInput);
};

export const DateTimeRangePicker: React.FC<DateTimeRangePickerProps> = ({
  initialDateFrom,
  initialDateTo,
  onUpdate,
  align = "center",
  locale = enUS,
  className,
  mode = dateRangesMode.FILTER,
  isDisabled = false,
}) => {
  const path = usePathname();
  const searchParams = useSearchParams();
  const { replace } = useRouter();

  const [isOpen, setIsOpen] = React.useState(false);
  const [range, setRange] = React.useState<DateTimeRange>({
    from: getDateAdjustedForTimezone(initialDateFrom),
    to: getDateAdjustedForTimezone(initialDateTo),
  });

  const openedRangeRef = React.useRef<DateTimeRange>(range);
  const [selectedPreset, setSelectedPreset] = React.useState<
    string | undefined
  >(undefined);
  const [calendarMonths, setCalendarMonths] = React.useState<[Date, Date]>([
    new Date(),
    addMonths(new Date(), 1),
  ]);

  const getPresetRange = React.useCallback(
    (presetName: string): DateTimeRange => {
      const now = new Date();
      const today = startOfDay(now);
      const endToday = endOfDay(now);

      switch (presetName) {
        case "today":
          return { from: today, to: endToday };
        case "yesterday": {
          const yesterday = subDays(today, 1);
          return { from: yesterday, to: endOfDay(yesterday) };
        }
        case "last7":
          return { from: subDays(today, 6), to: endToday };
        case "last14":
          return { from: subDays(today, 13), to: endToday };
        case "last30":
          return { from: subDays(today, 29), to: endToday };
        case "thisWeek":
          return {
            from: startOfWeek(today, { weekStartsOn: 0 }),
            to: endToday,
          };
        case "lastWeek": {
          const lastWeekStart = startOfWeek(subDays(today, 7), {
            weekStartsOn: 0,
          });
          const lastWeekEnd = endOfWeek(lastWeekStart, { weekStartsOn: 0 });
          return {
            from: lastWeekStart,
            to: lastWeekEnd,
          };
        }
        case "thisMonth":
          return {
            from: startOfMonth(today),
            to: endToday,
          };
        case "lastMonth": {
          const lastMonth = subMonths(today, 1);
          return {
            from: startOfMonth(lastMonth),
            to: endOfMonth(lastMonth),
          };
        }
        default:
          throw new Error(`Unknown date range preset: ${presetName}`);
      }
    },
    [],
  );

  const setPreset = (preset: string): void => {
    const newRange = getPresetRange(preset);
    setRange(newRange);
    setSelectedPreset(preset);
    if (newRange.from) {
      setCalendarMonths([newRange.from, addMonths(newRange.from, 1)]);
    }
  };

  const checkPreset = React.useCallback(() => {
    if (!range.from || !range.to) return;

    for (const preset of PRESETS) {
      const presetRange = getPresetRange(preset.name);
      if (
        isEqual(startOfDay(range.from), startOfDay(presetRange.from!)) &&
        isEqual(endOfDay(range.to), endOfDay(presetRange.to!))
      ) {
        setSelectedPreset(preset.name);
        return;
      }
    }
    setSelectedPreset(undefined);
  }, [range, getPresetRange]);

  const resetValues = (): void => {
    setRange({
      from: getDateAdjustedForTimezone(initialDateFrom),
      to: getDateAdjustedForTimezone(initialDateTo),
    });
    setSelectedPreset(undefined);
    setCalendarMonths([new Date(), addMonths(new Date(), 1)]);
  };

  React.useEffect(() => {
    checkPreset();
  }, [checkPreset]);

  const PresetButton = ({
    preset,
    label,
    isSelected,
  }: {
    preset: string;
    label: string;
    isSelected: boolean;
  }) => (
    <Button
      className={cn("justify-start", isSelected && "bg-muted")}
      variant="ghost"
      onClick={() => setPreset(preset)}
    >
      <CheckIcon
        className={cn("mr-2 h-4 w-4", isSelected ? "opacity-100" : "opacity-0")}
      />
      {label}
    </Button>
  );

  const areRangesEqual = (a?: DateTimeRange, b?: DateTimeRange): boolean => {
    if (!a || !b) return a === b;
    return (
      isEqual(a.from || new Date(), b.from || new Date()) &&
      isEqual(a.to || new Date(), b.to || new Date())
    );
  };

  React.useEffect(() => {
    if (isOpen) {
      openedRangeRef.current = range;
    }
  }, [isOpen, range]);

  const handleFromDateTimeChange = (date: Date) => {
    setRange((prev) => ({ ...prev, from: date }));
  };

  const handleToDateTimeChange = (date: Date) => {
    setRange((prev) => ({ ...prev, to: date }));
  };

  const handleFilterChange = ({ range }: { range: DateTimeRange }) => {
    const params = new URLSearchParams(searchParams);
    if (range.from) params.set('start_date', formatDateString(range.from));
    else params.delete('start_date');
    if (range.to) params.set('end_date', formatDateString(range.to));
    else params.delete('end_date');

    replace(`${path}?${params.toString()}`);
  }

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild className="shad-no-focus h-11 w-full rounded-[8px] border-transparent bg-white !shadow-sm sm:w-[400px]">
        <Button
          variant="outline"
          className={cn(
            "w-full sm:w-[300px] justify-start text-left text-[11px] font-normal text-wrap",
            className,
          )}
          disabled={isDisabled}
        >
          <CalendarIcon className="mr-2 h-4 w-4" />
          {formatDateTime(range.from, locale)}
          {range.to && (
            <>
              <span className="mx-1">—</span>
              {formatDateTime(range.to, locale)}
            </>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align={align} sideOffset={4}>
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Calendar Section */}
          <div className="space-y-4 p-4 flex gap-5">
            <div className="hidden lg:flex space-x-4">
              {/* Two calendars side by side for desktop */}
              <Calendar
                mode="range"
                selected={range}
                onSelect={(newRange) =>
                  newRange && setRange(newRange as DateTimeRange)
                }
                month={calendarMonths[0]}
                onMonthChange={(month) =>
                  setCalendarMonths([month, addMonths(month, 1)])
                }
                className="border rounded-md"
                disabled={(date) => mode === dateRangesMode.FORM && date < new Date()}
              />
              <Calendar
                mode="range"
                selected={range}
                onSelect={(newRange) =>
                  newRange && setRange(newRange as DateTimeRange)
                }
                month={calendarMonths[1]}
                onMonthChange={(month) =>
                  setCalendarMonths([subMonths(month, 1), month])
                }
                className="border rounded-md"
                disabled={(date) => mode === dateRangesMode.FORM && date < new Date()}
              />
            </div>

            {/* Single calendar for mobile */}
            <div className="lg:hidden">
              <Calendar
                mode="range"
                selected={range}
                onSelect={(newRange) =>
                  newRange && setRange(newRange as DateTimeRange)
                }
                className="border rounded-md"
                disabled={(date) => date < new Date()}
              />
            </div>

            <div className="flex flex-col justify-between items-center">
              <DateTimeInput
                value={range.from}
                onChange={handleFromDateTimeChange}
                label="Start"
              />
              {/* <ChevronRightIcon className="mx-2 h-4 w-4" /> */}
              <DateTimeInput
                value={range.to}
                onChange={handleToDateTimeChange}
                label="End"
              />
            </div>
          </div>

          {/* Presets Section */}
          <div className="lg:border-l lg:pl-4 space-y-2 p-4">
            <h3 className="font-medium text-sm">Presets</h3>
            <div className="grid grid-cols-2 lg:grid-cols-1 gap-1">
              {PRESETS.map((preset) => (
                <PresetButton
                  key={preset.name}
                  preset={preset.name}
                  label={preset.label}
                  isSelected={selectedPreset === preset.name}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-end gap-2 p-4 border-t">
          <Button
            variant="ghost"
            onClick={() => {
              setIsOpen(false);
              resetValues();
              const params = new URLSearchParams(searchParams);
              params.delete('start_date');
              params.delete('end_date');
              replace(`${path}?${params.toString()}`);
            }}
          >
            Cancel
          </Button>
          <Button
            onClick={() => {
              if (!range.from || !range.to) {
                toast.error("Please select both start and end dates.");
                return;
              }

              if (range.from && range.to && range.from.getTime() === range.to.getTime()) {
                toast.error("Start and End date cannot be the same.");
                return;
              }

              if (range.from && range.to && range.from > range.to) {
                toast.error("End date must be later than Start date.");
                return;
              }

              setIsOpen(false);
              mode === dateRangesMode.FILTER ?
                handleFilterChange({ range })
                : onUpdate?.({ range });
            }}
          >
            Update
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
};

DateTimeRangePicker.displayName = "DateTimeRangePicker";
