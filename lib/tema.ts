/**
 * Puente entre el explorador de motivos y el formulario: al elegir un motivo
 * arriba, la solicitud lo recibe ya marcado.
 */
export const EVENTO_TEMA = 'consulta:tema';

export function elegirTema(tema: string) {
  window.dispatchEvent(new CustomEvent<string>(EVENTO_TEMA, { detail: tema }));
}
