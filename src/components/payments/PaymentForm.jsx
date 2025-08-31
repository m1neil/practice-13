import { useState } from 'react'

function PaymentForm({ categoriesList }) {
	const [money, setMoney] = useState('0')
	const [category, setCategory] = useState('')

	return (
		<form className="max-w-md mx-auto bg-white p-6 rounded-lg shadow-md space-y-6">
			<div>
				<label htmlFor="money" className="block text-gray-700 font-medium mb-2">
					Money
				</label>
				<input
					value={money}
					type="text"
					name="money"
					id="money"
					className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
					onChange={e => setMoney(e.target.value)}
				/>
			</div>
			<div>
				<label
					htmlFor="category"
					className="block text-gray-700 font-medium mb-2"
				>
					Category
				</label>
				<select
					value={category}
					name="category"
					id="category"
					className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
					onChange={e => setCategory(e.target.value)}
				>
					<option value="">Оберіть категорію</option>
					{categoriesList &&
						categoriesList.map((category, index) => (
							<option key={index} value={category}>
								{category}
							</option>
						))}
				</select>
			</div>
			<button
				type="submit"
				className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-md shadow transition-colors duration-200"
			>
				Додати
			</button>
		</form>
	)
}

export default PaymentForm
