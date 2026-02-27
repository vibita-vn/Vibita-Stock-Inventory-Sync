import React from "react";

/**
 * MappingSection — a card section with title, description, and children.
 * Props:
 *  - title: string
 *  - description: string
 *  - linkText: string (e.g. "What is product variations?")
 *  - linkHref: string
 *  - subdescription: string
 *  - showLearnMore: boolean
 *  - onAddOption: fn
 *  - children: React nodes
 */
export default function MappingSection({
    title,
    description,
    linkText,
    subdescription,
    showLearnMore = false,
    onAddOption,
    children,
}) {
    return (
        <div className="mc-section">
            <div className="mc-section__header">
                <div className="mc-section__header-left">
                    <h3 className="mc-section__title">{title}</h3>
                    {(description || linkText) && (
                        <div className="mc-section__desc-row">
                            {linkText && (
                                <button className="mc-section__learn-more" type="button">
                                    {linkText}
                                </button>
                            )}
                            {subdescription && (
                                <p className="mc-section__desc">{subdescription}</p>
                            )}
                            {!linkText && description && (
                                <p className="mc-section__desc">{description}</p>
                            )}
                        </div>
                    )}
                </div>
                {showLearnMore && (
                    <button className="mc-section__learn-more" type="button">
                        Learn more
                        <svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <circle cx="10" cy="10" r="7" stroke="currentColor" strokeWidth="1.4" />
                            <path d="M10 9v4M10 7h.01" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                        </svg>
                    </button>
                )}
            </div>

            <div className="mc-section__card">
                {children}

                {onAddOption && (
                    <button className="mc-add-btn" type="button" onClick={onAddOption}>
                        <svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.2" />
                            <path d="M8 5v6M5 8h6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                        </svg>
                        Add option
                    </button>
                )}
            </div>
        </div>
    );
}
