const repo = require("../repositories/inventoryRepository");
const { validateItem } = require("../utils/validator");

function getAll() {
  return repo.readAll();
}

function add(item) {
  validateItem(item);

  const items = repo.readAll();

  if (items.find((i) => i.id === item.id))
    throw new Error("Duplicate ID not allowed");

  items.push(item);
  repo.saveAll(items);
  return items;
}

function update(updatedItem) {
  validateItem(updatedItem);

  let items = repo.readAll();
  const index = items.findIndex((i) => i.id === updatedItem.id);

  if (index === -1) throw new Error("Item not found");

  items[index] = updatedItem;
  repo.saveAll(items);
  return items;
}

function deleteItem(id) {
  let items = repo.readAll();
  items = items.filter((i) => i.id !== id);
  repo.saveAll(items);
  return items;
}

function search(keyword) {
  const items = repo.readAll();

  return items.filter(
    (i) =>
      i.id.includes(keyword) ||
      i.name.toLowerCase().includes(keyword.toLowerCase()),
  );
}

module.exports = {
  getAll,
  add,
  update,
  delete: deleteItem,
  search,
};
