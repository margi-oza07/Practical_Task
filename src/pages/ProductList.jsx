import { useEffect } from "react";
import {useDispatch, useSelector} from "react-redux";
import { deleteProduct, fetchProducts } from "../features/products/productSlice";

function ProductList() {
    const dispatch = useDispatch();

    const { items, loading } = useSelector(
        (state) => state.products
    );

    useEffect(() => {
        dispatch(fetchProducts());
    }, []);

    if (loading) return <h1>Loding...</h1>;

    return(
        <div>
            <h1>Products</h1>

            <h3>Total Records: {items.length}</h3>

            <table border="1">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Title</th>
                        <th>Price</th>
                        <th>Delete</th>
                    </tr>
                </thead>

                <tbody>
                    {items.map((product) => (
                        <tr key={product.id}>
                            <td>{product.id}</td>
                            <td>{product.title}</td>
                            <td>{product.price}</td>

                            <td>
                                <button onClick={() => 
                                    dispatch(deleteProduct(product.id))}>
                                        Delete
                                    </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default ProductList;