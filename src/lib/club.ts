/**
 * Dados do clube usados em todo o site.
 * ⚠️ Confirmar o prazo de conservação dos dados (RGPD).
 */
export const CLUB = {
  name: "Camões Andebol",
  fullName: "Clube Desportivo Escolar Camões",
  city: "Lisboa",
  motto: "Educação · Superação · Formação · Competição",
  /** Pagamento combinado fora do site. */
  /** O pagamento é feito presencialmente, depois do contacto do clube. */
  payment: "presencialmente, quando o clube te contactar",
  dataRetention: "até ao fim da época desportiva em que a reserva foi feita",
};

/**
 * Loja fechada: o carrinho continua a funcionar, mas ninguém consegue confirmar encomendas
 * (o servidor recusa-as e mostra esta mensagem). Para voltar a abrir: STORE_CLOSED = false.
 */
export const STORE_CLOSED = true;
export const STORE_CLOSED_MESSAGE =
  "Neste momento a loja encontra-se fechada até ao início de janeiro de 2027. Todas as encomendas feitas até ao momento serão entregues e depois voltaremos a abrir. Obrigado a todos, um Feliz Natal e um bom ano!";
