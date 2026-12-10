"use client";

import { useId, type RefObject } from "react";
import { Search, X } from "lucide-react";

type Props = {
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  inputRef: RefObject<HTMLInputElement | null>;
};

export default function DirectorySearch({
  label,
  placeholder,
  value,
  onChange,
  inputRef,
}: Props) {
  const id = useId();

  function clearSearch() {
    onChange("");
    inputRef.current?.focus();
  }

  return (
    <div className="directory-field directory-search-field">
      <label htmlFor={id}>{label}</label>
      <div className="directory-control directory-search">
        <Search className="directory-icon" size={18} aria-hidden />
        <input
          className="field-control"
          id={id}
          ref={inputRef}
          type="search"
          placeholder={placeholder}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={(event) => {
            if (
              event.key !== "Escape" ||
              !value ||
              event.nativeEvent.isComposing
            )
              return;
            event.preventDefault();
            clearSearch();
          }}
        />
        {value && (
          <button
            type="button"
            className="directory-search-clear"
            aria-label="Hapus pencarian"
            onClick={clearSearch}
          >
            <X size={17} aria-hidden />
          </button>
        )}
      </div>
    </div>
  );
}
