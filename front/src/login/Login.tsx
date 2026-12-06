import React, { useState } from "react"
import { useNavigate } from "react-router-dom"
import "./Login.css"
import Cookies from 'js-cookie'

const Login: React.FC = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const [loginMessage, setLoginMessage] = useState<string>("");

    const sendRequest = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        try {
            const response = await fetch('http://localhost:3000/api/user/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email, password }),
            });

            const json = await response .json()
            Cookies.set('token', json.token);

            if (response.ok) {
                setLoginMessage("Usuário logado com sucesso!");
                setTimeout(() => navigate("/home"), 1000);
            } else {
                const errorData = await response.json().catch(() => ({ message: 'Credenciais inválidas' }));
                setLoginMessage(`Erro: ${errorData.message || 'Credenciais inválidas'}`);
            }
        } catch (error) {
            setLoginMessage("Erro de conexão. Servidor indisponível.");
            console.error(error);
        }
    };

    const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setEmail(e.target.value);
    };
    const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setPassword(e.target.value);
    };

    return (
        <div id="login-page" className="login-page">
            <div className="login-container">
                
                <div className="left-container">
                    <h1>INITIATE VAULT ACCESS</h1>

                    <div className="form-container">
                        <h5>Already got your Pip-Boy? Access your EMAIL</h5>
                        
                        <form onSubmit={sendRequest}>

                            <div className="form-group">
                                <i className="fas fa-envelope"></i> 
                                <input
                                    value={email}
                                    onChange={handleEmailChange}
                                    type="text"
                                    id="userEmail"
                                    name="userEmail"
                                    placeholder="Email"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <i className="fas fa-lock"></i>
                                <input
                                    value={password}
                                    onChange={handlePasswordChange}
                                    type="password"
                                    id="password"
                                    name="password"
                                    placeholder="Password"
                                    required
                                />
                            </div>

                            <button className="submit-button" type="submit">
                                ENTER
                            </button>
                        </form>

                        {loginMessage && (
                            <p
                                className={`login-message ${
                                    loginMessage.includes("sucesso") ? "success" : "error"
                                }`}
                            >
                                {loginMessage}
                            </p>
                        )}
                    </div>
                </div>

                <div className="right-container">
                    <img
                        src="/fallout_boy_transparent.gif"
                        alt="Art"
                        className="gif-personagem"
                    />
                    <h1>VAULT DOOR IS OPEN</h1>
                    <p>
                        Register your Vault ID, Dweller, and venture into the Wasteland!
                    </p>
                    <button
                        onClick={() => navigate('/sign-up')}
                    >
                        JOIN
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Login;