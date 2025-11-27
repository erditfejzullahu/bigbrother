"use client";

import React, { createContext, useContext, useState, useCallback, ReactNode } from "react";
import CustomDialog from "@/components/CustomDialog";

interface DialogContextType {
    showAlert: (message: string, title?: string) => void;
}

const DialogContext = createContext<DialogContextType | undefined>(undefined);

export function DialogProvider({ children }: { children: ReactNode }) {
    const [isOpen, setIsOpen] = useState(false);
    const [message, setMessage] = useState("");
    const [title, setTitle] = useState<string | undefined>(undefined);

    const showAlert = useCallback((msg: string, t?: string) => {
        setMessage(msg);
        setTitle(t);
        setIsOpen(true);
    }, []);

    const closeDialog = useCallback(() => {
        setIsOpen(false);
    }, []);

    return (
        <DialogContext.Provider value={{ showAlert }}>
            {children}
            <CustomDialog
                isOpen={isOpen}
                onClose={closeDialog}
                message={message}
                title={title}
            />
        </DialogContext.Provider>
    );
}

export function useDialog() {
    const context = useContext(DialogContext);
    if (context === undefined) {
        throw new Error("useDialog must be used within a DialogProvider");
    }
    return context;
}
