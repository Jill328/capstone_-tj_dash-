
import { Link } from "react-router-dom"


export default function ShopperHistory() {
    const orders = [{ id: "S-201" }, { id: "H-648" }];
    return (
        <section>
            <h2>Past Purchases</h2>
            <ul>
                {orders.map(o => (
                    <li key={o.id}>
                        <Link to={`/shopper/order/${o.id}`}>Order {o.id}</Link>
                    </li>
                ))}
            </ul>
            
        </section>
    );
}