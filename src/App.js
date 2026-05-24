import { getUsers, getPosts } from './components/UserPosts.js';

let users = [];
let posts = [];

export function startApp() {
    const div = document.createElement('div');
    div.className = 'container';
    div.innerHTML = `
        <div class="left">
            <h3>Пользователи</h3>
            <input type="text" id="userSearch" placeholder="Найти пользователя">
            <div id="userList"></div>
        </div>
        <div class="right">
            <h3>Посты</h3>
            <input type="text" id="postSearch" placeholder="Найти в постах">
            <div id="postList"></div>
        </div>
    `;

    setTimeout(function() {
        loadData();
        addEvents();
    }, 100);

    return div;
}

function loadData() {
    getUsers().then(function(data) {
        users = data;
        showUsers(users);
    }).catch(function(err) {
        console.log(err);
    });

    getPosts().then(function(data) {
        posts = data;
    }).catch(function(err) {
        console.log(err);
    });
}

function showUsers(arr) {
    const container = document.getElementById('userList');
    if(!container) return;

    if(arr.length == 0) {
        container.innerHTML = '<div>Нет пользователей</div>';
        return;
    }

    let html = '';
    for(let i = 0; i < arr.length; i++) {
        html = html + `
            <div class="user" data-id="${arr[i].id}">
                <div class="name">${arr[i].name}</div>
                <div class="email">${arr[i].email}</div>
            </div>
        `;
    }
    container.innerHTML = html;

    const items = document.querySelectorAll('.user');
    for(let i = 0; i < items.length; i++) {
        items[i].onclick = function() {
            const all = document.querySelectorAll('.user');
            for(let j = 0; j < all.length; j++) {
                all[j].classList.remove('active');
            }
            this.classList.add('active');
            const id = parseInt(this.getAttribute('data-id'));
            showPosts(id);
        };
    }
}

function showPosts(userId) {
    const result = [];
    for(let i = 0; i < posts.length; i++) {
        if(posts[i].userId == userId) {
            result.push(posts[i]);
        }
    }
    renderPosts(result);
}

function renderPosts(arr) {
    const container = document.getElementById('postList');
    if(!container) return;

    if(arr.length == 0) {
        container.innerHTML = '<div>Постов нет</div>';
        return;
    }

    let out = '';
    for(let i = 0; i < arr.length; i++) {
        out = out + `
            <div class="post">
                <div class="title">${arr[i].title}</div>
                <div class="text">${arr[i].body}</div>
            </div>
        `;
    }
    container.innerHTML = out;
}

function addEvents() {
    const searchUsers = document.getElementById('userSearch');
    if(searchUsers) {
        searchUsers.oninput = function() {
            const val = searchUsers.value.toLowerCase();
            const filtered = [];
            for(let i = 0; i < users.length; i++) {
                if(users[i].name.toLowerCase().indexOf(val) > -1 || users[i].email.toLowerCase().indexOf(val) > -1) {
                    filtered.push(users[i]);
                }
            }
            showUsers(filtered);
        };
    }

    const searchPosts = document.getElementById('postSearch');
    if(searchPosts) {
        searchPosts.oninput = function() {
            const val = searchPosts.value.toLowerCase();
            const active = document.querySelector('.user.active');
            if(!active) return;

            const id = parseInt(active.getAttribute('data-id'));
            const userPosts = [];
            for(let i = 0; i < posts.length; i++) {
                if(posts[i].userId == id) {
                    userPosts.push(posts[i]);
                }
            }

            const filtered = [];
            for(let i = 0; i < userPosts.length; i++) {
                if(userPosts[i].title.toLowerCase().indexOf(val) > -1 || userPosts[i].body.toLowerCase().indexOf(val) > -1) {
                    filtered.push(userPosts[i]);
                }
            }
            renderPosts(filtered);
        };
    }
}