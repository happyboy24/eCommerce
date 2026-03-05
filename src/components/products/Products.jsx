import React from 'react'
import { useGetAllProductsQuery } from '../../apis/ProductApi'
import styles from './product.module.css'

const Products = () => {
    const data = useGetAllProductsQuery();
    console.log(data);

    return (
        <div className={styles.productsGrid}>
            {data?.data?.map((product) => (
                <div key={product.id} className={styles.productCard}>
                    <img src={product.image} alt={product.title || 'product'} />
                    <span className={styles.description}>{product.description}</span>
                </div>
            ))}
        </div>
    )
}

export default Products;
