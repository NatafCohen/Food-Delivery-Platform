export const CATEGORIES_ORDER = ['Starters', 'Mains', 'Desserts', 'Drinks'];

export const groupMenuByCategory = (menu = []) => {
    return menu.reduce((acc, product) => {
        const cat = product.category || 'Other';
        if (!acc[cat]) acc[cat] = [];
        acc[cat].push(product);
        return acc;
    }, {});
};