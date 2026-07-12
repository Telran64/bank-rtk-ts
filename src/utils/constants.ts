export const names = ['Braavos', 'Riverlands', 'Westeros', 'Crownlands'];

export const getRandomIndex = (bound: number) => Math.trunc(Math.random() * bound);

export const getRandomName = (index: number) => ({name: names[index]})