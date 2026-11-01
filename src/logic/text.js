// Priprema teksta za pretragu: mala slova i bez dijakritika (č, ć, š, ž, đ),
// pa upit "coric" pronalazi i "Čorić".
export const normalizeText = (value) =>
  String(value ?? '')
    .toLowerCase()
    .replace(/đ/g, 'd')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
