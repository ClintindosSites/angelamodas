function enviarParaWhatsapp(event) {
  event.preventDefault(); // impede o envio tradicional do formulário

  const nome = document.getElementById("nome").value;
  const tel = document.getElementById("tel").value;
  const mensagem = document.getElementById("mensagem").value;

  const numero = "5531995893735"; // número com DDI
  const texto = `*Novo pedido via site Angela Modas*%0A
%0A*Nome:* ${encodeURIComponent(nome)}%0A
*Telefone:* ${encodeURIComponent(tel)}%0A
*Mensagem:* ${encodeURIComponent(mensagem)}`;

  const url = `https://wa.me/${numero}?text=${texto}`;
  window.open(url, "_blank");
}


const faqQuestions = document.querySelectorAll(".faq-question");

  faqQuestions.forEach(button => {
    button.addEventListener("click", () => {
      const answer = button.nextElementSibling;
      const isOpen = answer.style.maxHeight;

      // Fecha todos
      document.querySelectorAll(".faq-answer").forEach(ans => {
        ans.style.maxHeight = null;
      });
      document.querySelectorAll(".faq-question").forEach(btn => {
        btn.classList.remove("active");
      });

      // Abre o clicado
      if (!isOpen) {
        answer.style.maxHeight = answer.scrollHeight + "px";
        button.classList.add("active");
    }
  });
});


const toggle = document.getElementById('menu-toggle');
const sideMenu = document.getElementById('side-menu');
const overlay = document.getElementById('overlay');

toggle.addEventListener('click', () => {
    sideMenu.classList.toggle('active');
    overlay.classList.toggle('active');
});

overlay.addEventListener('click', () => {
    sideMenu.classList.remove('active');
    overlay.classList.remove('active');
});