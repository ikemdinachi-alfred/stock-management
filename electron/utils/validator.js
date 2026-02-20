function validateItem(item) {
  if (!item.id || !item.name) throw new Error("ID and Name are required");

  if (isNaN(item.quantity) || isNaN(item.price))
    throw new Error("Quantity and Price must be numeric");
}

module.exports = { validateItem };
