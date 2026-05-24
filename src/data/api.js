export async function loadUsers() {
    const res = await fetch('https://jsonplaceholder.typicode.com/users');
    return res.json();
}

export async function loadPosts() {
    const res = await fetch('https://jsonplaceholder.typicode.com/posts');
    return res.json();
}