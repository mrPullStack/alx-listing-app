import type { ReactNode } from 'react';

export interface ButtonProps {
    variant?: 'primary' | 'secondary' | 'ghost';
    size?: 'sm' | 'md' | 'lg';
    type?: 'button' | 'submit' | 'reset';
    className?: string;
    onClick?: () => void;
    children: ReactNode;
}

export interface CardProps {
    title: string;
    location?: string;
    pricePerNight?: number;
    imageUrl?: string;      // e.g. '/assets/property-1.jpg'
    rating?: number;        // 0 - 5
    beds?: number;
    baths?: number;
    actionLabel?: string;   // e.g. 'Book Now'
    onActionClick?: () => void;
}
