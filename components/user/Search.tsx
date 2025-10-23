import React, { Dispatch, SetStateAction } from "react";
import { Input } from "../ui/input";
import { usePathname, useRouter } from "next/navigation";

const Search = ({
  setSearchInput
}: {
  setSearchInput: Dispatch<SetStateAction<string>>
}) => {
  const path = usePathname();
  const router = useRouter();

  const handleSearch = (value: string) => {
    setSearchInput(value);
  };

  return <div className="search">
    <div className="search-input-wrapper">
      <Input
        // value={query}
        placeholder="Search..."
        className="search-input"
        onChange={(e) => handleSearch(e.target.value)}
      />
    </div>

  </div>;
};

export default Search;
