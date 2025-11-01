import type {Page, Locator} from '@playwright/test'
import type {ProjectModel} from '../../helpers/interfaces/ProjectModel'
import { promises } from 'dns';

export class DashboardPage {
    private readonly photobook_btn : Locator;
    private readonly mug_btn: Locator;
    private readonly back_btn: Locator

    constructor(page: Page){
        this.photobook_btn = page.locator('some_locator')
        this.mug_btn = page.locator('some_locator')
        this.back_btn = page.locator('some_locator')
    }

    //public services
    public async clickOnCreateProductButton(projectData: ProjectModel): Promise<void>{
        switch (projectData.type){
            case 'photobook':
            await this.clickOnCreateProductButton()
            break
            case 'mug':
                await this.clickOnCreateProductButton()
                break;
                default:
                    throw new Error(`Unbekannter Produkttyp: ${projectData.type}`)
        }
    }

    public async clickOnBackButton(): Promise<void>{
        await this.back_btn.click()
    }

    //private functions
    private async clickOnCtreatPhotobookButton(): Promise<void>{
        await this.photobook_btn.click()
    }

private async clickOnCreateMugButton(): Promise<void>{
    await this.mug_btn.click()
}
}