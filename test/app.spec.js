describe("increment", function () {
    it("ver se os numeros funcionam", () => {
        expect(window.increment("0")).toBe(1)
    })

    it("Testar se transforma string em numero", () => {
        expect(window.increment("5")).toBe(6)
    })
    it("Testar se não permitir letra", function() {
        expect ( () => window.increment("abc")).toThrowError(Error)
    })
})
describe("test bindCounter", () =>{
    it("Ver se pegam elemento da DOM", () => {
            const btn = document.createElement("p");
            const out = document.createElement("span");

    })

})