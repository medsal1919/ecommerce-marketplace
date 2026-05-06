import ProductItem from '@/components/ProductItem'
import StoreNavbar from '@/components/store-navbar'
import { Head } from '@inertiajs/react'

export default function Index({ products }: any) {

    return (
        <>
        
       
        <Head title="Products " />

        <div className="min-h-screen bg-background">
            <StoreNavbar />

            <h1 className="text-3xl m-2.5 font-bold mb-8">
                Products
            </h1>

            <div className="grid grid-cols-3 m-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">

                {products.data.map((product: any) => (
                    <ProductItem
                        key={product.id}
                        product={product}
                    />
                ))}

            </div>

        </div>
         </>
    )
}