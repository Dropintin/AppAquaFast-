import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Register.css';
import logo from '../assets/gota-caindo-07.webp';
import { FaUser, FaEnvelope, FaLock } from 'react-icons/fa';

function Register() {
  const navigate = useNavigate(); 

  // Estados para armazenar os dados do formulário
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    senha: '',
    confirmarSenha: ''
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

  // Função chamada ao enviar o formulário
  const handleRegister = (e) => {
    e.preventDefault();
    setError(''); // Limpa erros anteriores

    // Validação 1: Verifica se todos os campos estão preenchidos
    if (!formData.nome || !formData.email || !formData.senha || !formData.confirmarSenha) {
      setError('Por favor, preencha todos os campos!');
      return;
    }

    // Validação 2: Verifica se as senhas coincidem
    if (formData.senha !== formData.confirmarSenha) {
      setError('As senhas não coincidem!');
      return;
    }

    // Validação 3: Verifica tamanho mínimo da senha
    if (formData.senha.length < 6) {
      setError('A senha deve ter pelo menos 6 caracteres!');
      return;
    }

    // Busca usuários existentes no localStorage
    const users = JSON.parse(localStorage.getItem('users') || '[]');

    // Validação 4: Verifica se o email já existe
    const emailExists = users.find(user => user.email === formData.email);
    if (emailExists) {
      setError('Este email já está cadastrado!');
      return;
    }

    // Cria o novo usuário
    const newUser = {
      nome: formData.nome,
      email: formData.email,
      senha: formData.senha,
      dataCadastro: new Date().toISOString()
    };

    // Adiciona o novo usuário à lista
    users.push(newUser);

    // Salva no localStorage
    localStorage.setItem('users', JSON.stringify(users));

    console.log('Usuário cadastrado com sucesso!', newUser);

    // Navega para /home e envia o 'state' para ativar o modal
    navigate('/home', { state: { from: 'register' } });
  };

  return (
    <div className="register-container">
      
      <div className="register-logo-container">
        <img src={logo} alt="Logo AquaFast" className="register-logo" />
      </div>

      <div className="register-form-container">
        <h2>Bem vindo!!</h2>
        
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
        
        <form onSubmit={handleRegister}>
          {/* --- Campo Nome Completo --- */}
          <div className="register-input-group">
            <FaUser className="register-icon" />
            <input 
              type="text" 
              name="nome"
              placeholder="Nome Completo" 
              value={formData.nome}
              onChange={handleChange}
              required 
            />
          </div>
          
          {/* --- Campo Email --- */}
          <div className="register-input-group">
            <FaEnvelope className="register-icon" />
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
          <div className="register-input-group">
            <FaLock className="register-icon" />
            <input 
              type="password" 
              name="senha"
              placeholder="Senha" 
              value={formData.senha}
              onChange={handleChange}
              required 
            />
          </div>
          
          {/* --- Campo Senha de Confirmação --- */}
          <div className="register-input-group">
            <FaLock className="register-icon" />
            <input 
              type="password" 
              name="confirmarSenha"
              placeholder="Senha de confirmação" 
              value={formData.confirmarSenha}
              onChange={handleChange}
              required 
            />
          </div>
          
          {/* --- Botão Cadastre --- */}
          <button type="submit" className="register-button">
            Cadastre
          </button>
        </form>
        
        {/* --- Link para Login --- */}
        <p className="register-login-link">
          Você já tem conta? <Link to="/login">Logar</Link>
        </p>
      </div>

    </div>
  );
}

export default Register;