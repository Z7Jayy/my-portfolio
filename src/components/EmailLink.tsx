// src/components/EmailLink.tsx
// Opens a new email addressed to Johnathon.
// Phones go straight to the mail app. On a computer, where many people only use
// webmail, a small menu lets them pick Gmail, Outlook or their mail app.
'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { contact } from '@/data/services';

interface EmailLinkProps {
    subject?: string;
    className?: string;
    children: React.ReactNode;
    'aria-label'?: string;
}

export default function EmailLink({ subject = '', className, children, ...rest }: EmailLinkProps) {
    const [open, setOpen] = useState(false);
    const [copied, setCopied] = useState(false);
    const dialogRef = useRef<HTMLDialogElement>(null);

    const to = encodeURIComponent(contact.email);
    const su = encodeURIComponent(subject);
    const mailto = `mailto:${contact.email}${subject ? `?subject=${su}` : ''}`;

    const options = [
        { name: 'Gmail', href: `https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${su}` },
        { name: 'Outlook', href: `https://outlook.live.com/mail/0/deeplink/compose?to=${to}&subject=${su}` },
    ];

    useEffect(() => {
        if (open) dialogRef.current?.showModal();
    }, [open]);

    const close = () => {
        setOpen(false);
        setCopied(false);
    };

    // Let the browser follow the link before the menu is removed
    const closeAfterClick = () => setTimeout(close, 0);

    const handleClick = (event: React.MouseEvent) => {
        if (window.matchMedia('(pointer: coarse)').matches) return; // phones and tablets: use the mail app
        event.preventDefault();
        setOpen(true);
    };

    const copyAddress = async () => {
        try {
            await navigator.clipboard.writeText(contact.email);
            setCopied(true);
        } catch {
            // Clipboard blocked: the address is shown in the menu, so it can still be selected
        }
    };

    const option =
        'block w-full rounded-lg border border-gray-600 px-4 py-3 text-center font-medium text-gray-100 transition-colors hover:bg-white/10';

    return (
        <>
            <a href={mailto} onClick={handleClick} className={className} {...rest}>
                {children}
            </a>
            {open &&
                createPortal(
                    <dialog
                        ref={dialogRef}
                        aria-label="Choose how to send your email"
                        onClose={close}
                        onClick={(event) => event.target === event.currentTarget && close()}
                        className="m-auto w-[calc(100%-2rem)] max-w-sm rounded-2xl border border-gray-700 bg-gray-900 p-0 text-gray-100 shadow-2xl backdrop:bg-black/70"
                    >
                        <div className="p-6">
                            <h2 className="text-xl font-bold">Email me with</h2>
                            <p className="mt-1 text-sm text-gray-400">{contact.email}</p>
                            <div className="mt-5 space-y-3">
                                {options.map((item) => (
                                    <a
                                        key={item.name}
                                        href={item.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        onClick={closeAfterClick}
                                        className={option}
                                    >
                                        {item.name}
                                    </a>
                                ))}
                                <a href={mailto} onClick={closeAfterClick} className={option}>
                                    My email app
                                </a>
                                <button type="button" onClick={copyAddress} className={option}>
                                    {copied ? 'Address copied' : 'Copy address'}
                                </button>
                            </div>
                            <button
                                type="button"
                                onClick={close}
                                className="mt-4 w-full py-2 text-sm text-gray-400 hover:text-gray-200"
                            >
                                Cancel
                            </button>
                        </div>
                    </dialog>,
                    document.body
                )}
        </>
    );
}
