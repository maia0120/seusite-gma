/* =====================================================================
   PREÇOS DO SITE · ajuste aqui
   ---------------------------------------------------------------------
   Valores em reais, sem centavos. Aparecem no selo "A partir de" da
   etapa Modelo, na escolha "Eu monto / Gabriel faz", na revisão e na
   mensagem do WhatsApp. O simulador de cardápio também lê este arquivo
   no combo site + cardápio (o desconto do combo fica no precos.js de lá).
   ===================================================================== */
window.SITE_PRECOS = {

  /* Preço base de cada modelo ("Eu monto do meu jeito") */
  modelos: {
    institucional: 300,
    direto: 200
  },

  /* "Quero que o Gabriel faça do zero": somado ao preço do modelo.
     Sem estilo escolhido ("Pode escolher por mim"), soma ao modelo mais barato. */
  montagemGMA: 150
};
