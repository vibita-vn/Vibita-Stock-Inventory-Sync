import React from "react";

/**
 * FieldMapping — a single field mapping row.
 * Props:
 *  - label: string (e.g. "Search store field")
 *  - selectValue: string
 *  - selectOptions: [{ label, value }]
 *  - onSelectChange: fn
 *  - inputValue: string
 *  - onInputChange: fn
 *  - inputPlaceholder: string
 *  - showSmartSetting: boolean
 *  - showToggle: boolean (Mapping/Fixed value toggle)
 *  - toggleValue: "mapping" | "fixed"
 *  - onToggleChange: fn
 *  - showDetails: boolean
 *  - detailsLabel: string (e.g. "Metafield owner")
 *  - detailsValue: string
 *  - onDetailsChange: fn
 *  - detailsInputPlaceholder: string
 */
export default function FieldMapping({
    label = "Search store field",
    selectValue = "",
    selectOptions = [],
    onSelectChange,
    inputValue = "",
    onInputChange,
    inputPlaceholder = "Column name/ Index (eg:SKU,1 )",
    showSmartSetting = true,
    showToggle = false,
    toggleValue = "mapping",
    onToggleChange,
    showDetails = false,
    detailsLabel = "",
    detailsValue = "",
    onDetailsChange,
    detailsInputPlaceholder = "",
}) {
    return (
        <div className="mc-field">
            {/* Row 1: Select + Smart Setting chip */}
            <div className="mc-field__row">
                <div className="mc-field__select-group">
                    <p className="mc-field__label">{label}</p>
                    <div className="mc-field__select-wrapper">
                        <select
                            className="mc-field__select"
                            value={selectValue}
                            onChange={(e) => onSelectChange?.(e.target.value)}
                        >
                            {selectOptions.map((opt) => (
                                <option key={opt.value} value={opt.value}>
                                    {opt.label}
                                </option>
                            ))}
                        </select>
                        <span className="mc-field__select-icon">
                            <svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M10 14L5 8h10l-5 6z" fill="currentColor" />
                            </svg>
                        </span>
                    </div>
                </div>

                {showSmartSetting && (
                    <button className="mc-field__chip" type="button">
                        <span className="mc-field__chip-content">
                            <svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path
                                    d="M8 10a2 2 0 100-4 2 2 0 000 4z"
                                    stroke="currentColor"
                                    strokeWidth="1.2"
                                />
                                <path
                                    d="M13.36 9.64l.9.52a.5.5 0 01.18.68l-1 1.73a.5.5 0 01-.68.18l-.9-.52a4.4 4.4 0 01-1.12.64v1.05a.5.5 0 01-.5.5h-2a.5.5 0 01-.5-.5v-1.05a4.4 4.4 0 01-1.12-.64l-.9.52a.5.5 0 01-.68-.18l-1-1.73a.5.5 0 01.18-.68l.9-.52a4.5 4.5 0 010-1.28l-.9-.52a.5.5 0 01-.18-.68l1-1.73a.5.5 0 01.68-.18l.9.52a4.4 4.4 0 011.12-.64V3.08a.5.5 0 01.5-.5h2a.5.5 0 01.5.5v1.05a4.4 4.4 0 011.12.64l.9-.52a.5.5 0 01.68.18l1 1.73a.5.5 0 01-.18.68l-.9.52a4.5 4.5 0 010 1.28z"
                                    stroke="currentColor"
                                    strokeWidth="1.2"
                                />
                            </svg>
                            <span>Smart Setting</span>
                        </span>
                        <span className="mc-field__chip-close">
                            <svg viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path
                                    d="M9 3L3 9M3 3l6 6"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    strokeLinecap="round"
                                />
                            </svg>
                        </span>
                    </button>
                )}
            </div>

            {/* Row 2: Text input */}
            <div className="mc-field__input-wrapper">
                <input
                    className="mc-field__input"
                    type="text"
                    placeholder={inputPlaceholder}
                    value={inputValue}
                    onChange={(e) => onInputChange?.(e.target.value)}
                />
                <button className="mc-field__input-icon" type="button" title="Expand">
                    <svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                            d="M10 2h4v4M6 14H2v-4M14 2L9.5 6.5M2 14l4.5-4.5"
                            stroke="currentColor"
                            strokeWidth="1.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                </button>
            </div>

            {/* Optional: Details input (e.g. Metafield owner) */}
            {showDetails && (
                <div className="mc-field__labeled-input">
                    <span className="mc-field__labeled-input-label">{detailsLabel}</span>
                    <div className="mc-field__input-wrapper">
                        <input
                            className="mc-field__input"
                            type="text"
                            placeholder={detailsInputPlaceholder}
                            value={detailsValue}
                            onChange={(e) => onDetailsChange?.(e.target.value)}
                        />
                    </div>
                </div>
            )}

            {/* Optional: Text input for column name */}
            {showDetails && (
                <div className="mc-field__input-wrapper">
                    <input
                        className="mc-field__input"
                        type="text"
                        placeholder={inputPlaceholder}
                        value={inputValue}
                        onChange={(e) => onInputChange?.(e.target.value)}
                    />
                    <button className="mc-field__input-icon" type="button" title="Expand">
                        <svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path
                                d="M10 2h4v4M6 14H2v-4M14 2L9.5 6.5M2 14l4.5-4.5"
                                stroke="currentColor"
                                strokeWidth="1.2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </button>
                </div>
            )}

            {/* Optional: Toggle (Mapping / Fixed value) */}
            {showToggle && (
                <div className="mc-toggle">
                    <button
                        type="button"
                        className={`mc-toggle__btn ${toggleValue === "mapping" ? "mc-toggle__btn--active" : ""}`}
                        onClick={() => onToggleChange?.("mapping")}
                    >
                        Mapping
                    </button>
                    <button
                        type="button"
                        className={`mc-toggle__btn ${toggleValue === "fixed" ? "mc-toggle__btn--active" : ""}`}
                        onClick={() => onToggleChange?.("fixed")}
                    >
                        Fixed value
                    </button>
                </div>
            )}
        </div>
    );
}
