import { calculateOrderSummary } from '../orderCalculator'

export default function OrderCalculator({ orders = [] }) {
    const summary = calculateOrderSummary(orders)

    return (
        <section className="order-calculator">
            <h2>Order summary</h2>
            <p>Total revenue: ${summary.totalRevenue}</p>
            <p>Top customer: {summary.topCustomer || 'None'}</p>
            <p>Average order value: ${summary.averageOrderValue}</p>
            <p>Unique items: {summary.uniqueItems.join(', ') || 'None'}</p>
            <div>
                <h3>Revenue by category</h3>
                {Object.entries(summary.revenueByCategory).map(([category, revenue]) => (
                    <p key={category}>{category}: ${revenue}</p>
                ))}
            </div>
        </section>
    )
}
