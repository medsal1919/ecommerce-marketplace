import { Link, useForm } from '@inertiajs/react';
import { Transition } from '@headlessui/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import InputError from '@/components/input-error';
import { useRef, useState } from 'react';
import { Camera, ExternalLink } from 'lucide-react';

interface Vendor {
    status: string;
    user_id: number;
    store_name: string;
    store_address: string | null;
    cover_image: string | null;
}

export default function VendorForm({ vendor }: { vendor: Vendor }) {
    const { data, setData, post, errors, processing, recentlySuccessful } = useForm({
        store_name:    vendor.store_name,
        store_address: vendor.store_address ?? '',
        cover_image:   null as File | null,
        _method:       'PATCH',
    });

    const [preview, setPreview] = useState<string | null>(vendor.cover_image || null);
    const fileRef = useRef<HTMLInputElement>(null);

    const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        setData('cover_image', file);
        setPreview(URL.createObjectURL(file));
    };

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('vendor.update'), {
            forceFormData: true,
        });
    };

    return (
        <form onSubmit={submit} className="space-y-6">

            <div className="flex items-center justify-between mb-4">
                <p className="text-sm text-muted-foreground">Manage your store details</p>
                <Button variant="outline" size="sm" className="gap-2" asChild>
                    <Link href={route('vendor.show', vendor.user_id)}>
                        <ExternalLink className="w-4 h-4" />
                        View Store
                    </Link>
                </Button>
            </div>

            {/* Cover Image */}
            <div className="grid gap-2">
                <Label>Cover Image</Label>
                <div
                    onClick={() => fileRef.current?.click()}
                    className="relative w-full h-40 rounded-xl border-2 border-dashed border-border hover:border-primary/50 transition-colors cursor-pointer overflow-hidden bg-muted flex items-center justify-center"
                >
                    {preview ? (
                        <>
                            <img
                                src={preview}
                                alt="Cover"
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center">
                                <Camera className="w-8 h-8 text-white" />
                            </div>
                        </>
                    ) : (
                        <div className="flex flex-col items-center gap-2 text-muted-foreground">
                            <Camera className="w-8 h-8" />
                            <span className="text-sm">Click to upload cover image</span>
                        </div>
                    )}
                </div>
                <input
                    ref={fileRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={onFileChange}
                />
                <InputError message={errors.cover_image} />
            </div>

            {/* Store Name */}
            <div className="grid gap-2">
                <Label htmlFor="store_name">Store Name</Label>
                <Input
                    id="store_name"
                    value={data.store_name}
                    onChange={e => setData('store_name', e.target.value)}
                    required
                    placeholder="My Awesome Store"
                />
                <InputError message={errors.store_name} />
            </div>

            {/* Store Address */}
            <div className="grid gap-2">
                <Label htmlFor="store_address">Store Address</Label>
                <Input
                    id="store_address"
                    value={data.store_address}
                    onChange={e => setData('store_address', e.target.value)}
                    placeholder="123 Main St, City"
                />
                <InputError message={errors.store_address} />
            </div>

            {/* Submit */}
            <div className="flex items-center gap-4">
                <Button disabled={processing}>Update</Button>

                <Transition
                    show={recentlySuccessful}
                    enter="transition ease-in-out"
                    enterFrom="opacity-0"
                    leave="transition ease-in-out"
                    leaveTo="opacity-0"
                >
                    <p className="text-sm text-neutral-600">Saved</p>
                </Transition>
            </div>
        </form>
    );
}