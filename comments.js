async function showComments(){
    try {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts/1/comments');
    if(!response.ok){
        throw new Error(`Ошибка: ${response.status}`);
    }
    const comments = await response.json();
    console.log(comments.length);
    if(comments.length === 0){
        console.log('Комментариев нет')
    } else {
        console.log(comments[0].email); 
    }
    } catch(error){
        console.log(error);
        }
    }

    showComments()