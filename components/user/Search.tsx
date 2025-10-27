import React from "react";
import { Input } from "../ui/input";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useDebouncedCallback } from 'use-debounce';

const Search = () => {
  const path = usePathname();
  const { replace } = useRouter();
  const searchParams = useSearchParams();

  const handleSearch = useDebouncedCallback((value: string) => {
    const params = new URLSearchParams(searchParams);
    if (value) params.set('search', value);
    else params.delete('search');
    replace(`${path}?${params.toString()}`);
  }, 500);

  return <div className="search">
    <div className="search-input-wrapper">
      <Input
        defaultValue={searchParams.get('search')?.toString()}
        placeholder="Search..."
        className="search-input"
        onChange={(e) => handleSearch(e.target.value)}
      />
    </div>

  </div>;
};

export default Search;
