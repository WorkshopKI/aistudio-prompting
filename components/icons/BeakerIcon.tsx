
import React from 'react';

export const BeakerIcon: React.FC<{ className?: string }> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 004.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 14.5M14.25 3.104c.251.023.501.05.75.082M19.8 14.5L14.25 10m-4.5 0L5 14.5m9.25-4.5l-4.5 4.5M19.8 14.5l-4.5-4.5m4.5 4.5v2.25c0 1.242-1.008 2.25-2.25 2.25H6.75c-1.242 0-2.25-1.008-2.25-2.25v-2.25m15.36-4.495l-4.5-4.5" />
    </svg>
);
