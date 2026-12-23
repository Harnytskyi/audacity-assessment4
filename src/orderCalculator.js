export function calculateOrderSummary(orders = []) {
    const completedOrders = orders.filter((order) => order.status === 'completed')
    const revenueByCategory = {}
    const customerTotals = {}
    const uniqueItemNames = new Set()
    let totalRevenue = 0

    completedOrders.forEach((order) => {
        let orderTotal = 0

        ;(order.items || []).forEach((item) => {
            const itemRevenue = item.price * item.qty
            orderTotal += itemRevenue
            revenueByCategory[item.category] =
                (revenueByCategory[item.category] || 0) + itemRevenue
            uniqueItemNames.add(item.name)
        })

        totalRevenue += orderTotal
        customerTotals[order.customer] =
            (customerTotals[order.customer] || 0) + orderTotal
    })

    const topCustomer = Object.entries(customerTotals).reduce(
        (top, [customer, revenue]) =>
            !top.customer || revenue > top.revenue
                ? { customer, revenue }
                : top,
        { customer: '', revenue: 0 },
    ).customer

    return {
        totalRevenue,
        revenueByCategory,
        topCustomer,
        averageOrderValue:
            completedOrders.length === 0
                ? 0
                : Math.round((totalRevenue / completedOrders.length) * 100) / 100,
        uniqueItems: [...uniqueItemNames].sort((a, b) => a.localeCompare(b)),
    }
}
