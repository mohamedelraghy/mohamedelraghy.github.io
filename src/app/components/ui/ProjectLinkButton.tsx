import Box from '@mui/material/Box';
import type { ReactNode } from 'react';

import { EASE_OUT } from '@/app/theme';

type ProjectLinkVariant = 'live' | 'code';

interface ProjectLinkButtonProps {
    href: string;
    variant: ProjectLinkVariant;
    children: ReactNode;
}

// Arrow pointing up and to the right: the usual sign for "opens in a new tab".
const ExternalArrowIcon = () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M7 17 17 7" />
        <path d="M8 7h9v9" />
    </svg>
);

// The GitHub mark (octocat silhouette).
const GitHubIcon = () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.19-3.08-.12-.3-.52-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.74.11 3.04.74.8 1.19 1.83 1.19 3.08 0 4.41-2.69 5.38-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
);

/**
 * Pill-shaped link for a project card. "live" is the main action (filled with the accent colour);
 * "code" is the second choice (outlined). Both open in a new tab.
 */
export const ProjectLinkButton = ({ href, variant, children }: ProjectLinkButtonProps) => {
    const isLive = variant === 'live';

    return (
        <Box
            component="a"
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            sx={(theme) => {
                const { accent, ink, line, tile } = theme.palette.portfolio;

                return {
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    minHeight: '36px', // comfortable tap target on phones
                    padding: '0 14px',
                    borderRadius: '999px',
                    border: '1.5px solid',
                    borderColor: isLive ? accent : line,
                    backgroundColor: isLive ? accent : tile,
                    color: isLive ? '#ffffff' : ink,
                    fontSize: '13px',
                    fontWeight: 600,
                    lineHeight: 1,
                    textDecoration: 'none',
                    whiteSpace: 'nowrap',
                    transition: `transform .2s ${EASE_OUT}, background-color .2s, border-color .2s, box-shadow .2s`,
                    '&:hover': {
                        transform: 'translateY(-2px)',
                        boxShadow: '0 6px 16px -8px rgba(12, 10, 9, 0.35)',
                        ...(isLive ? { backgroundColor: '#047857', borderColor: '#047857' } : { borderColor: ink })
                    },
                    '&:active': { transform: 'translateY(0)' }
                };
            }}
        >
            {isLive ? <ExternalArrowIcon /> : <GitHubIcon />}
            {children}
        </Box>
    );
};
