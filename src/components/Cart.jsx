import '../index.css'

const intl = new Intl.NumberFormat("en-US", { 
    style: 'currency',
    currency: 'BDT'
})

export default function Cart({cart, checkout}){
    let total = 0;
    for(let i = 0; i < cart.length; i++){
        const current = cart[i];
        total += current.pizza.sizes[current.size];
    }

    return (
        <div className="cart">
            <h2>Cart</h2>
            <ul>
                {
                    cart.map((item, index) => (
                        <li key={index}>
                            <span className="type text-black">{item.pizza.name} | </span>
                            <span className="size text-black">{item.size} | </span>
                            <span className="price text-black">{item.price}</span>
                        </li>
                    ))
                }
            </ul>
            <p className='text-black'>Total: {intl.format(total)}</p>
            <button onClick={checkout}>Checkout</button>
        </div>
    )
}