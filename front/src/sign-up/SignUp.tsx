import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./SignUp.css"; 

const SignUp: React.FC = () => {
    const navigate = useNavigate();
    
    const [name, setName] = useState<string>("");
    const [email, setEmail] = useState<string>(""); 
    const [cpf, setCpf] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const [registerMessage, setRegisterMessage] = useState<string>("");

    const sendRequest = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setRegisterMessage("Tentando cadastrar usuário...");

        try {
            const response = await fetch('http://localhost:3000/api/user', { 
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ name, email, cpf, password }), 
            });

            if (response.ok) {
                setRegisterMessage("Cadastrado com sucesso! Redirecionando para login...");
                setTimeout(() => navigate("/login"), 5000);
            } else {
                const errorData = await response.json().catch(() => ({ message: 'Erro ao cadastrar' }));
                setRegisterMessage(`Erro: ${errorData.message || 'Falha no cadastro. Tente novamente.'}`);
            }
        } catch (error) {
            setRegisterMessage("Erro de conexão. Servidor indisponível.");
            console.error("Erro no cadastro:", error);
        }
    };
    
    const handleLoginNavigation = () => {
        navigate('/login');
    };

    return (
        <div id="signup-page" className="login-page signup-layout"> 
            <div className="login-container">
                
                <div className="left-container signup-side"> 
                    <img
                        src="/fallout-bethesda.gif"
                        alt="Art"
                        className="gif-personagem"
                    />
                    
                    <p>
                        If you are already part of the crew, sign in and continue the mission!
                    </p>
                    <button
                        onClick={handleLoginNavigation}
                    >
                        RETURN
                    </button>
                </div>

                <div className="right-container register-form-side">
                    <h1>Create A New Vault Code</h1>

                    <div className="form-container">
                        <h5>VAULT-TEC: Protecting your data since before the Great War!</h5>
                        
                        <form onSubmit={sendRequest}>

                            <div className="form-group">
                                <i className="fas fa-user"></i> 
                                <input
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    type="text"
                                    placeholder="Full Name"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <i className="fas fa-envelope"></i> 
                                <input
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    type="email"
                                    placeholder="Email"
                                    required
                                />
                            </div>
                            
                            <div className="form-group">
                                <i className="fas fa-id-card"></i> {/* Ícone de identificação */}
                                <input
                                    value={cpf}
                                    onChange={(e) => setCpf(e.target.value)}
                                    type="text"
                                    placeholder="CPF (Crazy Personal File)"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <i className="fas fa-lock"></i>
                                <input
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    type="password"
                                    placeholder="Password"
                                    required
                                />
                            </div>

                            <button className="submit-button" type="submit">
                                JOIN
                            </button>
                        </form>

                        {registerMessage && (
                            <p 
                                className={`login-message ${registerMessage.includes("sucesso") ? "success" : "error"}`}
                            >
                                {registerMessage}
                            </p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SignUp;