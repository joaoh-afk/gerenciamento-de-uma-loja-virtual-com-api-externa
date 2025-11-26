
let usersData = [];


const userForm = document.getElementById('userForm');
const usersListEl = document.getElementById('usersList');


async function fetchUsers() {
    try {
        const response = await fetch('https://dummyjson.com/users');
        const data = await response.json();
        
        usersData = data.users;
        renderUsers();
    } catch (error) {
        console.error('Erro ao buscar usuários:', error);
        usersListEl.innerHTML = '<p>Erro ao carregar dados.</p>';
    }
}


function renderUsers() {
    usersListEl.innerHTML = ''; 

   
    usersData.forEach((user, index) => {
        const card = document.createElement('div');
        card.className = 'card';
        
       
        const imgUrl = (user.image && user.image.trim() !== "") ? user.image : 'https://via.placeholder.com/100?text=Sem+Foto';

        
        card.innerHTML = `
            <img src="${imgUrl}" alt="${user.firstName}" class="user-img">
            <h3>${user.firstName} ${user.lastName}</h3>
            <p><strong>Email:</strong> ${user.email}</p>
            <p><strong>Idade:</strong> ${user.age} anos</p>
            <button class="delete-btn" onclick="removeUser(${index})">Remover</button>
        `;
        usersListEl.appendChild(card);
    });
}


userForm.addEventListener('submit', function(event) {
    event.preventDefault(); 

    
    const firstName = document.getElementById('firstName').value.trim();
    const lastName = document.getElementById('lastName').value.trim();
    const email = document.getElementById('email').value.trim();
    const age = parseInt(document.getElementById('age').value);
    const image = document.getElementById('image').value.trim();

    
    if (firstName.length < 3 || firstName.length > 50) {
        alert("O nome deve ter entre 3 e 50 caracteres.");
        return;
    }
    if (lastName.length < 3 || lastName.length > 50) {
        alert("O sobrenome deve ter entre 3 e 50 caracteres.");
        return;
    }

    
    if (isNaN(age) || age <= 0 || age >= 120) {
        alert("A idade deve ser um número positivo menor que 120.");
        return;
    }

    
    const emailRegex = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    if (!emailRegex.test(email)) {
        alert("Por favor, insira um email válido.");
        return;
    }

    
    const newUser = {
        firstName: firstName,
        lastName: lastName,
        email: email,
        age: age,
        image: image 
    };

    
    usersData.unshift(newUser);
    renderUsers();
    userForm.reset(); // Limpa o formulário
    alert("Usuário adicionado com sucesso!");
});


window.removeUser = function(index) {
    const confirmDelete = confirm("Tem certeza que deseja remover este usuário?");
    if (confirmDelete) {
        usersData.splice(index, 1); 
        renderUsers();
    }
};


fetchUsers();