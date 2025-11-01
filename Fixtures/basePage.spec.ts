import signInPage  from "../pages/signIn";
import {test as baseTest} from "@playwright/test";
type Koushik ={
    hey:string;
}

// type pages = {
//     signInPage : signInPage;

// }
const test = baseTest.extend<{
    signInPage : signInPage;
}>({
    signInPage : async({page}, use)=>{
        await use (new signInPage(page))
    }
   
})
export default test;
export const expect = test.expect;