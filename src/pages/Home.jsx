import React from "react";
import "../assets/style/Home.css";
import "../assets/style/Home.css";
import { useState, useEffect } from "react";
import { Link } from "react-router";

function Home() {
  //Javascript
  const [products, setProduct] = useState([]);
  //វាជា string មិនមានទិន្នន័យទេ សម្គាល់ useState("")
  const [error, setError] = useState("");
  //ករណី internet យឺត ដើរវិលៗ ឧ.កំពង់ដំនើរការ ឬសូមធ្វការរងចាំ
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // console.log('Fetching Data...')
    //create function
    //async គឺរងចាំ
    const fetchData = async () => {
      //បិទសិន

      try {
        const res = await fetch("https://fakestoreapi.com/products"); //json string
        const data = await res.json();
        console.log(data);
        setProduct(data);
      } catch (err) {
        console.log("Error fetching data:", error);
        //name, message and stack
        //error មាន៣
        // setError("Something whent wrong while fetching data ");
        setError(`Page កំពង់មានបញ្ហា។ សូមព្យាយាមម្តងទៀតនៅពេលក្រោយ។`);
      } finally {
        setIsLoading(false);
      }
    };

    //call function
    fetchData();
  }, []);

  if (error) {
    return <h1>{error}</h1>;
  }
  if (isLoading) {
  }

  return (
    <div>
      <div className="hero">
        <div>
          <h3>New Collection</h3>
          <h1>Luary without Labels</h1>
          <p>Explore new-in product and best sellers</p>
          <button>View Collection</button>
        </div>
      </div>

      <div className="product">
        <div className="pro-title">
          <h2>Best Sellers</h2>
          <p>Explore new-in product and best sellers</p>
        </div>

        <div className="container">
          {products.map((pro) => (
            <div className="item">
              <Link
                to={`/products/${pro.id}`}
                key={pro.id}
                className="link"
              >
                <div className="pro-image">
                  <img src={pro.image} alt="" />
                </div>
                <div className="pro-detail">
                  <p className="title">{pro.title}</p>
                  <p className="price">{pro.price}</p>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Home;
