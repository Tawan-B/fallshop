import './Home.css'
import { useNavigate } from "react-router-dom";
import Cookies from 'js-cookie'
import {useEffect, useState} from "react"
import { jwtDecode } from "jwt-decode";

const avatarImages: string[] = [
    "https://i.imgur.com/2TFW4QM.png",
    "https://i.imgur.com/yJnGFqN.png",
    "https://i.imgur.com/r7hzuIh.png"
];

const getRandomAvatar = (): string => {
    const randomIndex = Math.floor(Math.random() * avatarImages.length);
    return avatarImages[randomIndex];
};

interface DecodedUser {
  name: string;
  email: string;
  cpf: string;
}

const Home = () => {
    const navigate = useNavigate();
    const [products, setProducts] = useState([]);
    const [username, setUsername] = useState("");

    const [avatarUrl, setAvatarUrl] = useState<string>(getRandomAvatar());

    useEffect(() => {
      const token = Cookies.get("token");
      if (token) {
        try {
          const decoded: DecodedUser = jwtDecode(token);
          setUsername(decoded.name);
        } catch (err) {
          console.log("Erro ao decodificar token:", err);
        }
      }

      const fetchData = async() => {
        const result = await fetch('http://localhost:3000/api/product', {
          method : 'GET',
          headers : {
            'Content-Type' : 'application/json',
            'Authorization' : `Bearer ${token}`
          } 
        })
    
        const products = await result.json()
        setProducts(products)
      }
  
      fetchData();
      
    }, [])



    return (
        <div id="home-page-layout">
            <nav id="home-bar">
                <div id="brand">VAULT-TEC</div>
                
                <div id="options">
                    <button className="nav-tab active">HOME</button>
                    <button className="nav-tab">RECORDS</button>
                    <button className="nav-tab">HELP</button>
                    <button className="nav-tab" onClick={() => navigate("/login")}> LOGOUT </button>
                </div>
                
                <div id="user-info">
                    <button id="user-avatar-button">
                        <img src={avatarUrl} alt="Random Avatar"/>
                    </button>
                    <span>{username || "DWELLER NAME"}</span>
                </div>
            </nav>

            <main id="main-content">
                <h2>BEGIN TRADING SEQUENCE</h2>
            </main>

            <div className= 'home-content'>
              <table className = "zebra-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Description</th>
                    <th>Price</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((product: any, index: any) => (
                    <tr key={index}>
                      <td>{product.name}</td>
                      <td>{product.description}</td>
                      <td>{product.price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
        </div>
    )
}

export default Home;
