import { CommonFun } from "../../77Batch_POM/utils/CoomonFun";
import { expect } from '@playwright/test';
import { common } from "../utils/CommonFun";
import * as XLSX from 'xlsx';
import path from 'path';

export class fundmaster extends common {
    //Test data
    static readonly sheet2 = this.workbook.Sheets["FundMaster_Data"]
    static readonly funddata: any[] = XLSX.utils.sheet_to_json(this.sheet2);
    static readonly account = this.funddata[0].Accountsel;
    static readonly asofdate = this.funddata[0].AsofDateSel;
    static readonly category = this.funddata[0].CategorySel;
    static readonly geounit = this.funddata[0].GeoSel;
    static readonly Afundcode = this.funddata[0].AFundcode;
    static readonly Afundname = this.funddata[0].AFundname;
    static readonly Acurrency = this.funddata[0].ACurrency;
    static readonly Adate = this.funddata[0].ADate;
    static readonly Astatus = this.funddata[0].AStatus;
    static readonly Acategory = this.funddata[0].ACategory;
    static readonly Ageounit = this.funddata[0].AGeo;
    static readonly Efundcode = this.funddata[0].Efundcode;
    static readonly Ecfundcode = this.funddata[0].Ecfundcode;
    static readonly EFundname = this.funddata[0].EFundname;
    static readonly ECurrency = this.funddata[0].ECurrency;
    static readonly EDate = this.funddata[0].EDate;
    static readonly EStatus = this.funddata[0].EStatus;
    static readonly ECategory = this.funddata[0].ECategory;
    static readonly EGeo = this.funddata[0].EGeo;
    static readonly Dfundcode = this.funddata[0].Dfundcode;
    // NEW: export paths pulled from Excel sheet
    static readonly Current_AddPath: string = this.funddata[0].Current_AddPath;
    static readonly Current_EditPath: string = this.funddata[0].Current_EditPath;
    static readonly Current_DeletePath: string = this.funddata[0].Current_DeletePath;
    static readonly Base_AddPath: string = this.funddata[0].Base_AddPath;
    static readonly Base_EditPath: string = this.funddata[0].Base_EditPath;
    static readonly Base_DeletePath: string = this.funddata[0].Base_DeletePath;

    //static objects
    static Fundmaster = ['button', { name: 'Fund Master' }] as const;
    static pagetitle: string = "//h2[normalize-space()='Fund Master']";
    static fundaccountselect: string = "//select[@data-testid='criteria-fund-account']";
    static asofdateselect: string = "//input[@type='date']";
    static categoryselect: string = "//select[@data-testid='criteria-category']";
    static geounitselect: string = "//select[@data-testid='criteria-geo-unit']";
    static retrievebutton: string = "//button[normalize-space()='Retrieve']"
    static actionselect: string = "//select[@id='row-action-select']";
    static gobutton: string = "//button[@data-testid='action-go']";
    static exportbutton: string = "//button[@data-testid='action-export']";
    static Fundcodeenter: string = "//input[@data-testid='field-fundCode']";
    static Fundnameenter: string = "//input[@data-testid='field-fundName']";
    static Currencyenter: string = "//select[@data-testid='field-currency']";
    static Inceptiondateenter: string = "//input[@data-testid='field-inceptionDate']";
    static statusenter: string = "//select[@data-testid='field-status']";
    static categoryenter: string = "//select[@data-testid='field-assetClass']";
    static geounitenter: string = "//select[@data-testid='field-geoUnit']";
    static savebutton: string = "//button[@data-testid='modal-save']";
    static cancelbutton: string = "//button[@data-testid='modal-cancel']"
    static rowsonpage: any = "//tr";
    //const totalrows = this.page.locator(this.rowsonpage);

