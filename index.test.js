const {sum, compileAndroidCode, fetchData} = require("./index");

test('Add 1 + 2 to equal 3',()=>{
    expect(sum(1, 2)).toBe(3);
})



//Using matchers in jest, to lets me test values in differnent ways

test('null', () => {
  const n = null;
  expect(n).toBeNull();
  expect(n).toBeDefined();
  expect(n).not.toBeUndefined();
  expect(n).not.toBeTruthy();
  expect(n).toBeFalsy();
});


test('two plus two', () => {
    const values = 2 + 2;
    expect(values).toBeGreaterThan(3);
    expect(values).toBeGreaterThanOrEqual(4)

});


const shoppingList = [
  'diapers',
  'kleenex',
  'trash bags',
  'paper towels',
  'milk',
];

test('the shopping list has milk on it', () => {
  expect(shoppingList).toContain('milk')
})

test('compiling  android goes as a expected', ()=>{
  expect(()=> compileAndroidCode()).toThrow(Error);
})


//Asynchronous Code

