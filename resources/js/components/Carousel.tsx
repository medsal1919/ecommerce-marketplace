import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface Image {
    id: number;
    thumb: string;
    small: string;
    large: string;
}

interface Props {
    images: Image[];
}

export default function Carousel({ images }: Props) {
    const [selected, setSelected] = useState(0);
    const [isZoomed, setIsZoomed] = useState(false);
    const [zoomPos, setZoomPos] = useState({ x: 0, y: 0 });

    if (!images.length) return (
        <div className="aspect-square bg-muted rounded-2xl flex items-center justify-center">
            <span className="text-muted-foreground">No images</span>
        </div>
    );

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        setZoomPos({ x, y });
    };

    const prev = () => setSelected(i => (i === 0 ? images.length - 1 : i - 1));
    const next = () => setSelected(i => (i === images.length - 1 ? 0 : i + 1));

    return (
        <div className="flex gap-4">

            {/* Thumbnails — على اليسار مثل Amazon */}
            <div className="flex flex-col gap-2 w-20">
                {images.map((image, index) => (
                    <button
                        key={image.id}
                        onClick={() => setSelected(index)}
                        className={`
                            aspect-square rounded-lg overflow-hidden border-2 transition-all
                            ${selected === index
                                ? 'border-primary shadow-md'
                                : 'border-border hover:border-primary/50'
                            }
                        `}
                    >
                        <img
                            src={image.thumb}
                            alt=""
                            className="w-full h-full object-cover"
                        />
                    </button>
                ))}
            </div>

            {/* Main Image */}
            <div className="flex-1 relative">
                <div
                    className="aspect-square rounded-2xl overflow-hidden bg-muted cursor-zoom-in relative"
                    onMouseEnter={() => setIsZoomed(true)}
                    onMouseLeave={() => setIsZoomed(false)}
                    onMouseMove={handleMouseMove}
                >
                    <img
                        src={images[selected].large}
                        alt=""
                        className="w-full h-full object-cover transition-transform duration-200"
                        style={isZoomed ? {
                            transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`,
                            transform: 'scale(2)',
                        } : {}}
                    />
                </div>

                {/* Prev / Next */}
                {images.length > 1 && (
                    <>
                        <button
                            onClick={prev}
                            className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-background/80 backdrop-blur shadow flex items-center justify-center hover:bg-background transition"
                        >
                            <ChevronLeft className="w-4 h-4" />
                        </button>
                        <button
                            onClick={next}
                            className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-background/80 backdrop-blur shadow flex items-center justify-center hover:bg-background transition"
                        >
                            <ChevronRight className="w-4 h-4" />
                        </button>
                    </>
                )}

                {/* Dots */}
                {images.length > 1 && (
                    <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                        {images.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => setSelected(index)}
                                className={`w-1.5 h-1.5 rounded-full transition-all ${
                                    selected === index
                                        ? 'bg-primary w-4'
                                        : 'bg-primary/30'
                                }`}
                            />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}