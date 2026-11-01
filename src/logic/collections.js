// Pomoćne funkcije za rad s popisima zapisa koji imaju polje id.

// [{ id: 1, ... }] -> { 1: { id: 1, ... } }, za brzo pronalaženje po identifikatoru.
export const indexById = (items) => Object.fromEntries(items.map((item) => [item.id, item]))

// Identifikator iz adrese uvijek je tekst, pa se uspoređuje kao tekst.
export const findById = (items, id) => items.find((item) => String(item.id) === String(id))
