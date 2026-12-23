import { useState } from 'react'
import './App.css'
import OrderCalculator from './components/OrderCalculator'
import OrderForm from './components/OrderForm'
import OrderTable from './components/OrderTable'
import { orders } from './orders'

const INITIAL_FILTERS = {
    customer: 'none',
    startDate: '',
    endDate: '',
}


function App() {
    const [values, setValues] = useState(INITIAL_FILTERS)
    const uniqueCustomers = new Set(orders.map((order) => order.customer))

    const onChange = (e) => {
        const {name, value} = e.target
        setValues((prev) => ({...prev, [name]: value}))
    }

    const dateError = values.startDate && values.endDate && values.startDate > values.endDate
        ? 'Start date cannot be after end date.'
        : ''

    const filteredOrders = dateError
        ? []
        : orders.filter((order) => {
            const customerMatches =
                values.customer === 'none' || order.customer === values.customer
            const orderCompleted = order.status === 'completed'
            const orderDate = order.createdAt.slice(0, 10)
            const startMatches = !values.startDate || orderDate >= values.startDate
            const endMatches = !values.endDate || orderDate <= values.endDate

            return customerMatches && startMatches && endMatches && orderCompleted
        })

    return (
        <main>
            <h1>Orders</h1>
            <OrderCalculator orders={filteredOrders} />
            <OrderTable orders={filteredOrders} />
            <OrderForm
                values={values}
                uniqueCustomers={uniqueCustomers}
                onChange={onChange}
                dateError={dateError}
            />
        </main>
    )
}

export default App
