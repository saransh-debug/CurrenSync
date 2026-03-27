import { useEffect  ,useState} from "react";

function currencyinfo(currency){
    let [curdata ,setcurdata] = useState({})
    useEffect(()=>{
        fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency}.json`).then((res)=>res.json()).then(
            (cur)=>setcurdata(cur[currency])
        )
    } , [currency])
    return curdata
}

export default currencyinfo