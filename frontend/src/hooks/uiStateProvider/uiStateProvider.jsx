import { createContext, useContext, useState, useEffect, useCallback, useMemo } from "react";

const UIStateContext = createContext(null);

export function UIStateProvider({ children }) {
    const [activeUIState, setActiveUIState] = useState(null);

    // Open a UI state
    const open = useCallback((name) => {
        setActiveUIState(name);
    }, []);

    // Close a UI state
    const close = useCallback((name) => {
        setActiveUIState((prev) => {
            // Close only if the requested name matches
            if (name && prev !== name) {
                return prev;
            }

            return null;
        });
    }, []);

    // Toggle a UI state
    const toggle = useCallback((name) => {
        setActiveUIState((prev) => (
            prev === name ? null : name
        ));
    }, []);

    // Check whether a UI state is active
    const isOpen = useCallback((name) => {
        return activeUIState === name;
    }, [activeUIState]);

    const value = useMemo(() => ({
        activeUIState,
        open,
        close,
        toggle,
        isOpen,
    }), [
        activeUIState,
        open,
        close,
        toggle,
        isOpen,
    ]);

    return (
        <UIStateContext.Provider value={value}>
            {children}
        </UIStateContext.Provider>
    );
}

export function useUIState() {
    const context = useContext(UIStateContext);

    if (context === null) {
        throw new Error(
            "useUIState must be used inside UIStateProvider"
        );
    }

    return context;
}