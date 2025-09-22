import { useParams } from "react-router-dom";


export default function ShopperOrderDetail () {
    const { id } = useParams();
    return (
        <section>
            <h2>Order {id}</h2>
            <p>Details here</p>
        </section>
    );
}