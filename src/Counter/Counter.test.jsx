import {fireEvent, getByTestId, render} from "@testing-library/react"
import Counter from "./Counter"

describe(Counter,()=>{
    it("counter displays correct initial count",()=>{
        const {getByTestId}=render(<Counter initialCount={0} /> )
        const CountValue=Number(getByTestId("count").textContent);
        expect(CountValue).toEqual(0)
    })
    it("count should increment by 1 if the increment button is clicked",()=>{
        const {getByTestId,getByRole}=render(<Counter initialCount={0} /> )
        const IncrementButton=getByRole("button",{name:"Increase"})
        const CountValue1=Number(getByTestId("count").textContent);
        expect(CountValue1).toEqual(0)
        fireEvent.click(IncrementButton)
        const CountValue2=Number(getByTestId("count").textContent);
        expect(CountValue2).toEqual(1)
    })
})