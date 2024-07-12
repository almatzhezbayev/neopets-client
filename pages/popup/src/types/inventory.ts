export interface Inventory {
    food: {
      meat: Array<{ name: string, quantity: number }>,
      veggies: Array<{ name: string, quantity: number }>
    },
    toys: Array<{ name: string, quantity: number }>
};