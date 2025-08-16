export interface CardProps {
    title: string;
    location: string;
    price: string;
    rating: number;
    reviews?: number;
    guests: number;
    beds: number;
    baths: number;
    image: string;
    badge?: string;
}

export interface ButtonProps {
    label: string;
    onClick?: () => void;
    variant?: "primary" | "secondary";
}
