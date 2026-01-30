import { useState, useEffect, useDebugValue } from 'react';

export const usePizzaOfTheDay = () => {
    const [pizzaOfTheDay, setPizzaOfTheDay] = useState(null);
    useDebugValue(pizzaOfTheDay ? `${pizzaOfTheDay.id}` : "loading...");

    useEffect(() => {
        async function fetchPOTD() {
            const response = await fetch("/api/pizza-of-the-day")
            const res = await response.json();
            setPizzaOfTheDay(res);
        }

        fetchPOTD();
    }, [])

    return pizzaOfTheDay;
}