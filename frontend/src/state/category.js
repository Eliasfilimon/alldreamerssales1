export function useCategories() {
  function getActiveCategories() {
    return [
      { id: "1", name: "Electronics" },
      { id: "2", name: "Power Tools" },
      { id: "3", name: "Accessories" }
    ];
  }
  function getActiveBrands() {
    return [
      { id: "1", name: "Bosch" },
      { id: "2", name: "Makita" },
      { id: "3", name: "Samsung" }
    ];
  }
  return { getActiveCategories, getActiveBrands };
}