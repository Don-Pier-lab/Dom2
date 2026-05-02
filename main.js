let inputTitle = document.querySelector('#inputTitle');
let inputContent = document.querySelector('#inputContent');
let btnCreate = document.querySelector('#btnCreate');
let container = document.querySelector('#container');

btnCreate.addEventListener('click', () => {
    let titleValue = inputTitle.value;
    let contentValue = inputContent.value;

    if (titleValue === "" || contentValue === "") {
        alert("Titolo o paragrafo vuoti!");
    } else {
        let article = document.createElement('article');
        let h2 = document.createElement('h2');
        let p = document.createElement('p');

        h2.innerText = titleValue;
        p.innerText = contentValue;

        article.appendChild(h2);
        article.appendChild(p);
        container.appendChild(article);

        inputTitle.value = "";
        inputContent.value = "";
    }
});