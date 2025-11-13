import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import React from 'react'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { lastActiveOptions } from '@/constants';

const LastActiveSelect = () => {
    const path = usePathname();
    const searchParams = useSearchParams();
    const { replace } = useRouter();

    const handleSelect = (value: any) => {
        const params = new URLSearchParams(searchParams);
        if (!value || value === 'all')
            params.delete('inactive_days');
        else
            params.set('inactive_days', value);
        replace(`${path}?${params.toString()}`);
    };

    return (
        <Select onValueChange={handleSelect}>
            <SelectTrigger className="sort-select">
                <SelectValue placeholder="Last active" />
            </SelectTrigger>
            <SelectContent className="sort-select-content">
                <SelectItem
                    className="shad-select-item"
                    value="all"
                >
                    Last active
                </SelectItem>
                {lastActiveOptions.map((item: any) => (
                    <SelectItem
                        key={item.value}
                        className="shad-select-item"
                        value={item.value}
                    >
                        {item.label}
                    </SelectItem>
                ))}
            </SelectContent>
        </Select>
    );
}

export default LastActiveSelect