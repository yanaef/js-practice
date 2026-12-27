async function showPost() {
    try {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts/9999');
    if(!response.ok){
        throw new Error(response.status);
    }
    const users = await response.json()
    console.log(users.title, " ", users.userId);
    } catch(error) {
        console.log(error);
    }
}
showPost()