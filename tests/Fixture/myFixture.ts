import {test as myTest} from "@playwright/test"

type sarah = {
    age: number;
    email: string;
}
const myFixtureTest = myTest.extend<sarah>({
    age: 27,
    email: "sarahowusu781@gmail.com"
})
export const test = myFixtureTest;