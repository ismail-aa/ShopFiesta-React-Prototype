import './App.css';

type ProductType = {
    name: string;
    imgUrl: string;
    price: number;
    date: string;
    category: string;
};

const products: ProductType[] = [
    {
        name: "Omen 16 Gaming Laptop",
        imgUrl: "https://cdn.siasat.com/wp-content/uploads/2020/07/hp-omen.jpg",
        price: 1999.99,
        date: "2024-06-01",
        category: "Laptops"
    },
    {
        name: "Running Shoes",
        imgUrl: "https://hips.hearstapps.com/hmg-prod/images/hoka-zinal-13085-1643565794.jpg",
        price: 599.99,
        date: "2024-05-28",
        category: "Footwear"
    },
    {
        name: "Smart Watch",
        imgUrl: "https://www.techinn.com/f/13789/137896730/huawei-gt-2-pro-nebula-smartwatch.jpg",
        price: 749.99,
        date: "2024-06-03",
        category: "Wearables"
    },
    {
        name: "Coffee Maker",
        imgUrl: "https://i5.walmartimages.com/asr/16f77040-27ab-4008-9852-59c900d7a7d9_1.c524f1d9c465e122596bf65f939c8d26.jpeg",
        price: 179.99,
        date: "2024-05-30",
        category: "Home Appliances"
    },
    {
        name: "Bluetooth Speaker",
        imgUrl: "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6356/6356535_sd.jpg",
        price: 59.99,
        date: "2024-06-02",
        category: "Audio"
    }
];

export default function Catalog() {
    return (
        <section>
            <div className="catalog-header">
                <img 
                    src="https://blog.bit.ai/wp-content/uploads/2022/12/mw1920_Product_quality-amico.jpg" 
                    alt="Catalog" 
                />
                <h1>Catalogue de Produits</h1>
            </div>

            <section className="product-list">
                {products.map((product, idx) => (
                    <div key={idx} className="product-card">
                        <img src={product.imgUrl} alt={product.name} />
                        <h2>{product.name}</h2>
                        <p>Price: ${product.price}</p>
                        <p>Category: {product.category}</p>
                        <p>Date: {product.date}</p>
                    </div>
                ))}
            </section>
        </section>
    );
}
