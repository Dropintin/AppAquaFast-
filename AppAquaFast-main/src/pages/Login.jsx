import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Login.css';
import logo from '../assets/gota-caindo-07.webp';
import { FaGoogle, FaFacebookF, FaLinkedinIn } from 'react-icons/fa';

function Login() {
  const navigate = useNavigate();

  // Estados para armazenar os dados do formulário
  const [formData, setFormData] = useState({
    email: '',
    senha: ''
  });

  // Estado para mensagens de erro
  const [error, setError] = useState('');

  // Atualiza os dados conforme o usuário digita
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Função para o login normal (Email/Senha)
  const handleEmailLogin = (e) => {
    e.preventDefault();
    setError(''); // Limpa erros anteriores

    // Validação 1: Verifica se os campos estão preenchidos
    if (!formData.email || !formData.senha) {
      setError('Por favor, preencha todos os campos!');
      return;
    }

    // Busca os usuários cadastrados no localStorage
    const users = JSON.parse(localStorage.getItem('users') || '[]');

    // Validação 2: Verifica se o usuário existe com email e senha corretos
    const user = users.find(
      u => u.email === formData.email && u.senha === formData.senha
    );

    if (user) {
      // Login bem-sucedido!
      // Salva o usuário logado no localStorage
      localStorage.setItem('loggedUser', JSON.stringify({
        nome: user.nome,
        email: user.email,
        loginDate: new Date().toISOString()
      }));

      console.log('Login realizado com sucesso!', user);

      // Navega para /home
      navigate('/home');
    } else {
      // Credenciais inválidas
      setError('Email ou senha incorretos!');
    }
  };

  // Função para os botões sociais (apenas mostra um alerta por enquanto)
  const handleSocialLogin = (platform) => {
    alert(`O login com ${platform} ainda não foi implementado!`);
  };

  return (
    <div className="login-container">
      
      <div className="login-logo-container">
        <img src={logo} alt="Logo AquaFast" className="login-logo" />
      </div>

      <div className="login-form-container">
        <h2>Bem vindo de volta!</h2>
        
        {/* Exibe mensagem de erro se houver */}
        {error && (
          <div style={{
            backgroundColor: '#ff4444',
            color: 'white',
            padding: '12px',
            borderRadius: '8px',
            marginBottom: '15px',
            width: '100%',
            textAlign: 'center'
          }}>
            {error}
          </div>
        )}
        
        <form onSubmit={handleEmailLogin}>
          {/* --- Campo Email --- */}
          <div className="login-input-group">
            <input 
              type="email" 
              name="email"
              placeholder="Email" 
              value={formData.email}
              onChange={handleChange}
              required 
            />
          </div>
          
          {/* --- Campo Senha --- */}
          <div className="login-input-group">
            <input 
              type="password" 
              name="senha"
              placeholder="Senha" 
              value={formData.senha}
              onChange={handleChange}
              required 
            />
          </div>
          
          {/* --- Botão Login --- */}
          <button type="submit" className="login-button">
            Login
          </button>
        </form>
        
        <p className="login-social-text">Ou logar com</p>

        <div className="login-social-icons">
          <div 
            className="login-social-icon" 
            id="google" 
            onClick={() => handleSocialLogin('Google')} 
          >
            <FaGoogle />
          </div>
          <div 
            className="login-social-icon" 
            id="facebook"
            onClick={() => handleSocialLogin('Facebook')}
          >
            <FaFacebookF />
          </div>
          <div 
            className="login-social-icon" 
            id="linkedin"
            onClick={() => handleSocialLogin('LinkedIn')}
          >
            <FaLinkedinIn />
          </div>
        </div>
        
        <p className="login-register-link">
          Não tem uma conta? <Link to="/register">Cadastre-se</Link>
        </p>
      </div>

    </div>
  );
}

export default Login;