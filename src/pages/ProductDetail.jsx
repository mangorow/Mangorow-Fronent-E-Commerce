import React from 'react'
import { useState, useEffect } from 'react';
import { useParams } from 'react-router';

function ProductDetail() {
    const route = useParams();
    console.log(route);

    const [product, setProduct] = useState({})
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // console.log('Fetching Data...')
        //create function
        const fetchData = async () => {

            try {
                const res = await fetch(`https://fakestoreapi.com/products/${route.id}`);//json string
                const data = await res.json();
                console.log(data);
                setProduct(data);
            } catch (error) {
                console.log('Error fetching data: ', error);
                //name, messsage and stack
                // setError("Something went wrong while fetching data.");
                setError(`Page កំពុងមានបញ្ហា។ សូមព្យាយាមម្តងទៀតនៅពេលក្រោយ។`);
            } finally {
                setIsLoading(false);
            }

        }

        //call function
        fetchData();

    }, []);

    if (error) {
        return <h1>{error}</h1>
    }
    if (isLoading) {
        return <h1>សូមធ្វើការរង់ចាំ...</h1>
    }



    return (
        <div>
            <h1>Product Detail</h1>
            <img src={product.image} alt="" />
            <h2>{product.title}</h2>
            
        </div>
    )
}

export default ProductDetail