/**
 * Makes the browser's Back button close a modal instead of leaving the page.
 *
 * @remarks
 * Opening adds a history entry, and Back pops it, which runs `close()`. Closing by hand
 * must go through `requestClose()`, which pops that same entry, so history stays balanced.
 *
 * @example
 * ```ts
 * const { pushOnOpen, requestClose } = backDismiss({ key, isOpen, close });
 * // Call pushOnOpen() right after showing the modal.
 * // Use requestClose() for the ✕, backdrop, Esc and select handlers.
 * ```
 *
 * @param opts - How to identify, check and close the modal.
 * @returns `pushOnOpen` and `requestClose`, to call as in the example.
 */
export function backDismiss(opts: {
    /** Unique key that identifies the modal in the history state. */
    key: string;
    /** Whether the modal is open right now. */
    isOpen: () => boolean;
    /** Hides the modal. Also runs on a Back press. */
    close: () => void;
}): { pushOnOpen: () => void; requestClose: () => void } {
    window.addEventListener("popstate", () => {
        if (opts.isOpen()) {
            opts.close();
        }
    });

    return {
        /** Adds the history entry that Back will pop. */
        pushOnOpen(): void {
            history.pushState({ [opts.key]: true }, "");
        },
        /** Closes the modal, and removes its history entry if that is on top. */
        requestClose(): void {
            // If our entry is on top, go back so it's removed; popstate runs close().
            if (history.state && history.state[opts.key]) {
                history.back();
            } else {
                opts.close();
            }
        },
    };
}
