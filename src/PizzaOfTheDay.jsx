import { usePizzaOfTheDay } from './hooks/usePizzaOfTheDay'
import './index.css'

const intl = new Intl.NumberFormat("en-US", { 
    style: 'currency',
    currency: 'BDT'
})

const PizzaOfTheDay = () => {
    const pizzaOfTheDay = usePizzaOfTheDay();

    if(!pizzaOfTheDay) {
        return <div>Loading...</div>
    }

    console.log(pizzaOfTheDay);

    return (
        <div className="pizza-of-the-day">
            <h2>Pizza of the Day</h2>
            <div>
                <div className="pizza-of-the-day-info text-black">
                    <h3 className='text-black'>{pizzaOfTheDay.name}</h3>
                    <p className='text-black'>{pizzaOfTheDay.description}</p>
                    <img src={pizzaOfTheDay.image} alt={pizzaOfTheDay.name} width={200} height={200} />
                    <p className="pizza-of-the-day-price text-black">
                        From: {pizzaOfTheDay.sizes && pizzaOfTheDay.sizes.S ? intl.format(pizzaOfTheDay.sizes.S) : "Price unavailable"}
                    </p>
                </div>
            </div>
        </div>
    )
}

export default PizzaOfTheDay;