    static async dataretrieve() {
        await this.page.getByRole(...this.Fundmaster).click();
        await expect(this.page.locator(this.pagetitle)).toHaveText("Fund Master");
        await this.page.locator(this.fundaccountselect).selectOption(this.account);
        await this.page.locator(this.asofdateselect).fill(this.asofdate);
        await this.page.locator(this.categoryselect).selectOption(this.category);
        await this.page.locator(this.geounitselect).selectOption(this.geounit);
        await this.page.locator(this.retrievebutton).click();
        console.log("data retrieved successfully");
        await this.page.waitForTimeout(3000);

    }
    static async addrow() {
        await this.page.locator(this.actionselect).selectOption('Add');
        await this.page.locator(this.gobutton).click();
        await this.page.locator(this.Fundcodeenter).fill(this.Afundcode);
        await this.page.locator(this.Fundnameenter).fill(this.Afundname);
        await this.page.locator(this.Currencyenter).selectOption(this.Acurrency);
        await this.page.locator(this.Inceptiondateenter).fill(this.Adate);
        await this.page.locator(this.statusenter).selectOption(this.Astatus);
        await this.page.locator(this.categoryenter).selectOption(this.Acategory);
        await this.page.locator(this.geounitenter).selectOption(this.Ageounit);
        await this.page.locator(this.savebutton).click();
        console.log("New Fund added successfully.")
        await this.page.waitForTimeout(3000);
        const totalrows = this.page.locator(this.rowsonpage);
        for (let i = 1; i <= await totalrows.count(); i++) {
            const fundcodeadded = (await totalrows.nth(i).locator("//td[2]").textContent());
            if (fundcodeadded === this.Afundcode) {
                console.log("Verified New Fund added successfully.")
                break;
            }
        }
        await this.page.waitForTimeout(1000);
    }

    static async editrow() {
        const totalrows = this.page.locator(this.rowsonpage);
        for (let i = 1; i <= await totalrows.count(); i++) {
            const fundcode = (await totalrows.nth(i).locator("//td[2]").textContent());
            if (fundcode === this.Efundcode) {
                await totalrows.nth(i).locator("//td[1]").click();
                break;
            }
        }
        await this.page.locator(this.actionselect).selectOption('Edit');
        await this.page.locator(this.gobutton).click();
        await this.page.locator(this.Fundcodeenter).fill(this.Ecfundcode);
        await this.page.locator(this.Fundnameenter).fill(this.EFundname);
        await this.page.locator(this.Currencyenter).selectOption(this.ECurrency);
        await this.page.locator(this.Inceptiondateenter).fill(this.EDate);
        await this.page.locator(this.statusenter).selectOption(this.EStatus);
        await this.page.locator(this.categoryenter).selectOption(this.ECategory);
        await this.page.locator(this.geounitenter).selectOption(this.EGeo);
        await this.page.locator(this.savebutton).click();
        console.log("Selected Fund edited successfully.")
        await this.page.waitForTimeout(1000);
    }

    static async deleterow() {
        const totalrows = this.page.locator(this.rowsonpage);
        for (let i = 1; i <= await totalrows.count(); i++) {
            const fundcode = (await totalrows.nth(i).locator("//td[2]").textContent());
            if (fundcode === this.Dfundcode) {
                await totalrows.nth(i).locator("//td[1]").click();
                break;
            }
        }
        await this.page.locator(this.actionselect).selectOption('Delete');
        this.page.on('dialog', async (dialog) => {
            dialog.accept();
        });
        await this.page.locator(this.gobutton).click();
        await this.page.waitForTimeout(1000);
    }

    static async exporttoexcel(targetpath:string) {
        const [download] = await Promise.all([
            this.page.waitForEvent('download'),
            this.page.locator(this.exportbutton).click()
        ]);
        //console.log(targetpath);
        await download.saveAs(targetpath);
        console.log("Exported data successfully.")
        await this.page.waitForTimeout(1000);
    }
    static compareExcelData(actualPath: string, basePath: string) {
        const actualData: any[] = XLSX.utils.sheet_to_json(
            XLSX.readFile(actualPath).Sheets[XLSX.readFile(actualPath).SheetNames[0]]
        );
        const baseData: any[] = XLSX.utils.sheet_to_json(
            XLSX.readFile(basePath).Sheets[XLSX.readFile(basePath).SheetNames[0]]
        );
        expect(actualData).toEqual(baseData);
        console.log('Excel data matched successfully.');
    }

}