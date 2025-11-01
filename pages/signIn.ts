import {Page} from '@playwright/test';

export default class SignInPage {
    private page : Page;
    constructor (page : Page){
        this.page = page;
    }

    goto = async()=>{
        await this.page.goto("https://letcode.in/frame")
    }
    toaster = async()=>{
        await this.page.waitForSelector("div[role='alertdialog']")
    }
}