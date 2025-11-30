import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Profile.css'; 
import logo from '../assets/Logo.png'; 
import { FaUserCircle, FaShoppingCart, FaCamera } from 'react-icons/fa';

function Profile() {
  const navigate = useNavigate();
  
  // Estados para os dados do perfil
  const [profileData, setProfileData] = useState({
    nome: '',
    email: '',
    senhaAtual: '',
    novaSenha: '',
    confirmarSenha: '',
    cpf: '',
    telefone: '',
    cidade: '',
    cep: '',
    estado: ''
  });

  // Estado para mensagens
  const [message, setMessage] = useState({ text: '', type: '' });

  // Carrega os dados do usuário logado quando o componente monta
  useEffect(() => {
    // Busca o usuário logado
    const loggedUser = JSON.parse(localStorage.getItem('loggedUser') || 'null');
    
    // Se não houver usuário logado, redireciona para login
    if (!loggedUser) {
      navigate('/login');
      return;
    }

    // Busca todos os usuários para pegar os dados completos
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const currentUser = users.find(u => u.email === loggedUser.email);

    if (currentUser) {
      // Preenche o formulário com os dados salvos
      setProfileData({
        nome: currentUser.nome || '',
        email: currentUser.email || '',
        senhaAtual: '',
        novaSenha: '',
        confirmarSenha: '',
        cpf: currentUser.cpf || '',
        telefone: currentUser.telefone || '',
        cidade: currentUser.cidade || '',
        cep: currentUser.cep || '',
        estado: currentUser.estado || ''
      });
    }
  }, [navigate]);

  // Atualiza os dados conforme o usuário digita
  const handleChange = (e) => {
    setProfileData({
      ...profileData,
      [e.target.name]: e.target.value
    });
  };

  // Função para salvar as alterações
  const handleConfirm = (e) => {
    e.preventDefault();
    setMessage({ text: '', type: '' });

    // Busca todos os usuários
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const loggedUser = JSON.parse(localStorage.getItem('loggedUser') || 'null');
    
    // Encontra o índice do usuário atual
    const userIndex = users.findIndex(u => u.email === loggedUser.email);

    if (userIndex === -1) {
      setMessage({ text: 'Erro ao encontrar usuário!', type: 'error' });
      return;
    }

    // Se o usuário está tentando mudar a senha
    if (profileData.novaSenha || profileData.confirmarSenha) {
      // Valida a senha atual
      if (users[userIndex].senha !== profileData.senhaAtual) {
        setMessage({ text: 'Senha atual incorreta!', type: 'error' });
        return;
      }

      // Valida se as novas senhas coincidem
      if (profileData.novaSenha !== profileData.confirmarSenha) {
        setMessage({ text: 'As novas senhas não coincidem!', type: 'error' });
        return;
      }

      // Valida tamanho mínimo da nova senha
      if (profileData.novaSenha.length < 6) {
        setMessage({ text: 'A senha deve ter pelo menos 6 caracteres!', type: 'error' });
        return;
      }

      // Atualiza a senha
      users[userIndex].senha = profileData.novaSenha;
    }

    // Atualiza os outros dados
    users[userIndex] = {
      ...users[userIndex],
      nome: profileData.nome,
      cpf: profileData.cpf,
      telefone: profileData.telefone,
      cidade: profileData.cidade,
      cep: profileData.cep,
      estado: profileData.estado,
      dataAtualizacao: new Date().toISOString()
    };

    // Salva no localStorage
    localStorage.setItem('users', JSON.stringify(users));

    // Atualiza o usuário logado também
    const updatedLoggedUser = {
      ...loggedUser,
      nome: profileData.nome
    };
    localStorage.setItem('loggedUser', JSON.stringify(updatedLoggedUser));

    // Limpa os campos de senha
    setProfileData({
      ...profileData,
      senhaAtual: '',
      novaSenha: '',
      confirmarSenha: ''
    });

    setMessage({ text: 'Alterações salvas com sucesso!', type: 'success' });

    // Remove a mensagem após 3 segundos
    setTimeout(() => {
      setMessage({ text: '', type: '' });
    }, 3000);
  };

  return (
    <div className="profile-container">
      <header className="profile-header">
        <img src={logo} alt="AquaFast" className="profile-logo-header" />
        <div className="profile-header-icons">
          <Link to="/profile" className="header-icon-link active-blue">
            <FaUserCircle />
          </Link>
          <Link to="/cart" className="header-icon-link">
            <FaShoppingCart />
          </Link>
        </div>
      </header>

      <div className="profile-content">
        <div className="profile-pic-wrapper">
          <div className="profile-pic-placeholder">
            <FaUserCircle /> 
          </div>
          <button className="profile-pic-button">
            <FaCamera /> Adicionar foto de perfil
          </button>
        </div>

        {/* Exibe mensagem de sucesso/erro */}
        {message.text && (
          <div className={`profile-message ${message.type}`}>
            {message.text}
          </div>
        )}

        <form className="profile-form" onSubmit={handleConfirm}>
          <div className="profile-section">
            <h3>DADOS PESSOAIS</h3>
            <input 
              type="text" 
              name="nome"
              placeholder="Nome Completo" 
              value={profileData.nome}
              onChange={handleChange}
              required
            />
            
            <input 
              type="email" 
              name="email"
              placeholder="Email" 
              value={profileData.email}
              disabled
              style={{ backgroundColor: '#f0f0f0', cursor: 'not-allowed' }}
            />
            
            <div style={{ marginTop: '15px', marginBottom: '5px', fontSize: '14px', color: '#666' }}>
              Alterar Senha (deixe em branco para manter a atual):
            </div>
            
            <input 
              type="password" 
              name="senhaAtual"
              placeholder="Senha Atual" 
              value={profileData.senhaAtual}
              onChange={handleChange}
            />
            
            <input 
              type="password" 
              name="novaSenha"
              placeholder="Nova Senha" 
              value={profileData.novaSenha}
              onChange={handleChange}
            />
            
            <input 
              type="password" 
              name="confirmarSenha"
              placeholder="Confirmar Nova Senha" 
              value={profileData.confirmarSenha}
              onChange={handleChange}
            />
            
            <input 
              type="text" 
              name="cpf"
              placeholder="CPF" 
              value={profileData.cpf}
              onChange={handleChange}
            />
          </div>

          <div className="profile-section">
            <h3>ENDEREÇO</h3>
            <input 
              type="tel" 
              name="telefone"
              placeholder="Telefone" 
              value={profileData.telefone}
              onChange={handleChange}
            />
            <div className="profile-input-row">
              <input 
                type="text" 
                name="cidade"
                placeholder="Cidade" 
                className="input-city" 
                value={profileData.cidade}
                onChange={handleChange}
              />
              <input 
                type="text" 
                name="cep"
                placeholder="CEP" 
                className="input-cep" 
                value={profileData.cep}
                onChange={handleChange}
              />
            </div>
            <input 
              type="text" 
              name="estado"
              placeholder="Estado" 
              value={profileData.estado}
              onChange={handleChange}
            />
          </div>

          <button type="submit" className="profile-confirm-button">
            Confirmar Alterações
          </button>
        </form>
      </div>
    </div>
  );
}

export default Profile;