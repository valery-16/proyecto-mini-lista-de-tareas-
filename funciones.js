export const add = (list, titulo) => [
  ...list,
  { id: Date.now().toString(), titulo, hecho: false }
];

export const toggle = (list, id) =>
  list.map(t => t.id === id ? { ...t, hecho: !t.hecho } : t);

export const remove = (list, id) =>
  list.filter(t => t.id !== id);

export const filterBy = (list, estado) => {
  if (estado === "todo") return list;
  if (estado === "done") return list.filter(t => t.hecho);
  if (estado === "not")  return list.filter(t => !t.hecho);
  return list;
};
