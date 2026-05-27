import {
  db,
  collection,
  addDoc,
  doc,
  getDoc,
  updateDoc,
  onSnapshot
} from "./firebase.js";

const enigmas = {
  1: {
    dica: "O cuidado começa com conhecimento.",
    resposta: "biblioteca",
    libera: "enigma2"
  },
  2: {
    dica: "A hipertensão gosta do silêncio.",
    resposta: "laboratório",
    libera: "enigma3"
  },
  3: {
    dica: "Quem cuida da saúde não fica parado.",
    resposta: "escadas",
    libera: "enigma4"
  },
  4: {
    dica: "No diabetes, até os pés precisam de atenção mesmo no início da doença.",
    resposta: "entrada",
    libera: "enigma5"
  },
  5: {
    dica: "O tratamento funciona melhor quando vira rotina.",
    resposta: "área de convivência",
    libera: "enigma6"
  },
  6: {
    dica: "Algumas feridas demoram para cicatrizar.",
    resposta: "perto dos laboratórios",
    libera: "enigma7"
  },
  7: {
    dica: "O autocuidado também mora nos hábitos diários.",
    resposta: "perto do refeitório",
    libera: "enigma8"
  },
  8: {
    dica: "Muitos passam por aqui todos os dias, mas poucos percebem sua importância.",
    resposta: "refeitório"
  }
};

let enigmaAtual = null;

const modal = document.getElementById("modal-enigma");
const campoPalavra = document.getElementById("palavra");

const titulo = document.getElementById("titulo-enigma");

const btnValidar = document.getElementById("validar");
const btnFechar = document.getElementById("fechar");

const vencedorBox = document.getElementById("vencedor-box");

const btnSalvarVencedor =
  document.getElementById("salvar-vencedor");

const mensagensDiv =
  document.getElementById("mensagens");


// --------------------------
// Atualizar enigmas
// --------------------------

async function carregarProgresso() {

  const ref = doc(db, "enigmas", "progresso");

  onSnapshot(ref, (snapshot) => {

    const dados = snapshot.data();

    // Atualiza os cards
    for (let i = 1; i <= 8; i++) {

      const card =
        document.querySelector(
          `[data-enigma="${i}"]`
        );

      const status =
        card.querySelector(".status");

      if (dados[`enigma${i}`]) {

        card.classList.remove("bloqueado");

        status.textContent =
          "✅ Clique para abrir";

        card.querySelector("p").textContent =
          enigmas[i].dica;

      } else {

        card.classList.add("bloqueado");

        status.textContent =
          "🔒 Bloqueado";

        card.querySelector("p").textContent =
          "Este enigma ainda não foi desbloqueado.";

      }
    }

    // Atualiza a barra de progresso
    let desbloqueados = 0;

    for(let i = 1; i <= 8; i++){

      if(dados[`enigma${i}`]){

        desbloqueados++;

      }

    }

    const porcentagem =
      (desbloqueados / 8) * 100;

    document
      .getElementById("barra")
      .style.width =
      `${porcentagem}%`;

    document
      .getElementById("contador")
      .textContent =
      `${desbloqueados} / 8`;

  });

}


// --------------------------
// Abrir enigma
// --------------------------

document
.querySelectorAll(".enigma")
.forEach(card => {

  card.addEventListener("click",
  async () => {

    const numero =
      card.dataset.enigma;

    const ref =
      doc(db,"enigmas","progresso");

    const snap =
      await getDoc(ref);

    const dados =
      snap.data();

    if(
      !dados[`enigma${numero}`]
    ){
      alert(
        "Este enigma ainda está bloqueado."
      );
      return;
    }

    enigmaAtual = numero;

    titulo.textContent =
      `Enigma ${numero}`;

    campoPalavra.value = "";

    modal.classList.remove(
      "oculto"
    );
  });
});


// --------------------------
// Fechar modal
// --------------------------

btnFechar.addEventListener(
"click",
() => {

  modal.classList.add(
    "oculto"
  );

});


// --------------------------
// Validar resposta
// --------------------------

