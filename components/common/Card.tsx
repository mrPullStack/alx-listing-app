import Image from 'next/image';
import Button from './Button';
import type { CardProps } from '../../interfaces';
import { CURRENCY, DEFAULT_IMAGE_PATH } from '../../constants';

export default function Card({
    title,
    location,
    pricePerNight,
    imageUrl,
    rating,
    beds,
    baths,
    actionLabel = 'Details',
    onActionClick,
    }: CardProps) {
    const img = imageUrl || DEFAULT_IMAGE_PATH;

    return (
        <article className="overflow-hidden rounded-2xl border bg-white shadow-sm transition-shadow hover:shadow-md">
        <div className="relative h-48 w-full">
            <Image
            src={img}
            alt={`${title} photo`}
            fill
            className="object-cover"
            priority={false}
            />
        </div>

        <div className="space-y-2 p-4">
            <header className="flex items-start justify-between gap-2">
            <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
            {typeof rating === 'number' && (
                <div className="shrink-0 text-sm text-yellow-600" aria-label={`Rating ${rating} out of 5`}>
                ★ {rating.toFixed(1)}
                </div>
            )}
            </header>

            {location && <p className="text-sm text-gray-600">{location}</p>}

            <div className="flex items-center gap-3 text-sm text-gray-700">
            {typeof beds === 'number' && <span>🛏️ {beds} beds</span>}
            {typeof baths === 'number' && <span>🛁 {baths} baths</span>}
            </div>

            <div className="flex items-center justify-between pt-2">
            {typeof pricePerNight === 'number' ? (
                <p className="text-base font-semibold text-gray-900">
                {CURRENCY} {pricePerNight} <span className="text-sm font-normal text-gray-600">/ night</span>
                </p>
            ) : <span />}

            <Button size="sm" variant="primary" onClick={onActionClick}>
                {actionLabel}
            </Button>
            </div>
        </div>
        </article>
    );
}
