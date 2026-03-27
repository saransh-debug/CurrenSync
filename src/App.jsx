import { useState } from 'react'
import './App.css'
import InputBox from './components/Inputbox'
import currencyinfo from './hooks/usecurrency'

function App() {

    const [from , set_from] = useState('usd')
    const [to , set_to] = useState('inr')
    const [converted_amt , set_converted_amt] = useState(0)
    const [amount , set_amount] = useState(0)

    const currency = currencyinfo(from)
    const options = Object.keys(currency)

    const swap = ()=>{
      set_from(to)
      set_to(from)
    }

    const convert = ()=>{
      set_converted_amt(amount*currency[to])
    }


    return (
        <div
            className="w-full h-screen flex flex-wrap justify-center items-center bg-cover bg-no-repeat"
            style={{
                backgroundImage: `url('https://images.pexels.com/photos/36494159/pexels-photo-36494159.jpeg')`,
            }}
        >
            <div className="w-full">
                <div className="w-full max-w-md mx-auto border border-gray-60 rounded-lg p-5 backdrop-blur-sm bg-white/30">
                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            convert()
                            }}>

                        <div className="w-full mb-1">
                            <InputBox
                                label="From"
                                amount={amount}
                                currency = {currency}
                                oncurrencychange={(currency)=>set_amount(amount)}
                                selectcurrency={options}
                                cur_currency={from}
                                onamountchange={(amount)=>set_amount(amount)}
                            />
                        </div>
                        <div className="relative w-full h-0.5">
                            <button
                                type="button"
                                onClick={swap}
                                className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-white rounded-md bg-blue-600 text-white px-2 py-0.5"
                                
                            >
                                swap
                            </button>
                        </div>
                        <div className="w-full mt-1 mb-4">
                            <InputBox
                                label="To"
                                amount={converted_amt}
                                currency = {currency}
                                oncurrencychange={(currency)=>set_to(currency)}
                                selectcurrency={options}
                                cur_currency={to}
                                amountDisbled = {true}
                            />
                        </div>
                        <button type="submit" className="w-full bg-blue-600 text-white px-4 py-3 rounded-lg">
                            Convert {from} to {to}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
  
}

export default App