btnValidar.addEventListener(
"click",
async () => {

  const resposta =
    campoPalavra.value
    .trim()
    .toLowerCase();

  const correto =
    enigmas[enigmaAtual]
    .resposta
    .toLowerCase();

  if(resposta !== correto){

    alert(
      "Palavra incorreta."
    );

    return;
  }

  const ref =
    doc(db,"enigmas","progresso");

  if(enigmaAtual < 8){

    await updateDoc(
      ref,
      {
        [enigmas[
          enigmaAtual
        ].libera]: true
      }
    );

    await addDoc(
      collection(
        db,
        "mensagens"
      ),
      {
        texto:
        `🎉 Enigma ${
          Number(enigmaAtual)+1
        } foi desbloqueado!`,
        data:
        Date.now()
      }
    );

    mostrarNotificacao(
  `🧩 Enigma ${
    Number(enigmaAtual)+1
  } desbloqueado!`
);
    
    alert(
      "Enigma desbloqueado!"
    );

  } else {

    vencedorBox.classList
      .remove("oculto");
  }

  modal.classList.add(
    "oculto"
  );
});


// --------------------------
// Fórum
// --------------------------

document
.getElementById(
"enviarMensagem"
)
.addEventListener(
"click",
async () => {

  const texto =
    document
    .getElementById(
      "mensagem"
    )
    .value;

  if(!texto) return;

  await addDoc(
    collection(
      db,
      "mensagens"
    ),
    {
      texto:
      `👤 Visitante: ${texto}`,
      data:
      Date.now()
    }
  );

  document
  .getElementById(
    "mensagem"
  )
  .value = "";
});


// --------------------------
// Atualizar fórum
// --------------------------

onSnapshot(
collection(
  db,
  "mensagens"
),
(snapshot) => {

  mensagensDiv.innerHTML = "";

  snapshot.forEach(doc => {

    const div =
      document.createElement(
        "div"
      );

    div.className = "msg";

    div.textContent =
      doc.data().texto;

    mensagensDiv
      .appendChild(div);

  });

});


// --------------------------
// Vencedor
// --------------------------

btnSalvarVencedor
.addEventListener(
"click",
async () => {

  const nome =
    document
    .getElementById(
      "nome"
    )
    .value;

  const turma =
    document
    .getElementById(
      "turma"
    )
    .value;

  const periodo =
    document
    .getElementById(
      "periodo"
    )
    .value;

  if(
  !nome ||
  !turma ||
  !periodo
){
  alert(
    "Preencha todos os campos."
  );
  return;
}

  const ref =
    doc(
      db,
      "vencedor",
      "dados"
    );

  const snap =
    await getDoc(ref);

  if(
    snap.data()
    .concluido
  ){
    alert(
      "Já existe vencedor."
    );
    return;
  }

  await updateDoc(
  ref,
  {
    nome,
    turma,
    periodo,
    concluido:true
  }
);

mostrarNotificacao(
  "🏆 Temos um vencedor!"
);

await addDoc(
  collection(
    db,
    "mensagens"
  ),
  {
    texto:
`🏆 TEMOS UM VENCEDOR!

Nome: ${nome}
Turma: ${turma}
Período: ${periodo}

Concluiu a Trilha do Autocuidado em Doenças Crônicas.`,
    data:
    Date.now()
  }
);

alert(
  "Parabéns! Você venceu."
);

});


// --------------------------
// Painel vencedor
// --------------------------

onSnapshot(
doc(
db,
"vencedor",
"dados"
),
(snapshot)=>{

  const dados =
    snapshot.data();

  const painel =
    document
    .getElementById(
      "dados-vencedor"
    );

  if(
    !dados.concluido
  ){
    painel.innerHTML =
      "Nenhum vencedor ainda.";
    return;
  }

  painel.innerHTML = `
    <strong>${dados.nome}</strong><br>
    ${dados.turma}<br>
    ${dados.periodo}
  `;
});


// iniciar

carregarProgresso();

const logo =
document.querySelector(".logo");

let cliques = 0;

logo.addEventListener("click", () => {

    cliques++;

    if(cliques >= 5){

        document
        .getElementById("easter-egg")
        .classList.remove("oculto");

    }

});

document
.getElementById("fechar-egg")
.addEventListener("click", () => {

    document
    .getElementById("easter-egg")
    .classList.add("oculto");

});
