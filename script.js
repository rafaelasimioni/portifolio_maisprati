const elementos = document.querySelectorAll("section, .container-imagem, .curiosidade");

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");

            // Para de observar depois que apareceu
            observer.unobserve(entry.target);
        }

    });
}, {
    threshold: 0.2
});

elementos.forEach(elemento => {
    observer.observe(elemento);
});


const botao = document.querySelector(".menu-mobile");
const nav = document.querySelector("nav");

if(botao && nav){
    botao.addEventListener("click", () => {
        nav.classList.toggle("ativo");
    });
}



async function carregarProjetos() {
    console.log("Iniciando...");

    try {
        const response = await fetch(
            "https://api.github.com/search/repositories?q=user:rafaelasimioni+topic:portifolio",
            {
                headers: {
                    Accept: "application/vnd.github+json"
                }
            }
        );

        if (!response.ok) {
            throw new Error("Erro ao buscar os projetos.");
        }

        const data = await response.json();

        const container = document.querySelector("#cards-projetos");
        container.innerHTML = "";

        data.items.forEach(repo => {

            const urlProjeto = repo.homepage || repo.html_url;

            // 🔥 IMAGEM AUTOMÁTICA BASEADA NO NOME DO REPO
            const img = `images/${repo.name}.png`;

            const card = document.createElement("article");
            card.classList.add("card-projeto");

            card.innerHTML = `
                <img 
                    src="${img}" 
                    alt="${repo.name}"
                    onerror="this.src='images/default.png'"
                >

                <h3>${repo.name}</h3>

                <p>${repo.description ?? "Sem descrição."}</p>

                <p><strong>Linguagem:</strong> ${repo.language ?? "Não informada"}</p>

                <a href="${urlProjeto}" target="_blank">
                    Ver projeto
                </a>
            `;

            container.appendChild(card);
        });

    } catch (erro) {
        console.error("Erro ao carregar projetos:", erro);
    }
}

carregarProjetos();