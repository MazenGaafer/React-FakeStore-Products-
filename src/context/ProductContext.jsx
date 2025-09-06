import { createContext , useState , useEffect  } from "react"
import axios from 'axios';

export const ProductContext = createContext()

export default function ProductContextProvider(props){

    const [products, setProducts] = useState([])
    async function fetchProducts() {
       let {data} = await axios.get('https://fakestoreapi.com/products')
       setProducts(data)
    }

    useEffect(() => {
        fetchProducts()
    }, [])

    return(
        <ProductContext.Provider value={{products, setProducts}}>
            {props.children}
        </ProductContext.Provider>
    )
}

