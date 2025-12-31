import {getByTestId, render} from "@testing-library/react"
import Counter from "./Counter"

describe(Counter,()=>{
    it("counter displays correct initial count",()=>{
        const {getByTestId}=render(<Counter initialCount={0} /> )
        const CountValue=Number(getByTestId("count").textContent);
    expect(CountValue).toEqual(0)
    })
})